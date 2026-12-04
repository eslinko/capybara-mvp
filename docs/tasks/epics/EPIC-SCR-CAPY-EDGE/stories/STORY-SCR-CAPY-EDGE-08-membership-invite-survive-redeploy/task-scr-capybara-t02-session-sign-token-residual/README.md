## Task workspace — `task-scr-capybara-t02-session-sign-token-residual`

- Story: [`../STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md`](../STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md)
- Prerequisite: EDGE-01 session surface · soft WPROOF SignToken

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:45:13Z  
**Wave:** `pkg-000090-20261125-capy-edge-08-membership-invite-survive-redeploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-08 · `task-scr-capybara-t02-session-sign-token-residual`  
**Scaffolded:** 2026-11-25T15:42:26Z  
---

## Task: implement — Session/sign-token residual

### Цель
Bearer / SignToken may remain TTL/ephemeral if documented honesty.

### Code Facts
- BearerSessionStore + SignTokenStore process/TTL — wipe on restart allowed
- Documented in IDENTITY §4 + MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL §3

### AC/DoD
- [x] AC-G8-03 (session carve-out): Bearer/SignToken TTL/ephemeral honesty documented

### Проверка
Session wipe ≠ invent membership durability Done.
