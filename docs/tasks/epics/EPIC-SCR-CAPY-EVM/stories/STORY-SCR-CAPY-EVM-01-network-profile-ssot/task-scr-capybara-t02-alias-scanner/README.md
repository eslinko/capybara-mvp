## Task workspace — `task-scr-capybara-t02-alias-scanner`

- Story: [`../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md`](../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-01 · t02  
**Scaffolded:** 2026-10-14T11:57:27Z  
**Closed:** 2026-10-14T12:12:25Z  
---

## Task: Alias `SCANNER`

### Цель
Если `NETWORK_SCANNER` пуст — взять `SCANNER`; оба пусты → null.

### Interview lock
Q1 = A. Prefer read-alias. `SCANNER` не второй независимый SSOT. API сканера в это поле не класть.

### Code Facts
- `packages/**` does not read `SCANNER` or `NETWORK_SCANNER` (interview 2026-10-14).
- Scope line: если задан устаревший `SCANNER` и нет `NETWORK_SCANNER` — принять `SCANNER`.

### AC/DoD
- [x] Если `NETWORK_SCANNER` пуст — взять `SCANNER`; оба пусты → null
- [x] `SCANNER` не остаётся вторым независимым SSOT (alias или убран из example)

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Fast indexer / `SCANNER_API_*` (EVM-02/03)
- HTML mint (Q6 = A)

### Проверка
Alias-only case in t05.
