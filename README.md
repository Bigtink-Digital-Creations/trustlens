# TrustLens

**Verify products. Protect lives. Connect healthcare systems.**

![TrustLens homepage preview](./public/trustlens-homepage-preview.png)

TrustLens is a connected healthcare technology platform for organisations,
healthcare providers, and people. It helps institutions manage and exchange
healthcare information while giving people a simple way to scan products and
check whether they may be counterfeit or unsafe.

Counterfeit medicines, medical supplies, and other healthcare products can
cause serious illness and death. TrustLens is designed to make product
authentication more accessible and to help organisations and consumers act on
trusted, verifiable information.

## Where TrustLens is working today

- **For organisations:** TrustLens products are operating for healthcare
  organisations and institutional partners, supporting connected workflows,
  verification, and product-authentication use cases.
- **For people:** People use TrustLens Core to scan products and identify
  suspicious or potentially counterfeit items in the market.
- **Connected ecosystem:** TrustLens brings institutional tools and
  consumer-facing verification into a shared platform built around identity,
  permissions, auditability, and trusted product information.

Product availability and the verification process may vary by organisation,
market, and jurisdiction. A scan can indicate that a product requires further
verification; it should not replace a qualified healthcare professional,
official recall notice, regulatory investigation, or laboratory testing.

## What this repository contains

This repository contains the TrustLens public website and Python API
foundation. The public repository is an open-source part of the wider TrustLens
platform; it does not expose every organisational deployment or production
integration.

The repository should not be treated as a complete, clinically validated
decision-support system. Institutional workflows and regulated healthcare
features may require additional services, approvals, evidence, or safeguards
before use in a real setting.

### Product areas

- **Platform:** TrustLens Core, Healthcare Integrations, AI Model Gateway, and
  Data Infrastructure.
- **Product verification:** TrustLens Core supports product scanning and
  counterfeit-product checks for consumers and partner organisations.
- **Clinical:** TrustLens Clinical, TrustLens Imaging, TrustLens Diagnostics,
  and Pharmacy & Medication Safety.
- **People:** TrustLens Verify, TrustLens Personal, Consumer Health
  Intelligence, and Institutional Partnerships.
- **Intelligence:** TrustLens Government, Population Intelligence, TrustLens
  Research, and Clinical Validation.

The AI Model Gateway currently has a MedGemma 2 adapter for a Google Cloud
Vertex AI Model Garden endpoint. It is disabled until explicitly configured;
no cloud project, model endpoint, or credentials are included in this
repository.

## Documentation

- [Technical roadmap](./ROADMAP.md)
- [System architecture](./ARCHITECTURE.md)
- [Contribution guide](./CONTRIBUTING.md)
- [Model gateway](./docs/MODEL_GATEWAY.md)
- [Synthetic FHIR interoperability demo](./docs/FHIR_DEMO.md)
- [Security and responsible AI](./SECURITY.md)
- [Releases and public demos](./RELEASES.md)

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Python 3.11+ with FastAPI for the backend API

## Run locally

### Website requirements

- Node.js 20.9 or later
- npm

### Setup

```bash
git clone https://github.com/Bigtink-Digital-Creations/trustlens.git
cd trustlens
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available commands

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm start      # Serve the production build
```

Run `npm run build` before `npm start`.

### Python backend

The backend is a separate service from the Next.js website:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[test]"
python -m unittest discover -s tests
python -m uvicorn trustlens_api.api:app --reload
```

The service listens on [http://localhost:8000](http://localhost:8000). Liveness
and readiness checks are available at `/health/live` and `/health/ready`.

Protected API routes require `X-API-Key`. Model inference is disabled unless
all of these are configured in the backend process:

```powershell
$env:TRUSTLENS_API_KEY = "replace-with-a-local-secret"
$env:GOOGLE_CLOUD_PROJECT = "your-google-cloud-project"
$env:GOOGLE_CLOUD_LOCATION = "your-endpoint-region"
$env:MEDGEMMA_ENDPOINT_ID = "your-deployed-endpoint-id"
$env:TRUSTLENS_ENABLE_MODEL_INFERENCE = "true"
```

Authenticate with Google Cloud Application Default Credentials using your
organization's approved process. The FHIR metadata probe can be enabled by
setting `FHIR_SERVER_BASE_URL` to a trusted HTTPS FHIR server. It only reads
the server's `/metadata` CapabilityStatement; it does not read or write patient
resources.

The initial backend scope is intentionally narrow:

- `POST /api/v1/models/medgemma/generations` sends text-only prompts to the
  configured MedGemma 2 Vertex AI endpoint.
- `GET /api/v1/integrations/fhir/metadata` reads and normalizes FHIR server
  capability metadata.
- Request tracing logs request IDs, HTTP methods, and response codes only; it
  does not log prompts or model output.

This is a development foundation, not a complete implementation of TrustLens
Core, FHIR exchange, HL7, DICOM, clinical workflows, or production data
infrastructure. The API key is a development guard, not a substitute for
production identity, authorization, tenant isolation, or security review.

## Container image

The website container is published to GitHub Container Registry:

```bash
docker pull ghcr.io/bigtink-digital-creations/trustlens:v0.1.0
docker run --rm -p 3000:3000 ghcr.io/bigtink-digital-creations/trustlens:v0.1.0
```

Then open [http://localhost:3000](http://localhost:3000). Release images are
built from the matching Git tag. The `latest` tag is reserved for stable
releases and is not assigned to pre-releases.

## Project structure

```text
app/
  components/       Shared site header and footer
  products/
    catalog.ts      Product descriptions and navigation groups
    [slug]/         Product detail page template
  page.tsx          Homepage
  layout.tsx        Root layout and site metadata
  globals.css       Site styles
backend/
  Dockerfile         Separate backend container image
  trustlens_api/     FastAPI app, Vertex AI gateway, and FHIR metadata adapter
  tests/             Python backend tests
  pyproject.toml     Python backend dependencies and packaging
Dockerfile          Production container build
.github/workflows/  Release container publishing
```

## Safety, privacy, and clinical use

TrustLens provides product-verification and healthcare technology services for
organisations and people. Do not use general-purpose model output to diagnose,
treat, or make decisions about a person's health. Clinical and regulated
workflows require appropriate evidence, qualified professional oversight,
institutional approval, and regulatory review before real-world use.

Use synthetic prompts and test data only. Do not send real patient information
or protected health information to the model endpoint. A configured inference
request is sent to the specified Google Cloud endpoint and may incur charges.
Model outputs are preliminary and must not inform diagnosis, treatment, triage,
or patient-management decisions. Before any real health-data processing,
establish appropriate legal authority, consent where required, privacy and
security safeguards, and clear data-governance rules. Review and comply with
the current [Health AI Developer Foundations terms](https://developers.google.com/health-ai-developer-foundations/terms)
before accessing or using MedGemma.

Do not add patient information, credentials, or other sensitive data to the
repository, issues, or pull requests.

## Contributing

Contributions and feedback are welcome. For website changes, please run
`npm run lint` and `npm run build`. For backend changes, run
`python -m unittest discover -s tests` from `backend`. Never include
identifiable health information or secrets in a contribution.

## License

This project is released under the [MIT License](./LICENSE).
