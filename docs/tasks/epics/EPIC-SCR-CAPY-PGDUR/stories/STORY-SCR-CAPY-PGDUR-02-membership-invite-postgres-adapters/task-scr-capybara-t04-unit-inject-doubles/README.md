## Task workspace — `task-scr-capybara-t04-unit-inject-doubles`

- Story: [`../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`](../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md)
- Prerequisite: Soft≠Live · inject hooks Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:22:09Z  
**Wave:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-02 · `task-scr-capybara-t04-unit-inject-doubles`  
**Scaffolded:** 2026-11-27T18:00:07Z  
---

## Task: implement — Unit inject doubles

### Цель
Keep memory doubles injectable (`opts.membershipStore` / `opts.inviteStore`) for `npm test`. This story alone ≠ Phase 3 Done / REQ-12 Done (AC-P08 · Soft≠Live).

### Code Facts
- Inject hooks Present on `createAuthRuntime` opts
- Memory `MembershipStore` / `InviteStore` Present
- Harness: `tests/unit/pgdur02-membership-invite-postgres-adapters.test.js`

### AC/DoD
- [x] AC-P08 unit: memory doubles still injectable; this story alone ≠ Phase 3 Done

### Где менять
- `capybara/tests/unit/` harness (P3)

### Out of scope
- Invent Live Pass · claim REQ-12 Done · drop inject hooks

### Проверка
`npm test` **582** · Soft≠Live honesty · acceptance-verification
