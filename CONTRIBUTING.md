# Contributing to TrustLens

Thank you for contributing. Keep changes specific, tested, and safe for
healthcare use.

## Before you start

- Check existing issues and pull requests.
- Describe the problem, proposed approach, and test plan in your change.
- Do not include credentials, real patient data, production logs, or private
  organisation data.
- Use synthetic or clearly anonymised fixtures only.

## Development setup

### Website

```powershell
npm ci
npm run dev
npm run lint
npm run build
```

### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[test]"
python -m unittest discover -s tests
python -m uvicorn trustlens_api.api:app --reload
```

## Change requirements

- Update directly related documentation.
- Add focused tests for fixed or newly introduced behaviour.
- Preserve disabled-by-default integration behaviour.
- Do not add real health data to fixtures or tests.
- Do not claim a model result, product result, or integration is clinically
  validated unless evidence and an appropriate review exist.

## Pull request checklist

- [ ] Purpose and scope are clearly described.
- [ ] Website or backend commands are run and pass.
- [ ] Tests cover edge cases for the change.
- [ ] Configuration names and safety behaviour are documented.
- [ ] No secrets or sensitive data are included.
- [ ] Documentation distinguishes implemented, planned, and proposed features.

## Reporting issues

For normal bugs or feature requests, open a GitHub issue with reproduction
steps and relevant non-sensitive environment details.

For suspected vulnerabilities, follow [SECURITY.md](./SECURITY.md). Do not
publish a vulnerability publicly before it has been assessed.
