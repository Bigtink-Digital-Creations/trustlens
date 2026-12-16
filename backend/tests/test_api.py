import asyncio
import unittest

import httpx

from trustlens_api.api import create_app
from trustlens_api.settings import Settings


class FakeGateway:
    def __init__(self):
        self.prompt = None

    def generate(self, prompt, max_tokens):
        self.prompt = prompt
        return "Synthetic generated text"


class APIEndpointTests(unittest.TestCase):
    def request(self, app, method, path, **kwargs):
        async def send():
            transport = httpx.ASGITransport(app=app)
            async with httpx.AsyncClient(
                transport=transport,
                base_url="http://test",
            ) as client:
                return await client.request(method, path, **kwargs)

        return asyncio.run(send())

    def test_model_route_requires_configured_key_and_keeps_prompt_out_of_response(self):
        settings = Settings(
            api_key="test-key",
            google_cloud_project="test-project",
            medgemma_endpoint_id="123456789",
            enable_model_inference=True,
        )
        gateway = FakeGateway()
        app = create_app(settings=settings, model_gateway=gateway)

        unauthorized = self.request(
            app,
            "POST",
            "/api/v1/models/medgemma/generations",
            json={"prompt": "Synthetic private test prompt"},
        )
        self.assertEqual(unauthorized.status_code, 401)

        response = self.request(
            app,
            "POST",
            "/api/v1/models/medgemma/generations",
            headers={"X-API-Key": "test-key"},
            json={"prompt": "Synthetic private test prompt"},
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(gateway.prompt, "Synthetic private test prompt")
        self.assertNotIn("Synthetic private test prompt", response.text)
        self.assertIn("X-Request-ID", response.headers)
        self.assertEqual(response.headers["Cache-Control"], "no-store")
        self.assertIn("independently", response.json()["disclaimer"])

    def test_model_route_is_disabled_by_default(self):
        settings = Settings(
            api_key="test-key",
            google_cloud_project="test-project",
            medgemma_endpoint_id="123456789",
        )
        response = self.request(
            create_app(settings=settings),
            "POST",
            "/api/v1/models/medgemma/generations",
            headers={"X-API-Key": "test-key"},
            json={"prompt": "Synthetic private test prompt"},
        )

        self.assertEqual(response.status_code, 503)

    def test_prompt_size_is_bounded(self):
        settings = Settings(
            api_key="test-key",
            google_cloud_project="test-project",
            medgemma_endpoint_id="123456789",
            enable_model_inference=True,
        )

        response = self.request(
            create_app(settings=settings, model_gateway=FakeGateway()),
            "POST",
            "/api/v1/models/medgemma/generations",
            headers={"X-API-Key": "test-key"},
            json={"prompt": "x" * 4001},
        )

        self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()
