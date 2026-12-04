## Task workspace — `task-scr-capybara-t01-cors-origin-allowlist`

- Story: [`../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`](../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md)
- Prerequisite: EDGE-01 Done · soft PAUTH-09

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:23:08Z  
**Wave:** `pkg-000095-20261127-capy-edge-11-connector-cors-auth`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-11 · `task-scr-capybara-t01-cors-origin-allowlist`  
**Scaffolded:** 2026-11-27T13:19:47Z  
---

## Task: implement — CORS Origin allowlist

### Цель
Allowlist Connector Origins (local + HTTPS Connector) for challenge/verify. Arch-08/04 §2 · PAUTH-09 §3.

### Code Facts
- `/auth/challenge|verify` Present — `capybara/host/authHttp.js`
- Defaults: `http://127.0.0.1:8080` · `http://localhost:8080`
- Extras: `CAPY_CONNECTOR_CORS_ORIGINS` (comma-separated; `*` stripped)

### AC/DoD
- [x] AC-EDGE-11-01: Allowed Origin receives ACAO echo (not `*`)
- [x] AC-EDGE-11-05 soft: no challenge/verify body contract invent

### Evidence
- `host/authHttp.js` — `resolveConnectorCorsAllowlist` · ACAO on challenge/verify
- `tests/unit/host-edge11-connector-cors.test.js`
