# Story acceptance gate — STORY-SCR-CAPY-TKN-05-journal-manual-tests

- **Story:** Journal + USER-MANUAL + acceptance tests
- **Package:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests.yaml`
- **Result:** PASS
- **Date:** 2026-10-13T13:20:53Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Mock 51 writes `token_deployed` (or agreed type) to journal | PASS | `action-51-52-journal.test.js`: NDJSON under `mock/<deployer>.ndjson`, `wouldDeploy: true` |
| Mock 52 writes `token_minted` | PASS | same file: `amountHuman: "1"`, `amountWei: "100000000"`, `token` = config address |
| USER-MANUAL documents 51/52 + deployer env + copy-address instruction | PASS | `docs/manuals/USER-MANUAL.md` § действия 51 и 52; env table `DEPLOYER_*`; copy `CAPY_TOKEN_ADDRESS=` |
| P1 text lists actions including 51/52 | PASS | P1 system text «0–4, 51 и 52»; правило «Не выдумывай» сохранено |
| HTML mint called out as parallel / not replaced | PASS | USER-MANUAL ссылка на `scripts/README-mint.md`, команды 51/52 его не заменяют |
| `cd capybara && npm test` green | PASS | 181 passing |
| Actions 0–4 regression OK | PASS | полный suite, прежние тесты действий 0–4 зелёные |

CLI `router.initialize` calls `provider.getNetwork()` before the action, so the mock journal proof is the unit smoke (`CAPYBARA_AMOUNT=1` via `amountHuman: '1'`), not a live RPC spawn. Live chain deploy/mint was not sent. `gfl_reality` journal write is covered by a mocked factory into a temp dir, outside `mock/`.

## Commands (live verification 2026-10-13T13:20:53Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 181 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
