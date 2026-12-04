## Task workspace — `task-scr-capybara-t01-manual-draft`

- Story: [`../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`](../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md)
- Prerequisite: EDGE-01…03 product Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-04 · `task-scr-capybara-t01-manual-draft`  
**Scaffolded:** 2026-11-22T11:41:50Z  
---

## Task: docs — Manual draft (env + flows + residual)

### Цель
Create `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`: env checklist, `/auth`+bootstrap, probe deny/allow, in-memory residual after redeploy, REQ-10 pointer. Arch: `03-env-verify-coexistence-residual.md`. Do not invent AC.

### Code Facts
- Identity-edge manual Absent as-of scaffold.
- Product paths Present: `host/authHttp.js` · bootstrap · `host/capabilityProbe.js`.

### AC/DoD
- [ ] Manual Present with bootstrap/verify steps (AC-I07)
- [ ] Documents `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` separation + redeploy residual
- [ ] Points to REQ-10 for MetaMask POC when Present

### Где менять
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md` (new)
- optional cross-link from `USER-MANUAL.md` (pointer only)

### Out of scope
- REQ-10 POC body · REQ-09 live port · new HTTP features · invent live PASS.

### Проверка
`test -f capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
