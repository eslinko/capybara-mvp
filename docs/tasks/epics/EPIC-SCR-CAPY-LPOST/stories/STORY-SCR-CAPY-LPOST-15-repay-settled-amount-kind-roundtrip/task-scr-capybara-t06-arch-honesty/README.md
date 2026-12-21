## Task workspace — `task-scr-capybara-t06-arch-honesty`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P2
**Сложность:** S
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T **t06**
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: docs — arch honesty (17/05 Soft≠Live)

### Purpose
Nested tech 17/05 + extend rows 00/01/04 honest; local backfill ≠ code fix.

### Code Facts
- [`05-repay-settled-amount-kind-roundtrip.md`](../../../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) sibling Present · **Present**
- write/read seam named in 17/01 · **Present**

### AC/DoD
- [x] Arch sibling/extend pointers accurate post-execute
- [x] **≠** claim REQ-17 Accept / Live Pass
- [x] Soft≠Live honesty only

### Where to change (P2)
- `capybara/docs/architecture/17-ledger-postings-and-documents/` (overview/seams/verify rows if needed)

### Verification (P2)
```bash
test -f capybara/docs/architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md
```