# CLAUDE.md

## Required Reading

Before making changes, read:

- docs/00_project_overview.md
- docs/03_acceptance_criteria.md
- docs/10_test_strategy.md
- docs/11_mock_test_plan.md
- docs/16_ac_test_matrix.md

## Rules

- Keep business logic in `src/services`.
- Do not call external APIs.
- Do not remove failing tests just to pass CI.
- Update tests when behavior changes.
- If a change requires real DB or external API, mark it as ENV_REQUIRED.

## Demo Intent

This repository demonstrates a short AI-assisted development flow:

```text
ChatGPT scaffold -> local test -> GitHub Actions CI -> intentional failure -> AI fix
```
