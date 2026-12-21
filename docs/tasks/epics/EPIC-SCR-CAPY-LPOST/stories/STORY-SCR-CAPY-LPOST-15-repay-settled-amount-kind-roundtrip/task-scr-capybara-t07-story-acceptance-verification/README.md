## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md)

---
**Приоритет:** H
**Сложность:** S
**Статус:** 🟢 P3 CLOSED `2026-12-21T10:48:58Z`
**Wave:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
**Skill declared:** javascript-pro
**Scaffolded:** 2026-12-21T10:45:08Z
---

## Task: gate — story acceptance verification

### Purpose
Aggregate AC-L15-01…05 after execute; gate **OPEN** → PASS only at P4 VAL with live pytest + `--verify --check-dates`.

### Code Facts
- Gate: [`../story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) **PASS** (unit)

### AC/DoD
- [x] Gate **PASS** on disk (unit Verified `2026-12-21T10:48:58Z` · **≠** live contour claim)
- [x] **≠** claim LPOST Pass / REQ-17 Accept / Live Pass
- [x] tip no flip LPOST-02/04/08/14 verified

### Verification
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test -- --grep LPOST-15
```