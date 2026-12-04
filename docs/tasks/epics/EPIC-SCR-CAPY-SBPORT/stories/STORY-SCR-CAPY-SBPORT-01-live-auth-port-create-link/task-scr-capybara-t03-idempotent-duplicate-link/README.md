## Task workspace — `task-scr-capybara-t03-idempotent-duplicate-link`

- Story: [`../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`](../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-01 · `task-scr-capybara-t03-idempotent-duplicate-link`  
**Scaffolded:** 2026-11-24T13:59:25Z  
---

## Task: implement — Idempotent duplicate→link

### Цель
`admin.createUser`; on duplicate → resolve by email → `created: false`. Idempotent create/link. Do not invent AC.

### Code Facts
- Memory double already returns `created: false` on existing address.
- Live Admin duplicate path **Absent**.

### AC/DoD
- [x] Live port create/link per arch-01 (AC-S02 contract)

### Где менять
- `capybara/packages/core/src/auth/supabaseAuthPort.js`

### Out of scope
- Address rebind · invent HTTP · host wiring.

### Проверка
Second createOrLinkUser same address → `created: false` + same userId path.
