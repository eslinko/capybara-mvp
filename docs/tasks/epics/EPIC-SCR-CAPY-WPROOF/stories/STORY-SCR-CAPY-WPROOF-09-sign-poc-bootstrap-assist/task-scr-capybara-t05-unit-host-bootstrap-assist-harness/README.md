## Task workspace — `task-scr-capybara-t05-unit-host-bootstrap-assist-harness`

- Story: [`../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md)
- Prerequisite: soft t01–t04 surfaces Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:47:41Z  
**Wave:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-09 · `task-scr-capybara-t05-unit-host-bootstrap-assist-harness`  
**Scaffolded:** 2026-11-26T10:44:52Z  
---

## Task: implement — Unit/host bootstrap assist harness

### Цель
Unit/host harness for body shape + mocked bootstrap response. **REQ-11 AC-P10** · no invent live Pass.

### Code Facts
- Prior WPROOF unit harness Present (`tests/unit/host-sign-poc-debug-statuses.test.js` pattern)
- Unit green ≠ invent live MetaMask / live bootstrap Pass

### AC/DoD
- [x] Validation Gate honesty / AC-P10: body shape + mocked bootstrap covered; live Pass not invented from unit alone

### Где менять
- `capybara/tests/unit/*` bootstrap-assist harness

### Out of scope
- Invent live Pass · invent INV-07

### Проверка
Unit green for automatable contracts · honesty lock stated.
