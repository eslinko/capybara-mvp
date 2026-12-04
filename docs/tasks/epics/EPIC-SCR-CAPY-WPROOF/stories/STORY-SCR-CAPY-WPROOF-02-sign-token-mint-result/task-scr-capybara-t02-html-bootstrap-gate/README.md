## Task workspace — `task-scr-capybara-t02-html-bootstrap-gate`

- Story: [`../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md)
- Prerequisite: t01 mint

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-02 · `task-scr-capybara-t02-html-bootstrap-gate`  
**Scaffolded:** 2026-11-24T08:16:57Z  
---

## Task: implement — HTML bootstrap gate

### Цель
HTML bootstrap **only if** token active **and** challenge pending. Replay/expiry/unknown/consumed → fail-closed (AC-W09). Harden WPROOF-01 gate; do not invent AC.

### Code Facts
- `GET /sign/{token}` Present from WPROOF-01 with basic pending check.
- Need full fail-closed matrix after mint + consume.

### AC/DoD
- [x] Signing URL uses unique one-time token; replay/expiry/unknown fail-closed (AC-W09)
- [x] HTML closed after challenge consume even if token-mark glitches

### Где менять
- `capybara/host/signHttp.js` · `signTokenStore.js`

### Out of scope
- Encoding invent · channel manuals.

### Проверка
`cd capybara && npm test`
