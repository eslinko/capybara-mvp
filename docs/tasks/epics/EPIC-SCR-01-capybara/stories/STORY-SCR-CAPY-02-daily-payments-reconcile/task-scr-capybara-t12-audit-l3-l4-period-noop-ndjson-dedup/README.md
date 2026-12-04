## Task workspace — `task-scr-capybara-t12-audit-l3-l4-period-noop-ndjson-dedup`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t11 (recommended order); CAPY-02 P3 baseline
- Gap: **GAP-CAPY02-L3**, **GAP-CAPY02-L4** (audit L3, L4)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-07-01T07:45:38Z)  
**Wave:** `run_mode=capy02_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-02-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-02-2026-07-01.md) L3, L4  
---

## Task: fix — same-day re-run graceful no-op + NDJSON day dedup

### Цель
**L3:** Когда `fromDate > toDate` (same-day re-run после zero-owed log) → graceful no-op («нечего доплачивать»), не throw. **L4:** При append NDJSON day rows — dedup by `date` (skip dates already in log); policy + test.

### Почему это важно
Zero-owed run пишет лог [`DailyPaymentsAction.js:139`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L139) → `lastLogDate=today` → повторный run same day → `resolvePeriod` throws [`periodResolver.js:29-31`](../../../../../../../lib/capybara/daily-payments/periodResolver.js#L29). Overlapping periods duplicate day rows [`ndjsonLogWriter.js:29-52`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L29).

### Факты из кода
1. Period throw: [`periodResolver.js:29-31`](../../../../../../../lib/capybara/daily-payments/periodResolver.js#L29) `fromDate > toDate` → Error.
2. Zero-owed always appends log: [`DailyPaymentsAction.js:137-154`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L137).
3. Append-only day rows: [`ndjsonLogWriter.js:29-38`](../../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L29) no dedup.
4. `readLastLogDate` uses max date — tolerates dupes [`ndjsonLogReader.js:44`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L44).

### Gap / Проблема
Same-day re-run hard error; NDJSON accumulates duplicate day lines on overlap.

### AC/DoD
- [x] (P1) Inverted/empty period → early return с сообщением «всё выплачено» / «нечего доплачивать», exit code 0, no throw.
- [x] (P1) `appendDailyPaymentsLog`: skip day rows for dates already present in file (read existing dates first).
- [x] (P1) Unit tests: same-day re-run after zero-owed log; overlapping append does not duplicate `date` keys.
- [x] (P2) `readLastLogDate` still works with deduped files.

### Где менять код
- `scripts/lib/capybara/daily-payments/periodResolver.js` and/or `DailyPaymentsAction.js`
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js`
- `scripts/lib/capybara/daily-payments/ndjsonLogReader.js` (helper read existing dates)
- `scripts/tests/unit/capybara/daily-payments.test.js`

### Out of scope
- Reconcile block bounds (t11)
- Parent balance pre-flight (t10)
- Story gate reopen

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
