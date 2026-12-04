## Task workspace — `task-scr-capybara-t02-live-founder-allow`

- Story: [`../STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md`](../STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md)
- Prerequisite: EDGE-03 · soft AUTH-05 founder membership · live host

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done **Residual**  
**Wave:** `pkg-000091-20261125-capy-edge-09-live-acl-profile-self-proof`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-09 · `task-scr-capybara-t02-live-founder-allow`  
**Scaffolded:** 2026-11-25T15:49:37Z  
**Closed:** 2026-11-25T15:52:36Z  
---

## Task: implement — Live founder allow

### Цель
Post-bootstrap Bearer: founder allow subject to RoleGate; record evidence. **AC-I02**.

### Code Facts
- Unit: authed membership → probe allow Present (EDGE-03)
- Soft AUTH-05 dual Sign → one bootstrap for founder membership
- Soft EDGE-08: in-memory wipe on redeploy — re-bootstrap if needed
- **This P3:** post-bootstrap Bearer **not exercised** — Residual labeled · **no invent Pass**

### AC/DoD
- [x] AC-G9-02: Live authed founder (post-bootstrap) → allow subject to role ACL (record evidence) — **Residual**

### Evidence
[`docs/manuals/evidence/live-acl-profile-self-residual.md`](../../../../../manuals/evidence/live-acl-profile-self-residual.md) · checklist [`LIVE-ACL-PROFILE-SELF-PROOF.md`](../../../../../manuals/LIVE-ACL-PROFILE-SELF-PROOF.md)

### Out of scope
- Invent Pass · invent founder membership without bootstrap · Express CRUD

### Проверка
Residual labeled · founder allow Pass not invented.
