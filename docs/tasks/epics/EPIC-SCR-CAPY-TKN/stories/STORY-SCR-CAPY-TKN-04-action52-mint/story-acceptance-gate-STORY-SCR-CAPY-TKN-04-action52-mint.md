# Story acceptance gate — STORY-SCR-CAPY-TKN-04-action52-mint

- **Story:** Action 52: additional mint
- **Package:** `pkg-000021-20261013-capy-tkn-04-action52-mint.yaml`
- **Result:** PASS
- **Date:** 2026-10-13T13:02:53Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| 52 without `CAPYBARA_AMOUNT` → actionable error | PASS | `action52-mint.test.js`: empty amount throws `CAPYBARA_AMOUNT не задан` |
| 52 without `CAPYBARA_TO` mints to `DEPLOYER_ADDRESS` | PASS | omitted `to` equals deployer wallet address |
| mock: no on-chain mint; reality: mint tx (smoke) | PASS | mock: `Contract` not constructed, log `[MOCK] would mint 1 to …`; gfl: mocked `mint` + `mint tx` hash after TTY `да` |
| Uses `CAPY_TOKEN_ADDRESS` from config (required) | PASS | empty `config.token.address` throws `CAPY_TOKEN_ADDRESS не задан` |
| Unit: amount parse; default to; mock path | PASS | `1` → `100000000` (decimals 8); npm test 178 passing |

CLI `router.initialize` calls `provider.getNetwork()` before the action, so the mock no-broadcast proof is the unit smoke (`CAPYBARA_AMOUNT=1`), not a live RPC spawn. Live chain mint was not sent.

## Commands (live verification 2026-10-13T13:02:53Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 178 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
