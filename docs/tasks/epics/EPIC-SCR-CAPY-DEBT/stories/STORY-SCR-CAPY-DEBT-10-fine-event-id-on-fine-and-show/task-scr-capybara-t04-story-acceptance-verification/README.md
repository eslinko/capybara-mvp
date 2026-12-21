## Task workspace — `task-scr-capybara-t04-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)
- Gate: [`../story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 P3 Done Soft≠Live  
**Wave:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:16:28Z`  
---

## Task: verify — story acceptance gate (all Target / AC)

### Purpose
Close story gate after t01–t03 unit Soft≠Live · trace Scope + Target / AC verbatim.

### AC/DoD
- [x] Gate AC rows PASS with evidence paths
- [x] Scope bullets satisfied without SQL harvest · without dummy UUID
- [x] **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-01 Accept

### Verification
```bash
cd capybara && npm test -- --grep "DEBT-10"
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```