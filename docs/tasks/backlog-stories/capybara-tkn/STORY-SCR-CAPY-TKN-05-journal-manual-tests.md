# STORY-SCR-CAPY-TKN-05 — Journal + USER-MANUAL + acceptance tests

## Meta
- **Key:** `STORY-SCR-CAPY-TKN-05-journal-manual-tests`
- **Epic:** `EPIC-SCR-CAPY-TKN`
- **Status:** 🟢 Done (P3 2026-10-13T13:20:53Z) · pkg-000022 · gate PASS
- **Depends:** TKN-03, TKN-04
- **Interview:** journal types in mock+reality; docs; HTML parallel note
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Закрыть продукт: записи в журнал при деплое/доэминте, секции в USER-MANUAL для 51/52, регрессия тестов и P1 helper update (действия 0–4 **и** 51/52).

## Scope
- Journal NDJSON events (both modes):
  - `token_deployed` — fields min: type, ts, mode, deployer, address (or `wouldDeploy`), txHash?, chainId
  - `token_minted` — type, ts, mode, token, to, amountHuman/amountWei, txHash?, mock flag
  - Paths: same SSOT as other journal writers (`logs/capybara/` / mock subdir per LOGGING.md)
- Update [USER-MANUAL.md](../../../manuals/USER-MANUAL.md): § action 51/52; env table `DEPLOYER_*`; examples mock/reality; note HTML mint remains parallel ([README-mint.md](../../../../scripts/README-mint.md))
- Update P1 system prompt in USER-MANUAL to mention 51/52 (not only 0–4)
- LOGGING.md: document new types if file lists event types
- `.env.example` already from TKN-01 — verify synced
- Tests: integration-style unit for journal write on mock 51/52; full `npm test` green
- Epic goal checkboxes / INDEX status left for gate

## Acceptance Criteria
- [x] Mock 51 writes `token_deployed` (or agreed type) to journal
- [x] Mock 52 writes `token_minted`
- [x] USER-MANUAL documents 51/52 + deployer env + copy-address instruction
- [x] P1 text lists actions including 51/52
- [x] HTML mint called out as parallel / not replaced
- [x] `cd capybara && npm test` green
- [x] Actions 0–4 regression OK

## Вне scope
- Deprecating HTML mint
- Live gfl_reality CI (manual operator smoke only)

## Точки в коде / docs
- journal writer paths used by DailyPayments / ActivityPayout
- `docs/manuals/USER-MANUAL.md`, `docs/LOGGING.md`
- tests under `capybara/tests/unit/`

## Subtasks

### t01 — Journal schema + writer hooks in 51/52
- **AC:** types exist; mock+reality both write; LOGGING.md updated

### t02 — USER-MANUAL § 51/52 + env table
- **AC:** examples with `node capybara/cli/capybara.js`; copy CAPY_TOKEN_ADDRESS note

### t03 — P1 prompt refresh (0–4 and 51/52)
- **AC:** system text mentions contract actions; still forbids inventing actions

### t04 — Unit/journal tests + full suite
- **AC:** npm test green; journal assertions

### t05 — Story/epic acceptance gate
- **AC:** epic goals checked; smoke notes for mock 51/52

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Manual mock: 51 then (with token in env) 52 amount=1
**Validated:** PASS 2026-10-13T13:20:53Z · npm test 181 passing
