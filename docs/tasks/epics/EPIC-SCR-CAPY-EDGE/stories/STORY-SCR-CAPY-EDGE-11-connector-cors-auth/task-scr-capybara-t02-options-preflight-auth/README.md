## Task workspace — `task-scr-capybara-t02-options-preflight-auth`

- Story: [`../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`](../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md)
- Prerequisite: t01 soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:23:08Z  
**Wave:** `pkg-000095-20261127-capy-edge-11-connector-cors-auth`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-11 · `task-scr-capybara-t02-options-preflight-auth`  
**Scaffolded:** 2026-11-27T13:19:47Z  
---

## Task: implement — OPTIONS preflight on auth paths

### Цель
`OPTIONS` preflight → 204 with required Allow-Methods/Headers.

### AC/DoD
- [x] AC-EDGE-11-02: OPTIONS on both paths returns 204 with `POST,OPTIONS` and `Content-Type,Accept`

### Evidence
- `tryHandleAuthRequest` OPTIONS branch · harness OPTIONS on `/auth/challenge` + `/auth/verify`
