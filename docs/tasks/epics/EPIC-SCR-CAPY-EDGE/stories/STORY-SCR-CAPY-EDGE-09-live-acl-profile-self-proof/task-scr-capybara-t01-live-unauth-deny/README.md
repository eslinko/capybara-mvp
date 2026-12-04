## Task workspace — `task-scr-capybara-t01-live-unauth-deny`

- Story: [`../STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md`](../STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md)
- Prerequisite: EDGE-03 Done · soft live Railway host

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done **Pass**  
**Wave:** `pkg-000091-20261125-capy-edge-09-live-acl-profile-self-proof`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-09 · `task-scr-capybara-t01-live-unauth-deny`  
**Scaffolded:** 2026-11-25T15:49:37Z  
**Closed:** 2026-11-25T15:52:36Z  
---

## Task: implement — Live unauth deny

### Цель
Railway: unauth `profile.self` → deny; record evidence. **AC-I01** · **Arch:** `02-bootstrap-session-and-capability-probe.md`.

### Code Facts
- Unit probe Present — `host/capabilityProbe.js` DualAuth→RoleGate
- Live: `GET https://capybara-mvp.up.railway.app/v1/capabilities/profile.self` → **401** `EAUTH_DUAL_DENY` / `EAUTH_SESSION_MISSING` (P3 2026-11-25)

### AC/DoD
- [x] AC-G9-01: Live unauth `profile.self` → deny (record evidence)

### Evidence
[`docs/manuals/evidence/live-acl-profile-self-unauth-deny-result.md`](../../../../../manuals/evidence/live-acl-profile-self-unauth-deny-result.md)

### Out of scope
- Invent Pass · Express CRUD · invite HTTP body

### Проверка
Live unauth deny recorded · Pass.
