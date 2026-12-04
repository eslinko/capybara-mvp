# Story acceptance gate — STORY-SCR-CAPY-MINT-02-extract-mint-module

- **Story:** Extract mint module (логика вне HTML)
- **Package:** `pkg-000013-20261012-capy-mint-02-extract.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T10:18:04Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `capybara/scripts/capybara-mint.js` существует и использует config-константы (адрес/RPC не захардкожены повторно в mint.js) | PASS | file uses `CapyMintConfig`; no `0xFF5053` in mint.js |
| Путь вызова: `ethers.Contract(CAPY_TOKEN_ADDRESS, …).mint(…)` — без `contract.deploy` | PASS | `new ethersLib.Contract(...).mint`; no `.deploy(` |
| Нет зависимостей на Hardhat / deploy-скрипты | PASS | no hardhat/artifacts; deploy scripts not edited this wave |
| Валидация + error mapping эквивалентны текущему HTML (или явно улучшены с комментарием) | PASS | same RU strings; non-Error throws use `String(error)` (header comment) |
| Модуль экспортирует точку входа для form submit (имя зафиксировать в коде + одном комментарии) | PASS | `window.runCapyMint` named in file header |

## Commands (live verification 2026-10-12T10:18:04Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
test -f capybara/scripts/capybara-mint.js
cd capybara && npm test
# → 147 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
