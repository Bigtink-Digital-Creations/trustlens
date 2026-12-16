from dataclasses import dataclass
import os
from urllib.parse import urlsplit


def _optional_env(name: str) -> str | None:
    value = os.getenv(name, "").strip()
    return value or None


def _env_bool(name: str, default: bool = False) -> bool:
    value = os.getenv(name)
    if value is None:
        return default
    normalized = value.strip().lower()
    if normalized not in {"true", "false"}:
        raise ValueError(f"{name} must be 'true' or 'false'.")
    return normalized == "true"


@dataclass(frozen=True)
class Settings:
    api_key: str | None = None
    google_cloud_project: str | None = None
    google_cloud_location: str = "us-central1"
    medgemma_endpoint_id: str | None = None
    medgemma_use_dedicated_endpoint: bool = True
    enable_model_inference: bool = False
    fhir_server_base_url: str | None = None
    request_timeout_seconds: int = 10

    def __post_init__(self) -> None:
        if not 1 <= self.request_timeout_seconds <= 120:
            raise ValueError("request_timeout_seconds must be between 1 and 120.")
        if self.fhir_server_base_url:
            parsed = urlsplit(self.fhir_server_base_url)
            if (
                parsed.scheme != "https"
                or not parsed.hostname
                or parsed.username
                or parsed.password
                or parsed.query
                or parsed.fragment
            ):
                raise ValueError(
                    "FHIR_SERVER_BASE_URL must be an HTTPS URL without "
                    "credentials, a query, or a fragment."
                )

    @classmethod
    def from_env(cls) -> "Settings":
        timeout = int(os.getenv("TRUSTLENS_REQUEST_TIMEOUT_SECONDS", "10"))
        return cls(
            api_key=_optional_env("TRUSTLENS_API_KEY"),
            google_cloud_project=_optional_env("GOOGLE_CLOUD_PROJECT"),
            google_cloud_location=os.getenv(
                "GOOGLE_CLOUD_LOCATION", "us-central1"
            ).strip(),
            medgemma_endpoint_id=_optional_env("MEDGEMMA_ENDPOINT_ID"),
            medgemma_use_dedicated_endpoint=_env_bool(
                "MEDGEMMA_USE_DEDICATED_ENDPOINT", default=True
            ),
            enable_model_inference=_env_bool(
                "TRUSTLENS_ENABLE_MODEL_INFERENCE", default=False
            ),
            fhir_server_base_url=_optional_env("FHIR_SERVER_BASE_URL"),
            request_timeout_seconds=timeout,
        )

    @property
    def model_gateway_configured(self) -> bool:
        return bool(
            self.enable_model_inference
            and self.api_key
            and self.google_cloud_project
            and self.google_cloud_location
            and self.medgemma_endpoint_id
        )

    @property
    def fhir_integration_configured(self) -> bool:
        return bool(self.api_key and self.fhir_server_base_url)
