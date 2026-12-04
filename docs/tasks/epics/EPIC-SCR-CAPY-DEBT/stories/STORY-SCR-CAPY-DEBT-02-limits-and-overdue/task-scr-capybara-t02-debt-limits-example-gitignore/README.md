## Task workspace — `task-scr-capybara-t02-debt-limits-example-gitignore`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t02  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Example + gitignore

### Цель
Git example; local working file ignored. No family secrets.

### Code Facts
- Story t02 locks `capybara/config/debt-limits.example.json` and `capybara/config/debt-limits.json`.
- `.gitignore` has no `debt-limits` line. Both files are absent.
- Do not invent a CAPY amount for `max_outstanding`.

### AC/DoD
- [x] Example template committed; no family secrets
- [x] Working `capybara/config/debt-limits.json` is gitignored
- [x] The working file is not committed

### Где менять
- `capybara/config/debt-limits.example.json`
- `capybara/.gitignore`

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
Example is the only limits JSON added. Working path is ignored.
