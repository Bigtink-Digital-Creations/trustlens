# Security, Privacy, and Responsible AI

## Reporting a vulnerability

Please do not report a suspected vulnerability through a public issue. Send a
clear, private report to the repository maintainers with:

- affected component and version or commit
- reproduction steps
- impact assessment
- proof of concept using synthetic data only
- suggested remediation, if available

Allow a reasonable period for investigation and coordinated disclosure. Avoid
data destruction, account abuse, or access to non-synthetic records.

## Sensitive data

Do not commit API keys, cloud credentials, patient records, personal
identifiers, or private organisation information.

The backend is a development foundation. The API key is not production
authentication or authorisation. Protected healthcare deployments require:

- approved identity and authorisation
- role and tenant isolation
- secrets management
- transport and storage encryption
- audit review
- retention and deletion controls
- incident and breach procedures
- legal and privacy review

## AI use

AI outputs are not authoritative clinical evidence. Model inference is disabled
until explicitly configured and must use approved synthetic or authorised data.
Before clinical use:

- define one specific intended use
- establish model and dataset provenance
- assess performance and failure modes for affected populations
- involve qualified professionals
- obtain institutional and regulatory approval where required
- maintain human review, source traceability, and escalation routes

Never submit model output as diagnosis, treatment, triage, or
patient-management advice.

## Product verification

A scan or label match indicates a need for verification only. It must not
override official recalls, laboratory analysis, regulatory records, or
qualified professional assessment.

Unknown, conflicting, expired, or insufficient evidence should produce an
explicit unknown or review-required result. It must not be converted into a
false safe or counterfeit classification.
