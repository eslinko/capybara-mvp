## Task workspace — `task-scr-capybara-t02-failclosed-proof-store-label`

- Story: [`../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md)
- Prerequisite: soft PGDUR-02 · soft PGDUR-03 / AUTH-07 store surface

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:26:10Z  
**Wave:** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-13 · `task-scr-capybara-t02-failclosed-proof-store-label`  
**Scaffolded:** 2026-11-27T20:22:39Z  
---

## Task: implement — FailClosed proof store / label

### Цель
FailClosed durable path must **not** mount unlabeled Memory `verifiedProofStore` as durable SoT — FailClosed proof store **or** explicit non-durable label in presence. Production resolve without inject never claims Memory as primary SoT.

### Code Facts
- FailClosed membership/invite branches still default unlabeled `new VerifiedAddressProofStore()` 
- Inject Memory allowed (AC-P08) · `storeKind` Present Soft≠Live (PGDUR-06)

### AC/DoD
- [x] AC-E13-02: production resolve without inject never claims Memory as primary SoT
- [x] AC-E13-03: FailClosed durable path does not mount unlabeled Memory proof SoT
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/authHttp.js` `resolveMembershipInviteStores` (+ optional FailClosed proof double)

### Out of scope
- Delete RAM classes · invent Live Pass

### Проверка
FailClosed path labeled / FailClosed proof · Soft≠Live · AC-E13-02/03
