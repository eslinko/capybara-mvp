## Task workspace — `task-scr-capybara-t01-live-factory-admin-client`

- Story: [`../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`](../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md)
- Prerequisite: soft AUTH-02 · memory double Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-01 · `task-scr-capybara-t01-live-factory-admin-client`  
**Scaffolded:** 2026-11-24T13:59:25Z  
---

## Task: implement — Live factory + Admin client

### Цель
Working live port factory using `@supabase/supabase-js` Admin Auth; `createOrLinkUser(proof)` → `{ userId, address, created }` same contract as memory double. Path: `packages/core/src/auth/supabaseAuthPort.js` (beside/replacing residual body). Soft re-export via `auth/index.js`. Do not invent AC.

### Code Facts
- `createLiveSupabaseAuthPortResidual` throw Present.
- Working live Admin client **Absent**.

### AC/DoD
- [x] Live port create/link per arch-01 (AC-S02 contract)
- [x] Residual throw not the production live factory design

### Где менять
- `capybara/packages/core/src/auth/supabaseAuthPort.js`
- Soft: `packages/core/src/auth/index.js`

### Out of scope
- Host wiring · Dockerfile dep alone · HTTP invent · live project required.

### Проверка
Factory Present; createOrLinkUser contract matches memory double shape.
