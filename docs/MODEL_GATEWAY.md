# AI Model Gateway

The backend currently contains one model adapter:

- **MedGemma 2** through a Google Cloud Vertex AI Model Garden endpoint.

No provider, project, endpoint, credentials, or inference access is included
in the repository.

## Supported configuration

| Variable | Purpose |
|---|---|
| `TRUSTLENS_API_KEY` | Development API-key guard |
| `GOOGLE_CLOUD_PROJECT` | Vertex AI project |
| `GOOGLE_CLOUD_LOCATION` | Vertex AI region |
| `MEDGEMMA_ENDPOINT_ID` | Deployed endpoint ID |
| `MEDGEMMA_USE_DEDICATED_ENDPOINT` | Dedicated endpoint mode; default `true` |
| `TRUSTLENS_ENABLE_MODEL_INFERENCE` | Explicit inference enablement; default `false` |
| `TRUSTLENS_REQUEST_TIMEOUT_SECONDS` | Request timeout, from 1 to 120 seconds |

## Runtime behaviour

Inference is available only when the API key, project, location, endpoint,
and explicit enablement flag are configured.

The current chat payload uses:

```json
{
  "@requestFormat": "chatCompletions",
  "messages": [{"role": "user", "content": "Synthetic prompt"}],
  "max_tokens": 256,
  "temperature": 0,
  "chat_template_kwargs": {"enable_thinking": false}
}
```

Responses are limited to text, checked for empty or unexpected output, and
returned with a clinical-review disclaimer.

## Adapter contract

Adapters implement:

```python
def generate(self, prompt: str, max_tokens: int) -> str:
    ...
```

The HTTP route remains responsible for authentication, input limits,
disabled-state responses, cache-control, and safe error messages.

## Safety requirements

- Use synthetic prompts unless the deployment has legal authority and
  appropriate safeguards for other data.
- Keep prompts and model output out of application logs.
- Record model and endpoint versions for auditing.
- Evaluate exact model behavior and safety for each intended use.
- Do not use general-purpose outputs for diagnosis or treatment decisions.
