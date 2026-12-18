# TrustLens System Architecture

## Logical overview

```mermaid
flowchart LR
    People[People and scanners] --> Web[Next.js public website]
    Organisations[Healthcare organisations] --> Web
    Web --> API[TrustLens FastAPI backend]
    API --> Verify[Product verification service]
    API --> Gateway[Governed AI model gateway]
    API --> FHIR[FHIR metadata adapter]
    Gateway --> Vertex[Approved Vertex AI endpoint]
    FHIR --> Partner[Approved partner FHIR server]
    Verify --> Registry[Trusted product registries]
    API --> Audit[Audit and request tracing]
```

The public repository contains the website, early API foundation, and adapter
interfaces. Organisation data, private integrations, credentials, production
product registries, and deployment-specific services are not included.

## Components

### Public website

- Built with Next.js, React, and TypeScript.
- Presents product areas, responsible-use boundaries, and public documentation.
- Has no credentials or direct access to production healthcare data.

### API service

- FastAPI application in `backend/trustlens_api`.
- Liveness and readiness endpoints.
- API-key guard for protected development routes.
- Request IDs in response headers and operational logs.
- Explicit disabled-state responses for unconfigured integrations.

### AI model gateway

- The MedGemma gateway sends text-only prompts to a configured Vertex AI
  endpoint.
- Model inference is disabled unless the API key and all required cloud settings
  are present.
- Provider credentials are supplied through the runtime environment.
- Production use requires per-tenant authorisation, network controls, data
  minimisation, and independent model evaluation.

### FHIR interoperability

- Reads only a server's `/metadata` CapabilityStatement.
- Requires HTTPS and rejects URLs containing credentials or fragments.
- Rejects redirects and normalises server name and supported resource types.
- Does not read or write patient resources in the current implementation.

### Verification and institutional services

Verification is a proposed shared workflow that combines organisation
registration, product data, scan evidence, review decisions, and auditability.
Unknown or conflicting evidence must remain unknown or escalate for review.
It must not be presented as conclusive proof solely from a label image or scan.

## Trust boundaries

- **Browser:** untrusted client input and public presentation.
- **API:** authentication, validation, response controls, and integration routing.
- **Cloud model:** approved task execution only with synthetic or authorised data.
- **Partner systems:** isolated external service boundaries and explicit contracts.
- **Data:** institution-specific tenant and retention boundaries must be enforced
  before production processing.

## Security controls

The current API key is a development guard, not a production identity system.
Before deployment, TrustLens requires an approved identity provider,
role-based or fine-grained authorisation, tenant isolation, secrets management,
encrypted transport and storage, logging review, and security testing.
