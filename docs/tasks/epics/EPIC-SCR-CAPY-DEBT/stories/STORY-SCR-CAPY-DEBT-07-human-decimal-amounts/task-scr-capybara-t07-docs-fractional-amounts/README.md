## Task workspace — `task-scr-capybara-t07-docs-fractional-amounts`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t03 and t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t07  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Document fractional debt amounts

### Цель
USER-MANUAL действие 6 и `.env.example` показывают `5.555` и больше не говорят, что сумма только целое число.

### Code Facts
- `.env.example` currently says amounts are integer numeric strings.
- Do not change the blockscan sentence: `blockscan forces a full RPC scan even when a key is set.`
- Do not adopt an unrelated uncommitted rewrite of USER-MANUAL.

### AC/DoD
- [x] USER-MANUAL §6 + `.env.example` document fractional amounts

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`
- `capybara/.env.example`

### Out of scope
- Product code. Payment journal docs.

### Проверка
Both files name `5.555` and do not say debt amounts are integers only.
