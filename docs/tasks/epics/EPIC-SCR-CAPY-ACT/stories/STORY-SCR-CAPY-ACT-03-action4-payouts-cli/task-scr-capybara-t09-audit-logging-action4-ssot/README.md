## Task workspace — `task-scr-capybara-t09-audit-logging-action4-ssot`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: ACT-03 P3 Done; audit GAP-CAPYACT03-M1 + L1
- Wave: `run_mode=capyact03_audit_followup` (pkg-000010 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `capyact03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-ACT-03-2026-09-28.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-03-2026-09-28.md) · GAP-CAPYACT03-M1, GAP-CAPYACT03-L1  
**Scaffolded:** 2026-09-28T14:19:50Z  
**Closed:** 2026-09-28T14:21:35Z  
---

## Task: docs — LOGGING SSOT for action 4 (M1 + L1)

### Цель
Закрыть M1+L1 в `LOGGING.md` без смены product code: исключение для `payout.amount` (human); примеры полей `activity_validated`/`payout`; §2.1–2.2 — `appendTypedLedgerEntries` + action 4 / `activityJournal`.

### Факты
1. §1.3 claims all money raw; action 4 writes human `payout.amount` (e.g. `"85"`).
2. §1.4 lists types; §1.5 lacks examples; §2.2 no action 4 row.
3. Audit: `scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-03-2026-09-28.md` §4.

### AC/DoD
- [x] (P0) M1: §1.3 or §1.5 documents `payout.amount` as human CAPY / digit-scale (not raw token units).
- [x] (P0) L1: `### activity_validated` + `### payout` field examples in §1.5.
- [x] (P0) L1: §2.1 mentions `appendTypedLedgerEntries` / `activityJournal.js`; §2.2 has action 4 row.
- [x] (P0) No product JS changes; pkg-000010 unchanged.

### Где менять
- `capybara/docs/LOGGING.md` **only**

### Out of scope
- Store raw payout amounts in code; I1 `"7.2"` unit (WAIVED)

### Проверка
```bash
rg -n 'activity_validated|payout\.amount|appendTypedLedgerEntries|ActivityPayout' capybara/docs/LOGGING.md
```
