## Task workspace — `task-scr-capybara-t02-user-manual-51-52`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-05 · t02  
**Scaffolded:** 2026-10-13T13:14:01Z  
**Closed:** 2026-10-13T13:20:53Z  
---

## Task: USER-MANUAL § 51/52 + env table

### Цель
USER-MANUAL documents actions 51 and 52, the `DEPLOYER_*` env table, mock and reality examples, the copy-`CAPY_TOKEN_ADDRESS` note, and that HTML mint stays parallel.

### Code Facts
- `capybara/docs/manuals/USER-MANUAL.md` has sections for actions 0–4. No § for 51/52.
- Examples elsewhere use `node capybara/cli/capybara.js`.
- `.env.example` already lists `DEPLOYER_ADDRESS` and `DEPLOYER_PRIVATE_KEY` (L19–L20). Verify synced. Do not rewrite those lines unless they drift.
- An unstaged USER-MANUAL line already points browser mint at `scripts/README-mint.md`. That line is not this section. HTML mint stays parallel and is not deprecated.

### AC/DoD
- [x] USER-MANUAL documents 51/52 + deployer env + copy-address instruction
- [x] HTML mint called out as parallel / not replaced
- [x] examples with `node capybara/cli/capybara.js`; copy CAPY_TOKEN_ADDRESS note

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Deprecating HTML mint
- P1 system-prompt text (t03)

### Проверка
Read the new § against the AC. Full `npm test` at t04.
