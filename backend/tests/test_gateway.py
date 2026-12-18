import unittest
from types import SimpleNamespace

from trustlens_api.errors import ModelGatewayError
from trustlens_api.gateway.medgemma import VertexMedGemmaGateway
from trustlens_api.settings import Settings


class VertexMedGemmaGatewayTests(unittest.TestCase):
    def settings(self, **overrides):
        values = {
            "api_key": "test-key",
            "google_cloud_project": "test-project",
            "google_cloud_location": "us-central1",
            "medgemma_endpoint_id": "123456789",
            "enable_model_inference": True,
        }
        values.update(overrides)
        return Settings(**values)

    def test_sends_supported_model_garden_chat_request(self):
        calls = []

        class FakeEndpoint:
            def predict(self, **kwargs):
                calls.append(kwargs)
                return SimpleNamespace(
                    predictions={
                        "choices": [{"message": {"content": "  A test response  "}}]
                    }
                )

        gateway = VertexMedGemmaGateway(
            self.settings(),
            endpoint_factory=lambda **kwargs: FakeEndpoint(),
        )

        result = gateway.generate("Synthetic test prompt", max_tokens=80)

        self.assertEqual(result, "A test response")
        self.assertEqual(calls[0]["use_dedicated_endpoint"], True)
        instance = calls[0]["instances"][0]
        self.assertEqual(instance["@requestFormat"], "chatCompletions")
        self.assertEqual(instance["messages"][0]["content"], "Synthetic test prompt")
        self.assertEqual(instance["temperature"], 0)
        self.assertEqual(
            instance["chat_template_kwargs"], {"enable_thinking": False}
        )

    def test_does_not_call_unconfigured_gateway(self):
        gateway = VertexMedGemmaGateway(Settings())

        with self.assertRaises(ModelGatewayError):
            gateway.generate("Synthetic test prompt", max_tokens=80)

    def test_rejects_unexpected_vertex_response_shape(self):
        class FakeEndpoint:
            def predict(self, **kwargs):
                return SimpleNamespace(predictions={})

        gateway = VertexMedGemmaGateway(
            self.settings(),
            endpoint_factory=lambda **kwargs: FakeEndpoint(),
        )

        with self.assertRaises(ModelGatewayError):
            gateway.generate("Synthetic test prompt", max_tokens=80)

    def test_passes_cloud_project_and_endpoint_id_to_client(self):
        calls = []

        class FakeEndpoint:
            def predict(self, **kwargs):
                return SimpleNamespace(
                    predictions={
                        "choices": [{"message": {"content": "response"}}]
                    }
                )

        gateway = VertexMedGemmaGateway(
            self.settings(),
            endpoint_factory=lambda **kwargs: (
                calls.append(kwargs) or FakeEndpoint()
            ),
        )

        gateway.generate("Synthetic test prompt", max_tokens=80)

        self.assertEqual(
            calls,
            [
                {
                    "endpoint_name": "123456789",
                    "project": "test-project",
                    "location": "us-central1",
                }
            ],
        )

    def test_rejects_empty_vertex_response(self):
        class FakeEndpoint:
            def predict(self, **kwargs):
                return SimpleNamespace(
                    predictions={
                        "choices": [{"message": {"content": "  "}}]
                    }
                )

        gateway = VertexMedGemmaGateway(
            self.settings(),
            endpoint_factory=lambda **kwargs: FakeEndpoint(),
        )

        with self.assertRaises(ModelGatewayError):
            gateway.generate("Synthetic test prompt", max_tokens=80)


if __name__ == "__main__":
    unittest.main()
