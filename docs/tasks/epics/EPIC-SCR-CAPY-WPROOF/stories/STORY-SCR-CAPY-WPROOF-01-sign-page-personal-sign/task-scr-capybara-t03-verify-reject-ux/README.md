## Task workspace — `task-scr-capybara-t03-verify-reject-ux`

- Story: [`../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](../STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-01 · `task-scr-capybara-t03-verify-reject-ux`  
**Scaffolded:** 2026-11-24T08:07:50Z  
**P3 Done:** 2026-11-24T08:13:13Z  
---

## Task: implement — Verify + reject UX

### Цель
POST `/auth/verify` `{ challengeId, signature }` only. Fail paths reject/cancel/bad sig do not grant capabilities (AC-W04). Optional `client-event` wallet_reject **without** terminalizing `/result` (arch-00/02). Do not invent AC.

### Code Facts
- Host `POST /auth/verify` Present in `host/authHttp.js`.
- `/result` consume = WPROOF-02 OOS body; optional non-terminal client-event only.

### AC/DoD
- [x] Host accepts verify for matching EOA (AC-W01)
- [x] Reject/cancel/bad signature → no family capabilities (AC-W04)

### Где менять
- host sign page JS · wire to existing `/auth/verify`

### Out of scope
- WPROOF-02 `/result` store body · invent live PASS · invent AC.

### Проверка
`cd capybara && npm test`
