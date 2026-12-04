## Task workspace — `task-scr-capybara-t09-debtpath-href`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: t04 and t05 Done
- Gap: GAP-CAPYDEBT06-L2

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capydebt06_audit_followup`  
**Skill declared:** code-documenter  
**Decision Ref:** audit DEBT-06 · L2  
**Scaffolded:** 2026-10-27T07:26:55Z  
**Closed:** 2026-10-27T07:29:09Z  
---

## Task: Fix the debtPath.js links

### Цель
Заменить оба href на `debtPath.js`, чтобы клик открывал файл в дереве capybara.

### Code Facts
- `LOGGING.md` and `ARCHITECTURE.md` use `../../packages/core/src/debt/debtPath.js`.
- From `capybara/docs/` that path leaves the capybara tree.
- The file is `capybara/packages/core/src/debt/debtPath.js`. The working href is `../packages/core/src/debt/debtPath.js`.
- The link to `architecture/01-child-debt-accounting/00-overview.md` already resolves. Leave it.

### AC/DoD
- [ ] Both `debtPath.js` hrefs are `../packages/core/src/debt/debtPath.js`

### Где менять
- `capybara/docs/LOGGING.md`
- `capybara/docs/ARCHITECTURE.md`

### Out of scope
- Product code. The architecture-package link. The blockscan sentence.

### Проверка
Both hrefs resolve to `capybara/packages/core/src/debt/debtPath.js`.
