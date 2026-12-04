## Task workspace — `task-scr-capybara-t06-unit-host-status-copy-harness`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: soft t01–t05 surfaces Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t06-unit-host-status-copy-harness`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — Unit/host status/copy harness

### Цель
Unit/host harness for status/copy contracts where automatable. **REQ-11 AC-P10** · no invent live MetaMask Pass.

### Code Facts
- Prior WPROOF unit harness Present under `tests/unit/`
- Unit green Present ≠ invent live MetaMask Pass (AC-P10)

### AC/DoD
- [x] Validation Gate honesty / AC-P10: unit/host covers new UI contracts where automatable; live MetaMask Pass not invented from unit alone

### Где менять
- `capybara/tests/unit/*` sign/WPROOF harness for status/copy contracts

### Out of scope
- Invent live MetaMask Pass · invent `/auth/verify` body change

### Проверка
Unit green for automatable contracts · honesty lock: unit ≠ live Pass.
