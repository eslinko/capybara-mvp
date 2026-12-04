## Task workspace — `task-scr-capybara-t02-eip1193-personal-sign`

- Story: [`../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md)
- Prerequisite: t01 sign page shell

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-01 · `task-scr-capybara-t02-eip1193-personal-sign`  
**Scaffolded:** 2026-11-24T08:07:50Z  
**P3 Done:** 2026-11-24T08:13:13Z  
---

## Task: implement — EIP-1193 Connect + `personal_sign`

### Цель
Connect via EIP-1193 and call `personal_sign` over the **exact** host challenge `message` (not `challengeId`). Encoding per arch-01 (UTF-8→hex, params `[data, address]`) · crypto C1–C5. Do not invent AC.

### Code Facts
- Core verify Present; client sign page Absent.
- No product/pool private keys for login proof (AC-W02).

### AC/DoD
- [x] Page signs exact stored `message` (AC-W01 prep)
- [x] No product/pool private keys required for login proof (AC-W02)

### Где менять
- host sign page JS (under `capybara/host/`)

### Out of scope
- Server `personal_sign` · ERC-1271 · WPROOF-02 token mint · invent AC.

### Проверка
`cd capybara && npm test`
