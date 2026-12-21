## Task workspace — `task-scr-capybara-t06-backlog-pipeline-ssot-sync`

- Story: [`../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:10:09Z`  
**Wave:** `pkg-000219-20261221-capy-soa-22-p5-gap` (satellite · **active tip** `pkg-000218`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit F-DOC-01 · F-DOC-02 · F-DOC-03 · [`p5-soa22-gap-decision-20261221.md`](../../../../../../run-reports/p5-soa22-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:08:19Z`  
---

## Task: docs — backlog + pipeline SSOT sync

### Purpose
Close doc desync from P4 VAL: backlog Meta **Draft · wire Absent** vs P3 PASS; backlog **Verified current state** L31–42 pre-P3; backlog Validation Gate L79–83; pipeline story **Verified** L33–42 duplicate stale. **≠** lifecycle DONE · **≠** Live Pass / REQ-21 Accept · MHARD-12/13 **BLOCKED** unchanged.

### Code Facts
- Product Present: [`debtLedgerCommand.js`](../../../../../../../../packages/core/src/soa/debtLedgerCommand.js) L54–58 · L83 · reconcile [`debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L956–958
- Backlog stale Meta: [`backlog-stories/.../STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../../../../../../backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md) L6 · L31–42 · L79–83
- Gate **PASS** (unit): [`story-acceptance-gate-STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`](../story-acceptance-gate-STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md)
- P4 audit: [`capybara-soa-22-fromenv-debt-sanction-fine-operation-keys-p4-audit.md`](../../../../../../analysis/capybara-soa-22-fromenv-debt-sanction-fine-operation-keys-p4-audit.md)

### AC/DoD
- [x] F-DOC-01: backlog Meta → Product Done (unit) Soft≠Live · wire Present (unit) · **≠** lifecycle DONE
- [x] F-DOC-02: backlog Verified + Validation Gate aligned with disk + gate PASS
- [x] F-DOC-03: pipeline story Verified block post-P3 code facts
- [x] `backlog-stories/INDEX.md` SOA-22 row consistent

### Where to change (execute — P6 only)
- `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- `capybara/docs/tasks/backlog-stories/INDEX.md` (optional)

### Verification
```bash
rg "wire Absent|pipeline not scaffolded|SANCTION_/FINE_ only" capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```