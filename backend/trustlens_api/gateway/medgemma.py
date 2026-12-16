from typing import Any, Callable

from trustlens_api.errors import ModelGatewayError
from trustlens_api.settings import Settings


class VertexMedGemmaGateway:
    def __init__(
        self,
        settings: Settings,
        endpoint_factory: Callable[..., Any] | None = None,
    ) -> None:
        self._settings = settings
        self._endpoint_factory = endpoint_factory

    def _create_endpoint(self) -> Any:
        if self._endpoint_factory is not None:
            return self._endpoint_factory(
                endpoint_name=self._settings.medgemma_endpoint_id,
                project=self._settings.google_cloud_project,
                location=self._settings.google_cloud_location,
            )

        from google.cloud import aiplatform

        return aiplatform.Endpoint(
            endpoint_name=self._settings.medgemma_endpoint_id,
            project=self._settings.google_cloud_project,
            location=self._settings.google_cloud_location,
        )

    def generate(self, prompt: str, max_tokens: int) -> str:
        if not self._settings.model_gateway_configured:
            raise ModelGatewayError("The MedGemma gateway is not configured.")

        try:
            from google.api_core.exceptions import GoogleAPICallError
        except ImportError as exc:
            if self._endpoint_factory is None:
                raise ModelGatewayError(
                    "The Google Cloud AI Platform SDK is not installed."
                ) from exc
            google_api_errors = ()
        else:
            google_api_errors = (GoogleAPICallError,)

        try:
            endpoint = self._create_endpoint()
            response = endpoint.predict(
                instances=[
                    {
                        "@requestFormat": "chatCompletions",
                        "messages": [{"role": "user", "content": prompt}],
                        "max_tokens": max_tokens,
                        "temperature": 0,
                        "chat_template_kwargs": {"enable_thinking": False},
                    }
                ],
                use_dedicated_endpoint=(
                    self._settings.medgemma_use_dedicated_endpoint
                ),
            )
        except google_api_errors as exc:
            raise ModelGatewayError(
                "Vertex AI prediction failed."
            ) from exc

        try:
            content = response.predictions["choices"][0]["message"]["content"]
        except (AttributeError, IndexError, KeyError, TypeError) as exc:
            raise ModelGatewayError(
                "Vertex AI returned an unsupported response."
            ) from exc

        if not isinstance(content, str) or not content.strip():
            raise ModelGatewayError("Vertex AI returned an empty response.")
        return content.strip()
