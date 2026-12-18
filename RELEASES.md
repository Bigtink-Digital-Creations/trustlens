# Releases and Public Demos

## Public demo

The repository website can be run publicly or locally as a product and
documentation demo:

```powershell
npm ci
npm run dev
```

Production builds can be previewed with:

```powershell
npm run build
npm start
```

Demo deployments must clearly state that:

- product pages describe public or planned areas
- institutional availability varies
- a verification scan requires independent confirmation
- the API is not a clinically validated decision-support service

Do not publish synthetic demos that imply real hospital, laboratory,
regulatory, or patient-system integration unless that integration exists.

## Container releases

Website container images are published to GitHub Container Registry from
matching GitHub release tags. `latest` is assigned only to stable releases.

Before a release:

1. Run website lint and build.
2. Run all backend unit tests.
3. Review security and configuration changes.
4. Confirm README and product wording match implementation.
5. Publish a GitHub release with a concise change summary.

## External adoption

Genuine adoption requires external maintainers and institutions to run, test,
review, or contribute to the project. Public contributors can help by:

- opening reproducible, non-sensitive bugs
- submitting tested documentation or code fixes
- adding synthetic interoperability fixtures
- improving accessibility and performance
- reviewing security and responsible-AI designs

Do not invent users, contributors, stars, integrations, or validation
partners. Adoption evidence should include links or reproducible repository
records.
