# Synthetic FHIR Interoperability Demo

The current FHIR integration demonstrates capability discovery only. It does
not read or write Patient, Observation, Medication, or other clinical records.

## Run against a synthetic server

Set a trusted HTTPS URL for a synthetic or test FHIR server:

```powershell
$env:TRUSTLENS_API_KEY = "replace-with-a-local-secret"
$env:FHIR_SERVER_BASE_URL = "https://fhir.example.test/r4"
python -m uvicorn trustlens_api.api:app --reload
```

The server must return a synthetic `CapabilityStatement` at `/metadata`.
Example:

```json
{
  "resourceType": "CapabilityStatement",
  "fhirVersion": "4.0.1",
  "software": {
    "name": "Synthetic TrustLens FHIR Server"
  },
  "rest": [
    {
      "resource": [
        {"type": "Patient"},
        {"type": "Observation"},
        {"type": "Medication"},
        {"type": "Patient"}
      ]
    }
  ]
}
```

Call the local API:

```powershell
curl.exe -H "X-API-Key: replace-with-a-local-secret" `
  http://localhost:8000/api/v1/integrations/fhir/metadata
```

Expected shape:

```json
{
  "fhir_version": "4.0.1",
  "server_name": "Synthetic TrustLens FHIR Server",
  "resource_types": ["Medication", "Observation", "Patient"]
}
```

## Boundaries

- HTTPS is mandatory for configuration.
- Redirects are not followed.
- Capability bodies are size-limited.
- Resources are deduplicated and sorted.
- Real patient data must not be used in public demos or repositories.
- The integration's metadata result is not clinical evidence or a validated
  exchange workflow.
