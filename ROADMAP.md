# TrustLens Technical Roadmap

This roadmap describes development priorities, not commitments or launch
dates. Features must meet security, privacy, clinical, regulatory, and
product-validation requirements before production use.

## Current foundation

- Public Next.js website and product catalogue
- FastAPI backend with health checks and request tracing
- Protected MedGemma 2 adapter for Google Vertex AI
- FHIR CapabilityStatement metadata integration
- Unit tests for API routing, gateway requests, and FHIR parsing
- Container build and release-image publishing

## Near term

1. **Reliable verification workflow**
   - Define product identity, batch, serial, and authenticity evidence schemas.
   - Build source-linked verification results and explicit unknown states.
   - Add tamper-evident audit records for organisational review.
2. **Interoperability**
   - Expand synthetic FHIR resources and integration examples.
   - Add standards-based document, patient, observation, and medication models.
   - Separate metadata discovery from clinical data access.
3. **Backend quality**
   - Extend API contract tests and error-path coverage.
   - Add OpenAPI documentation checks and migration-safe configuration tests.
   - Add workload, timeout, and dependency-failure testing.
4. **Developer experience**
   - Publish reproducible local and container setup.
   - Add contribution templates and automated CI checks.
   - Document supported environments and deprecation policy.

## Medium term

- Design organisation-level tenancy and fine-grained authorisation.
- Add verified public and partner-product registries.
- Add signed integration events and immutable audit exports.
- Introduce adapter interfaces for additional evaluated AI model providers.
- Demonstrate synthetic FHIR workflows across test institutions.
- Add model evaluation datasets built only from synthetic or approved data.
- Establish clinical and regulatory validation plans per intended use.

## Long term

- Support secure, governed exchange across hospitals, laboratories,
  pharmacies, and public-health organisations.
- Provide deployment options appropriate to jurisdiction and data sensitivity.
- Establish independently reviewed safety and performance evidence.
- Expand responsible external contributions and interoperability pilots.

Progress should be measured by verified outcomes, test coverage, security
reviews, evidence quality, and real institutional adoption—not by the number
of announced features.
