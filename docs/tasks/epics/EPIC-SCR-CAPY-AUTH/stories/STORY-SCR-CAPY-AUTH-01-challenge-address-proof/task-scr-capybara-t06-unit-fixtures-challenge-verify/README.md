## Task workspace — `task-scr-capybara-t06-unit-fixtures-challenge-verify`

- Story: [`../STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md`](../STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md)
- Prerequisite: soft ROLE membership Present · SIWE Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000054-20261120-capy-auth-01-challenge-address-proof`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-01 · `task-scr-capybara-t06-unit-fixtures-challenge-verify`  
**Scaffolded:** 2026-11-20T08:41:55Z  
---

## Task: implement — Unit fixtures challenge/verify

### Цель
- Implemented: AUTH-01 P3 2026-11-20T08:45:34Z · npm test 349 passing · `packages/core/src/auth/` + `tests/unit/auth-challenge-address-proof.test.js`

Unit file tests/unit/auth-challenge-address-proof.test.js — valid; bad signer; expired; replay.

### Code Facts
- mocha/chai under tests/unit/.
- Target zone lock: `packages/core/src/auth/` · tests `tests/unit/auth-challenge-address-proof.test.js`

### AC/DoD
- [x] Valid proof case
- [x] Invalid signer / expired / replay cases
- [x] npm test green for new suite

### Где менять
- `tests/unit/auth-challenge-address-proof.test.js`

### Out of scope
- Supabase Auth / bearer (AUTH-02); DualAuthGate (AUTH-03); bootstrap (AUTH-04); MetaMask UI; invent HTTP public API; invent Railway/Supabase DDL; custody.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/auth-challenge-address-proof.test.js` (t06) and/or focused asserts for this task.
