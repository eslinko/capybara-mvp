## Task workspace — `task-scr-capybara-t01-sign-page-shell`

- Story: [`../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md)
- Prerequisite: soft EDGE-01 `/auth/verify` Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-01 · `task-scr-capybara-t01-sign-page-shell`  
**Scaffolded:** 2026-11-24T08:07:50Z  
**P3 Done:** 2026-11-24T08:13:13Z  
---

## Task: implement — Sign page shell `/sign/{signToken}`

### Цель
HTML from host bootstrap path `/sign/{signToken}` (arch-02). Minimal signing page shell host-served. File names TBD at P3. Do not invent AC.

### Code Facts
- `/sign/*` Absent under `capybara/` as-of scaffold.
- Host compose Present: `host/server.js` / `host/authHttp.js`.

### AC/DoD
- [x] Sign page shell served from host bootstrap path `/sign/{signToken}`
- [x] Same page usable by both channels later (C15 / AC-W08 prep)

### Где менять
- `capybara/host/` (new sign HTML/JS + route wire)
- tests under `capybara/tests/unit/` (later t04)

### Out of scope
- WPROOF-02 mint/store · channel evidence · Terminal POC · invent AC.

### Проверка
`cd capybara && npm test`
