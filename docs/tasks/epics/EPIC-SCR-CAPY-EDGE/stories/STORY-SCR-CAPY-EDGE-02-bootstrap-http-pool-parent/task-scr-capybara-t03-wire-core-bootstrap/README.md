## Task workspace — `task-scr-capybara-t03-wire-core-bootstrap`

- Story: [`../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`](../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md)
- Prerequisite: t01 + t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-02 · `task-scr-capybara-t03-wire-core-bootstrap`  
**Scaffolded:** 2026-11-22T11:30:22Z  
---

## Task: implement — Wire core bootstrapPoolAndFounder

### Цель
Wire core `bootstrapPoolAndFounder` — **no reimplement**. When `familyId` omitted, host generates one (U4). Second bootstrap on live family rejected (core behavior). In-memory MembershipStore residual OK.

### Code Facts
- Core Present: `packages/core/src/auth/bootstrapPoolAndFounder.js` (generates `familyId` when omitted; rejects second bootstrap).
- MembershipStore Present in-memory: `packages/core/src/membership/MembershipStore.js`.

### AC/DoD
- [ ] Wire core bootstrap (no reimplement); generate familyId when omitted
- [ ] Second bootstrap on live family rejected (core behavior)

### Где менять
- `capybara/host/authHttp.js` compose to core
- MembershipStore injection / in-memory default

### Out of scope
- Membership persist Phase 3 · EDGE-04 manual · invent AC.

### Проверка
`cd capybara && npm test`
