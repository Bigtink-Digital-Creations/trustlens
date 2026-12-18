import json
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError

from trustlens_api.errors import FHIRIntegrationError
from trustlens_api.integrations.fhir import FHIRMetadataClient
from trustlens_api.settings import Settings


class FakeOpener:
    def __init__(self, response=None, error=None):
        self._response = response
        self._error = error

    def open(self, request, timeout):
        if self._error:
            raise self._error
        return self._response


class FakeResponse:
    def __init__(self, body):
        self._body = body

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def read(self, size=-1):
        return self._body[:size]


class FHIRMetadataClientTests(unittest.TestCase):
    def test_reads_and_normalizes_capability_statement(self):
        payload = {
            "resourceType": "CapabilityStatement",
            "fhirVersion": "4.0.1",
            "software": {"name": "Synthetic FHIR Server"},
            "rest": [
                {
                    "resource": [
                        {"type": "Patient"},
                        {"type": "Observation"},
                        {"type": "Patient"},
                    ]
                }
            ],
        }
        client = FHIRMetadataClient(
            Settings(
                api_key="test-key",
                fhir_server_base_url="https://fhir.example.test/r4",
            )
        )

        with patch(
            "trustlens_api.integrations.fhir.build_opener",
            return_value=FakeOpener(
                response=FakeResponse(json.dumps(payload).encode())
            ),
        ):
            result = client.read_capability_statement()

        self.assertEqual(result.fhir_version, "4.0.1")
        self.assertEqual(result.server_name, "Synthetic FHIR Server")
        self.assertEqual(result.resource_types, ["Observation", "Patient"])

    def test_refuses_to_follow_redirects(self):
        client = FHIRMetadataClient(
            Settings(
                api_key="test-key",
                fhir_server_base_url="https://fhir.example.test",
            )
        )
        with patch(
            "trustlens_api.integrations.fhir.build_opener",
            return_value=FakeOpener(
                error=HTTPError(
                    "https://fhir.example.test/metadata",
                    302,
                    "redirect",
                    {},
                    None,
                )
            ),
        ):
            with self.assertRaises(FHIRIntegrationError):
                client.read_capability_statement()

    def test_requires_https_server_configuration(self):
        with self.assertRaises(ValueError):
            Settings(fhir_server_base_url="http://fhir.example.test")

    def test_rejects_malformed_capability_resource_list(self):
        payload = {
            "resourceType": "CapabilityStatement",
            "fhirVersion": "4.0.1",
            "rest": "not-a-list",
        }
        client = FHIRMetadataClient(
            Settings(
                api_key="test-key",
                fhir_server_base_url="https://fhir.example.test",
            )
        )
        with patch(
            "trustlens_api.integrations.fhir.build_opener",
            return_value=FakeOpener(
                response=FakeResponse(json.dumps(payload).encode())
            ),
        ):
            with self.assertRaises(FHIRIntegrationError):
                client.read_capability_statement()

    def test_normalizes_synthetic_fixture(self):
        fixture_path = (
            Path(__file__).parent / "fixtures" / "synthetic-capability-statement.json"
        )
        payload = json.loads(fixture_path.read_text(encoding="utf-8"))
        client = FHIRMetadataClient(
            Settings(
                api_key="test-key",
                fhir_server_base_url="https://fhir.example.test/r4",
            )
        )

        with patch(
            "trustlens_api.integrations.fhir.build_opener",
            return_value=FakeOpener(
                response=FakeResponse(json.dumps(payload).encode())
            ),
        ):
            result = client.read_capability_statement()

        self.assertEqual(result.fhir_version, "4.0.1")
        self.assertEqual(
            result.resource_types,
            ["Medication", "Observation", "Patient"],
        )


if __name__ == "__main__":
    unittest.main()
