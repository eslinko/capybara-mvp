## Task workspace — `task-scr-capybara-t04-cli-parse-precheck`

- Story: [`../STORY-SCR-CAPY-TKN-01-config-registry-5x.md`](../STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000018-20261013-capy-tkn-01-registry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-01 · t04  
**Scaffolded:** 2026-10-13T11:02:37Z  
**Closed:** 2026-10-13T11:13:26Z  
---

## Task: CLI parse / precheck smoke

### Цель
`CAPYBARA_ACTION=51` accepted by parseInt; no `CAPYBARA_WALLET` required for 51/52.

### Code Facts
- `capybara/cli/capybara.js` parses `CAPYBARA_ACTION` with `parseInt` (L23).
- `CAPYBARA_WALLET` is required only for actions 1, 2, and 4 (L29). Actions 51/52 must not gain that precheck.

### AC/DoD
- [x] `CAPYBARA_ACTION=51` accepted by parseInt
- [x] no `CAPYBARA_WALLET` required for 51/52

### Где менять
- `capybara/cli/capybara.js`

### Out of scope
- HTML mint

### Проверка
Parse 51 and 52 without `CAPYBARA_WALLET` does not exit on the wallet precheck.
