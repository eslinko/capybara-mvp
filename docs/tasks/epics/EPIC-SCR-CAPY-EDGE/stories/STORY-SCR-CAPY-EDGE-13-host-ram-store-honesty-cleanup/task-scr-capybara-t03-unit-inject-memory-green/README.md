## Task workspace — `task-scr-capybara-t03-unit-inject-memory-green`

- Story: [`../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:26:10Z  
**Wave:** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-13 · `task-scr-capybara-t03-unit-inject-memory-green`  
**Scaffolded:** 2026-11-27T20:22:39Z  
---

## Task: implement — Unit inject Memory green

### Цель
Soft unit: inject Memory Membership/Invite/VerifiedProof still green (AC-P08). Document partial-inject XOR as test-only.

### Code Facts
- Inject doubles Present Soft≠Live · suite must stay green after t02

### AC/DoD
- [x] AC-E13-04: unit inject Memory still green (AC-P08 class)
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/tests/unit/` Soft≠Live (edge13 harness and/or extend existing)

### Out of scope
- Delete RAM classes · claim Live Pass

### Проверка
AC-E13-04 Soft PASS · Soft≠Live
