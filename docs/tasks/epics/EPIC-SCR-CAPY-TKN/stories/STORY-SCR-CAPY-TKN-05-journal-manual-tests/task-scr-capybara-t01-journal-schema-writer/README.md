## Task workspace — `task-scr-capybara-t01-journal-schema-writer`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Prerequisite: TKN-03, TKN-04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-05 · t01  
**Scaffolded:** 2026-10-13T13:14:01Z  
**Closed:** 2026-10-13T13:20:53Z  
---

## Task: Journal schema + writer hooks in 51/52

### Цель
Actions 51 and 52 append NDJSON in both mock and `gfl_reality`. Types `token_deployed` and `token_minted` exist. `docs/LOGGING.md` lists them.

### Code Facts
- `DeployCapybaraTokenAction._journalShape` returns the shape on the result only (`packages/core/src/actions/DeployCapybaraTokenAction.js`). It does not call `appendTypedLedgerEntry`. Fields today: `type`, `address`, `txHash`, `deployer`, `mode`, `mock`, `timestamp`. No `ts`, no `wouldDeploy` on the journal object, no `chainId`.
- `MintCapybaraTokenAction._journalShape` is also result-only. Fields today use `tokenAddress` and `timestamp`. Story names are `token` and `ts`.
- Writer: `appendTypedLedgerEntry` in `packages/core/src/daily-payments/ndjsonLogWriter.js`. `resolveLogDirForMode` sends mock to `logs/capybara/mock/` and `gfl_reality` to `logs/capybara/`. Do not add a second log root. The wallet argument is required; 51/52 have no `CAPYBARA_WALLET`. Use the deployer address as that key.
- `docs/LOGGING.md` §1.4 lists `day`, `payment`, `sweep`, `charge`, `activity_validated`, `payout` only.

### AC/DoD
- [x] types exist; mock+reality both write; LOGGING.md updated
- [x] Mock 51 writes `token_deployed` (or agreed type) to journal
- [x] Mock 52 writes `token_minted`

### Где менять
- `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js`
- `capybara/packages/core/src/actions/MintCapybaraTokenAction.js`
- `capybara/docs/LOGGING.md`

### Out of scope
- Deprecating HTML mint
- Live gfl_reality CI

### Проверка
`cd capybara && npm test` (full suite at t04).
