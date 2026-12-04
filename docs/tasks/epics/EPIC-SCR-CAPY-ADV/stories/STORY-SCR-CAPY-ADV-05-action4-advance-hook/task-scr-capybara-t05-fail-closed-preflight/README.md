## Task workspace — `task-scr-capybara-t05-fail-closed-preflight`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t05  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Fail closed on preflight

### Цель
Провал preflight останавливает action 4 до payout и до settle.

### Code Facts
- Журнал активности пишется в `stageAndCommitActivityJournal` (`ActivityPayoutAction.js` L293–321) уже после confirm.
- Preflight должен сработать до confirm и до этой записи (`02-cli-surface-and-action4-hook.md` L38).

### AC/DoD
- [x] AC-03, AC-04, AC-05

### Где менять
- `capybara/packages/core/src/actions/ActivityPayoutAction.js`

### Out of scope
- Тихий пропуск settle после успешного payout. Ручной settle при нехватке баланса.

### Проверка
```bash
cd capybara && npm test
```
При `balance_now + payout < remainder` нет payout, нет activity journal и нет settle-события.
