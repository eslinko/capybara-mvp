## Task workspace — `task-scr-capybara-t03-debt-limits-fail-closed`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t03  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Fail-closed max_outstanding

### Цель
Нет явной суммы или explicit disable → ошибка. Zero = forbid, не unlimited.

### Code Facts
- Arch `03-limits-config-and-ownership.md`: silence is not unlimited. Zero limit forbids. Disable must be explicit.
- Do not invent a numeric default for `max_outstanding`.
- Stay CommonJS.

### AC/DoD
- [x] AC-19: invalid limit config → clear error
- [x] Missing amount and missing explicit disable is an error
- [x] Zero forbids new debt; it is not unlimited

### Где менять
- `capybara/packages/core/src/debt/**` loader validation

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
A fixture with no explicit `max_outstanding` rejects. REQ table AC-19 (amount/percent) is not this bullet.
