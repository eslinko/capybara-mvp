## Task workspace — `task-scr-capybara-t08-backlog-pipeline-gate-ssot-sync`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** P1
**Сложность:** S
**Статус:** 🟢 Done · P6 `2026-12-21T10:56:30Z`
**Wave:** `pkg-000214-20261221-capy-lpost-15-p5-gap` · `activation: none` · tip **pkg-000213** immutable
**Gap:** F-DOC-01 · F-DOC-02 · F-DOC-03 · F-INFO-02 **TASKED** (doc)
**Skill declared:** javascript-pro
**Decision Ref:** [`capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md`](../../../../../../analysis/capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md) · [`p5-lpost15-gap-decision-20261221.md`](../../../../../../run-reports/p5-lpost15-gap-decision-20261221.md)
**Scaffolded:** `2026-12-21T10:53:27Z`
---

## Task: docs — backlog + INDEX + gate SSOT sync post-P4

### Purpose
Close P4 audit **F-DOC-01** / **F-DOC-02** / **F-DOC-03** / **F-INFO-02** Soft≠Live: sync persistent SSOT with P3 product + P4 VAL PASS (unit `LPOST-15` **6** passing); gate evidence precision on AC-L15-03 **`listDebtPayloads`** caveat (after t09). **≠** Live Pass / REQ-17 Accept / lifecycle DONE.

### Code Facts
- **Stale:** [`backlog-stories/.../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../../../../../../backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) L18, L38–39, L72–73, L81–86 — pre-P3 mapper/plan · Validation Gate `[ ]` · «Product code Absent»
- **Stale:** [`capybara-ledger-postings-and-documents/INDEX.md`](../../../../../../backlog-stories/capybara-ledger-postings-and-documents/INDEX.md) L27 footer «LPOST-15 Todo · pkg Absent»
- **Present:** `section4JournalRead.js` L18 `repay: 'repay-settled'` · `ledgerJsonMigratePlan.js` L739–742 · audit `2026-12-21T10:55:00Z`
- **Gate:** [`story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) **PASS** (unit) · F-INFO-02 AC-L15-03 row imprecise

### AC/DoD
- [x] **F-DOC-01:** backlog Problem/Verified/Nested T reflect post-P3 code (L18 · L739–742)
- [x] **F-DOC-02:** Validation Gate `[x]` post-P3/P4 · remove «Product code Absent in materialize» stale
- [x] **F-DOC-03:** package INDEX footer + row consistency with P3 Done / **pkg-000213**
- [x] **F-INFO-02:** gate AC-L15-03 evidence cites mapper-only vs `listDebtPayloads` after t09
- [x] **F-INFO-01:** WAIVED honesty line (unit ≠ live postgres) in gate Verified
- [ ] Soft≠Live · **no** MHARD-15 · orphan L851–873 **не** ослаблять · **≠** rewrite immutable pkg-000213 body

### Where to change (P6)
- `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md`
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`

### Verification (P6 execute)
```bash
rg "amountPart.*только" capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```