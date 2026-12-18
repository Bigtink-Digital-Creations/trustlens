import logging
import secrets
from uuid import uuid4
from typing import Annotated, Protocol

from fastapi import Depends, FastAPI, Header, HTTPException, Request, Response
from pydantic import BaseModel, Field
from starlette.middleware.base import BaseHTTPMiddleware

from trustlens_api.errors import FHIRIntegrationError, ModelGatewayError
from trustlens_api.gateway.medgemma import VertexMedGemmaGateway
from trustlens_api.integrations.fhir import FHIRMetadataClient
from trustlens_api.settings import Settings


_logger = logging.getLogger("trustlens.request")
_CLINICAL_DISCLAIMER = (
    "AI-generated content is not clinically approved evidence. Not for "
    "diagnosis, treatment, triage, or patient-management decisions. Verify "
    "generated content independently."
)


class ModelGateway(Protocol):
    def generate(self, prompt: str, max_tokens: int) -> str: ...


class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=4000)
    max_tokens: int = Field(default=256, ge=1, le=512)


class GenerateResponse(BaseModel):
    model: str
    content: str
    disclaimer: str


class FHIRMetadataResponse(BaseModel):
    fhir_version: str
    server_name: str | None
    resource_types: list[str]


class RequestContextMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        request_id = str(uuid4())
        response = await call_next(request)
        response.headers["X-Request-ID"] = request_id
        _logger.info(
            "Request completed",
            extra={
                "request_id": request_id,
                "method": request.method,
                "status_code": response.status_code,
            },
        )
        return response


def create_app(
    settings: Settings | None = None,
    model_gateway: ModelGateway | None = None,
    fhir_client: FHIRMetadataClient | None = None,
) -> FastAPI:
    active_settings = settings or Settings.from_env()
    gateway = (
        model_gateway
        if model_gateway is not None
        else VertexMedGemmaGateway(active_settings)
    )
    fhir = (
        fhir_client
        if fhir_client is not None
        else FHIRMetadataClient(active_settings)
    )
    app = FastAPI(title="TrustLens API", version="0.1.0")
    app.add_middleware(RequestContextMiddleware)

    def require_api_key(
        x_api_key: Annotated[str | None, Header()] = None,
    ) -> None:
        expected_key = active_settings.api_key
        if not expected_key:
            raise HTTPException(
                status_code=503,
                detail="Protected API routes are disabled until configured.",
            )
        if not x_api_key or not secrets.compare_digest(x_api_key, expected_key):
            raise HTTPException(status_code=401, detail="Invalid API key.")

    @app.get("/health/live")
    def liveness():
        return {"status": "ok"}

    @app.get("/health/ready")
    def readiness():
        return {
            "status": "ok",
            "model_gateway": (
                "configured" if active_settings.model_gateway_configured else "disabled"
            ),
            "fhir_integration": (
                "configured"
                if active_settings.fhir_integration_configured
                else "disabled"
            ),
        }

    @app.post(
        "/api/v1/models/medgemma/generations",
        response_model=GenerateResponse,
        dependencies=[Depends(require_api_key)],
    )
    def generate(request: GenerateRequest, response: Response):
        if not active_settings.model_gateway_configured:
            raise HTTPException(
                status_code=503,
                detail="The MedGemma gateway is not configured.",
            )
        response.headers["Cache-Control"] = "no-store"
        try:
            content = gateway.generate(request.prompt, request.max_tokens)
        except ModelGatewayError as exc:
            raise HTTPException(
                status_code=502,
                detail="The configured Vertex AI endpoint could not complete the request.",
            ) from exc
        return GenerateResponse(
            model="MedGemma 2",
            content=content,
            disclaimer=_CLINICAL_DISCLAIMER,
        )

    @app.get(
        "/api/v1/integrations/fhir/metadata",
        response_model=FHIRMetadataResponse,
        dependencies=[Depends(require_api_key)],
    )
    def fhir_metadata():
        if not active_settings.fhir_integration_configured:
            raise HTTPException(
                status_code=503,
                detail="The FHIR integration is not configured.",
            )
        try:
            metadata = fhir.read_capability_statement()
        except FHIRIntegrationError as exc:
            raise HTTPException(
                status_code=502,
                detail="The configured FHIR server could not return metadata.",
            ) from exc
        return FHIRMetadataResponse(
            fhir_version=metadata.fhir_version,
            server_name=metadata.server_name,
            resource_types=metadata.resource_types,
        )

    return app


app = create_app()
