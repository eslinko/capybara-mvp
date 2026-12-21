## Task workspace — `task-scr-capybara-t03-read-map-repay-to-repay-settled`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t03** · AC-L15-02
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: implement — read map `repay` → `repay-settled`

### Purpose
Mapper returns journal `type: repay-settled` for DDL kind `repay` (not fallback `repay`).

### Code Facts
- [`section4JournalRead.js`](../../../../../../../packages/core/src/journals/section4JournalRead.js) L5–18: no `repay` key · L17 `repay_settled` · L68 fallback · **Present**
- DDL kind `repay` · **Present**

### AC/DoD
- [x] **AC-L15-02:** `debtEventRowToJournalPayload({kind:'repay', amount_raw})` → `type:'repay-settled'` + `amounts.amount`
- [x] Soft≠Live · `debtProjection` fail-closed unchanged

### Where to change (P2)
- `packages/core/src/journals/section4JournalRead.js` (`DEBT_TYPE_BY_KIND` / mapper)

### Verification (P2)
```bash
cd capybara && npm test -- --grep LPOST-15
```