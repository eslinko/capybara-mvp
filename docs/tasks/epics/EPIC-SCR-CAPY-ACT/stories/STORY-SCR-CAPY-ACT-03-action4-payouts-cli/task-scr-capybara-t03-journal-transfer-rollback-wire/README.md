## Task workspace — `task-scr-capybara-t03-journal-transfer-rollback-wire`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope commit order · AC mock journal + rollback  
---

## Task: implement — journal + transfer + rollback wire

### Цель
Порядок: staging validation → transfer parent→child если amount>0 → commit via `stageAndCommitActivityJournal`; transfer fail → rollback (0 journal lines). Reuse ACT-02 API; mock transfer helper ok.

### Факты из кода
1. [`activityJournal.js`](../../../../../../../packages/core/src/daily-payments/activityJournal.js) — `stageAndCommitActivityJournal` (+ atomic append).
2. Transfer patterns: `SweepToParentAction` / charge transfer helpers (parent→child direction for payout).
3. Concept L12–L13.

### AC/DoD
- [x] (P0) Mock path writes `activity_validated` (+ `payout` if amount>0) with shared `submission_id`.
- [x] (P0) Transfer fail → rollback (unit/mock ready).
- [x] (P0) amount=0 → validation only.

### Где менять код
- `ActivityPayoutAction.js`; transfer helper reuse/adapt under `packages/core`

### Out of scope
- TTY/docs; CAPY-10

### Проверка
```bash
cd capybara && npm test -- --grep 'ActivityPayout|rollback|activity_validated'
```
