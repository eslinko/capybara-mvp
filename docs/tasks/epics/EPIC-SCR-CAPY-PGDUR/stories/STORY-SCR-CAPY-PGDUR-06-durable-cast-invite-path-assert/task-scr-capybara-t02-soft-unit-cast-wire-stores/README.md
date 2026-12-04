## Task workspace — `task-scr-capybara-t02-soft-unit-cast-wire-stores`

- Story: [`../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md)
- Prerequisite: soft PGDUR-02 · soft PGDUR-03 · soft INV-04/05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:19:13Z  
**Wave:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-06 · `task-scr-capybara-t02-soft-unit-cast-wire-stores`  
**Scaffolded:** 2026-11-27T20:15:44Z  
---

## Task: implement — Soft unit cast-wire stores

### Цель
Soft unit: `createClient` Present → compose kind=`postgres` (Postgres membership/invite); inviteHttp + verify-bind use same `runtime.*Store`; Absent → FailClosed (no ok empty RAM success).

### Code Facts
- Writes: bootstrap → membership · `inviteHttp` → invite · verify → `bindInviteeAndAccept` + `addVerifiedProof`
- FailClosed / Postgres adapters Present Soft≠Live (PGDUR-02/03)

### AC/DoD
- [x] AC-P06-01: Soft unit compose kind=`postgres` when `createClient` Present
- [x] AC-P06-02: Soft unit inviteHttp + verify-bind use same runtime invite/membership stores
- [x] AC-P06-03: `createClient` Absent → FailClosed; bootstrap/invite fail closed
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-12 Done

### Где менять
- `capybara/tests/unit/` · exercise `server` / `authHttp` / `inviteHttp` Soft≠Live

### Out of scope
- Invent Live Pass · journal writer · claim REQ-12 Done

### Проверка
AC-P06-01…03 Soft PASS · Soft≠Live
