## Task workspace — `task-scr-capybara-t01-read-challenge-origin`

- Story: [`../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`](../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md)
- Prerequisite: soft EDGE-11

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:29:40Z  
**Wave:** `pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-12 · `task-scr-capybara-t01-read-challenge-origin`  
**Scaffolded:** 2026-11-27T13:26:28Z  
---

## Task: implement — Read challenge Origin

### Цель
Read `Origin` on challenge request for Connector SIWE path.

### AC/DoD
- [x] Origin captured via allowlist resolve (soft AC-EDGE-12-01/02)

### Evidence
- `resolveConnectorSiweChallengeOpts` · `resolveAllowedConnectorOrigin` in `host/authHttp.js`
