## Task workspace — `task-scr-capybara-t04-golden-vector-unit`

- Story: [`../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md)
- Prerequisite: t02 encoding path

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-01 · `task-scr-capybara-t04-golden-vector-unit`  
**Scaffolded:** 2026-11-24T08:07:50Z  
**P3 Done:** 2026-11-24T08:13:13Z  
---

## Task: test — Golden vector unit (C6)

### Цель
Unit: `params[0]` = checked-in hex constant (arch-01 / crypto C6). Do not invent AC.

### Code Facts
- Crypto analysis: `analysis-wallet-personal-sign-crypto-2026-11-23.md` C1–C6.
- Golden hex Absent as-of scaffold.

### AC/DoD
- [x] Golden vector unit: `params[0]` = checked-in hex constant (arch-01)

### Где менять
- `capybara/tests/unit/` (new golden vector test + fixture)

### Out of scope
- Live MetaMask E2E · invent AC · Phase 2 Done claim.

### Проверка
`cd capybara && npm test`
