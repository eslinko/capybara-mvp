## Task workspace — `task-scr-capybara-t07-audit-l1-atomic-journal-commit`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: ACT-02 P3 Done (gate PASS); audit GAP-CAPYACT02-L1
- Wave: `run_mode=capyact02_audit_followup` (pkg-000009 unchanged)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-09-28T14:06:36Z)  
**Wave:** `capyact02_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-ACT-02-2026-09-28.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-02-2026-09-28.md) · GAP-CAPYACT02-L1  
**Scaffolded:** 2026-09-28T14:04:06Z  
---

## Task: implement — atomic journal commit pair

### Цель
Сделать commit пары `activity_validated` + `payout` атомарным: один `appendFile` с двумя JSON-линиями (или temp+rename), чтобы mid-write I/O fail не оставлял на диске только validation после успешного transfer.

### Почему это важно
Сейчас после `transferFn` ok цикл двух [`appendTypedLedgerEntry`](../../../../../../../packages/core/src/daily-payments/ndjsonLogWriter.js) ([`activityJournal.js`](../../../../../../../packages/core/src/daily-payments/activityJournal.js) ~L265–272). Второй append fail → orphan `activity_validated` при уже успешном on-chain transfer (риск ACT-03).

### Факты из кода / диска
1. Dual loop commit: `activityJournal.js` `stageAndCommitActivityJournal` post-transfer write loop.
2. Transfer-fail rollback (до записи) уже покрыт unit; mid-commit write failure — **нет** unit (audit L1).
3. Audit: `scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-02-2026-09-28.md` §4 GAP-CAPYACT02-L1.

### Gap / Проблема
GAP-CAPYACT02-L1 — non-atomic dual append after transfer success.

### AC/DoD
- [x] (P0) Commit pair (`activity_validated` + `payout`) written as one durable append (or temp+rename) — no orphan validation if second line would fail.
- [x] (P0) Negative unit: simulated fail of second write (or equivalent mid-commit) → 0 new committed lines **or** both lines present (no half-pair). Prefer: inject fail so neither line lands.
- [x] (P0) Existing AC units still green (pair same `submission_id`; amount=0; transfer rollback; day filter).
- [x] (P0) `cd capybara && npm test` PASS; pkg-000009 / pointer unchanged.

### Где менять код
- `capybara/packages/core/src/daily-payments/activityJournal.js`
- optionally `ndjsonLogWriter.js` (batch append helper)
- `capybara/tests/unit/journal-activity.test.js`

### Out of scope
- Package `index.js` re-export (I1 WAIVED); `payout: null` extra unit (I2 WAIVED); Action 4 CLI; change active pkg

### Проверка
```bash
cd capybara && npx mocha tests/unit/journal-activity.test.js
cd capybara && npm test
```
