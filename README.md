# TrustLens

**Connected healthcare systems, with carefully governed AI.**

![TrustLens homepage preview](./public/trustlens-homepage-preview.png)

TrustLens is an open-source healthcare technology initiative building connected
digital services for healthcare providers, medical companies, laboratories,
pharmacies, public-health teams, government organisations, and the people they
serve. The goal is to help existing healthcare systems work together through
interoperable software, secure information exchange, and responsible AI where
it supports a defined workflow.

TrustLens is a healthcare company first, not just an AI product. Its product
vision starts with institutional healthcare workflows and aims to connect
healthcare organisations, public institutions, and people over time.

## What this repository contains

This repository currently contains the TrustLens public website and an early
product-concept prototype built with Next.js. It is not a deployed healthcare
platform, clinical decision-support system, or AI inference service. Product
pages describe proposed directions, not available or clinically validated
capabilities.

### Product areas

- **Platform:** TrustLens Core, Healthcare Integrations, AI Model Gateway, and
  Data Infrastructure.
- **Clinical:** TrustLens Clinical, TrustLens Imaging, TrustLens Diagnostics,
  and Pharmacy & Medication Safety.
- **People:** TrustLens Verify, TrustLens Personal, Consumer Health
  Intelligence, and Institutional Partnerships.
- **Intelligence:** TrustLens Government, Population Intelligence, TrustLens
  Research, and Clinical Validation.

The AI Model Gateway is provider-agnostic by design. No model provider or
inference integration is currently configured in this repository.

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4

## Run locally

### Requirements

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

## Container image

Published release images are available from GitHub Container Registry:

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
Dockerfile          Production container build
.github/workflows/  Release container publishing
```

## Safety, privacy, and clinical use

This project is an early website and product prototype. Do not use it to
diagnose, treat, or make decisions about a person's health. Proposed clinical
workflows require appropriate evidence, qualified professional oversight,
institutional approval, and regulatory review before any real-world use.

Do not add real patient information, protected health information, credentials,
or other sensitive data to the repository, issues, or pull requests. Any future
health-data processing must have appropriate legal authority, consent where
required, privacy and security safeguards, and clear data-governance rules.

## Contributing

Contributions and feedback are welcome. For code changes, please run
`npm run lint` and `npm run build` before opening a pull request. Never include
identifiable health information or secrets in a contribution.

## License

This project is released under the [MIT License](./LICENSE).
