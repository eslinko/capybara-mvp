# Story acceptance gate — STORY-SCR-CAPY-TKN-01-config-registry-5x

- **Story:** Config + action registry 5x (51/52 scaffold)
- **Package:** `pkg-000018-20261013-capy-tkn-01-registry.yaml`
- **Result:** PASS
- **Date:** 2026-10-13T11:13:26Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `DEPLOYER_*` в `.env.example` и читаются config’ом | PASS | `.env.example`; `config.deployer` + `normalizePrivateKey` |
| `CAPYBARA_ACTION=51` стартует без валидного `CAPY_TOKEN_ADDRESS` | PASS | `loadAndValidateConfig` without token |
| `CAPYBARA_ACTION=5` → понятная ошибка | PASS | CLI spawn and `executeAction(5)` → `use 51 or 52` |
| `51` и `52` присутствуют в `getAvailableActions()` / actionMap | PASS | `[0, 1, 2, 3, 4, 51, 52]` |
| Existing actions 0–4 tests green (token still required for them) | PASS | npm test 153 passing |

## Commands (live verification 2026-10-13T11:13:26Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 153 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
