from dataclasses import dataclass
import json
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import (
    HTTPRedirectHandler,
    Request,
    build_opener,
)

from trustlens_api.errors import FHIRIntegrationError
from trustlens_api.settings import Settings


_MAX_CAPABILITY_BYTES = 1_000_000


class _NoRedirectHandler(HTTPRedirectHandler):
    def redirect_request(self, request, file_pointer, code, message, headers, url):
        return None


@dataclass(frozen=True)
class FHIRMetadata:
    fhir_version: str
    server_name: str | None
    resource_types: list[str]


class FHIRMetadataClient:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def read_capability_statement(self) -> FHIRMetadata:
        base_url = self._settings.fhir_server_base_url
        if not base_url:
            raise FHIRIntegrationError("The FHIR server is not configured.")

        request = Request(
            f"{base_url.rstrip('/')}/metadata",
            headers={"Accept": "application/fhir+json"},
            method="GET",
        )
        opener = build_opener(_NoRedirectHandler())
        try:
            with opener.open(
                request, timeout=self._settings.request_timeout_seconds
            ) as response:
                body = response.read(_MAX_CAPABILITY_BYTES + 1)
        except (HTTPError, URLError, TimeoutError, OSError) as exc:
            raise FHIRIntegrationError(
                "The configured FHIR server could not be reached."
            ) from exc

        if len(body) > _MAX_CAPABILITY_BYTES:
            raise FHIRIntegrationError(
                "The FHIR CapabilityStatement exceeded the size limit."
            )

        try:
            statement: Any = json.loads(body)
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise FHIRIntegrationError(
                "The FHIR server returned invalid JSON."
            ) from exc

        if not isinstance(statement, dict) or statement.get("resourceType") != (
            "CapabilityStatement"
        ):
            raise FHIRIntegrationError(
                "The FHIR server did not return a CapabilityStatement."
            )

        fhir_version = statement.get("fhirVersion")
        if not isinstance(fhir_version, str) or not fhir_version:
            raise FHIRIntegrationError(
                "The CapabilityStatement did not include a FHIR version."
            )

        rest_entries = statement.get("rest", [])
        if not isinstance(rest_entries, list):
            raise FHIRIntegrationError(
                "The CapabilityStatement included invalid REST capabilities."
            )

        software = statement.get("software")
        name = software.get("name") if isinstance(software, dict) else None
        if not isinstance(name, str):
            name = None

        resource_types: set[str] = set()
        for rest in rest_entries:
            if not isinstance(rest, dict):
                continue
            resources = rest.get("resource", [])
            if not isinstance(resources, list):
                continue
            for resource in resources:
                if isinstance(resource, dict):
                    resource_type = resource.get("type")
                    if isinstance(resource_type, str):
                        resource_types.add(resource_type)

        return FHIRMetadata(
            fhir_version=fhir_version,
            server_name=name,
            resource_types=sorted(resource_types),
        )
