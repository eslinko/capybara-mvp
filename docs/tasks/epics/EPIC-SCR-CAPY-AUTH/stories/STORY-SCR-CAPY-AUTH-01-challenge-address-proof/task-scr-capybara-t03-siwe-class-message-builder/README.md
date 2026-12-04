## Task workspace — `task-scr-capybara-t03-siwe-class-message-builder`

- Story: [`../STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md`](../STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md)
- Prerequisite: soft ROLE membership Present · SIWE Absent

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000054-20261120-capy-auth-01-challenge-address-proof`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-01 · `task-scr-capybara-t03-siwe-class-message-builder`  
**Scaffolded:** 2026-11-20T08:41:55Z  
---

## Task: implement — SIWE-class message builder

### Цель
- Implemented: AUTH-01 P3 2026-11-20T08:45:34Z · npm test 349 passing · `packages/core/src/auth/` + `tests/unit/auth-challenge-address-proof.test.js`

Stable message string for personal_sign; JSDoc invariant login proof ≠ money-sign.

### Code Facts
- REQ §2 Level 1.
- Target zone lock: `packages/core/src/auth/` · tests `tests/unit/auth-challenge-address-proof.test.js`

### AC/DoD
- [x] Deterministic message builder for issued challenge
- [x] JSDoc/doc invariant login≠money-sign Present

### Где менять
- `packages/core/src/auth/`

### Out of scope
- Supabase Auth / bearer (AUTH-02); DualAuthGate (AUTH-03); bootstrap (AUTH-04); MetaMask UI; invent HTTP public API; invent Railway/Supabase DDL; custody.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/auth-challenge-address-proof.test.js` (t06) and/or focused asserts for this task.
