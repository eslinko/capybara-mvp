## Task workspace — `task-scr-capybara-t01-mount-invite-store-host-runtime`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: INV-01…03 Done · AUTH bootstrap Present · EDGE session Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:09:37Z  
**Wave:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-04 · `task-scr-capybara-t01-mount-invite-store-host-runtime`  
**Scaffolded:** 2026-11-25T15:05:20Z  
---

## Task: implement — Mount InviteStore on host runtime

### Цель
InviteStore available on live host auth runtime (compose). **As-is gap:** not on `createAuthRuntime`.

### Code Facts
- InviteStore Present (core) — `packages/core/src/invite/InviteStore.js`
- `createAuthRuntime` mounts MembershipStore; InviteStore **Absent** — `host/authHttp.js`

### AC/DoD
- [x] AC-G3-01 (runtime prerequisite): InviteStore on host auth runtime compose

### Где менять
- `host/authHttp.js` (`createAuthRuntime` compose)
- reuse: `packages/core/src/invite/InviteStore.js`

### Out of scope
- Opaque invite token · INV-05 bind · EDGE-08 persistence · invent route path as AC

### Проверка
InviteStore injectable / Present on live host runtime object.
