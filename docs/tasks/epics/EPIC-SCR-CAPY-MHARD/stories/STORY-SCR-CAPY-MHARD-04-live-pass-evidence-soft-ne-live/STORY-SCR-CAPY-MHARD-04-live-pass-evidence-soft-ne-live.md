# STORY-SCR-CAPY-MHARD-04 — Live MCP hardening Pass evidence Soft≠Live

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · current MCP Live residual owner Soft≠Live · tip pkg-000121 Soft≠Live · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #7 Soft≠Live
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) FR-H06 · AC-H07…H09 · H6/H8
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../../../../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) (Q7–Q9 · U3)
- **Depends:** soft MHARD-01…03 · soft JCUT-05 / REQ-14 Accept
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md`
- **Package:** `pkg-000121-20261129-capy-mhard-04-live-pass-evidence-soft-ne-live`
- **Scaffolded:** `2026-11-29T12:33:40Z`
- **Closed (P3):** `2026-11-29T13:34:42Z`
- **Lock:** !=Live residual honesty · no invent AC-H07/H08 done from soft-only

## Scope
- Operator Live evidence: `family.check` + `debt.summary` with `result` + one mutating Phase A->B pass.
- Evidence target (U3): `docs/manuals/evidence/live-mcp-hardening-pass-result.md` — write only after real pass.
- AC-H07: consume REQ-14/JCUT journal SoT (Postgres primary), no inject re-implementation.
- Bearer wipe residual honesty (H8) explicitly documented.

## Out of scope
- REQ-14 import/inject bodies · durable bearer invent · skill pack rewrite · claiming Phase 4 done from soft only.

## Acceptance Criteria
- [x] AC-H07 dependency path consumed (JCUT/REQ-14 SoT), live proof remains residual
- [ ] AC-H08 live evidence pass matrix + bearer honesty (Residual)
- [x] AC-H09 !=Live honesty explicit in evidence and story
- [x] prep links present without inventing live pass file

## Technical subtasks

| ID | Path |
|----|------|
| t01 | [task-scr-capybara-t01-soft-prep-checklist-blockers/](task-scr-capybara-t01-soft-prep-checklist-blockers/) |
| t02 | [task-scr-capybara-t02-live-pass-matrix-execute/](task-scr-capybara-t02-live-pass-matrix-execute/) |
| t03 | [task-scr-capybara-t03-journal-sot-consume-jcut/](task-scr-capybara-t03-journal-sot-consume-jcut/) |
| t04 | [task-scr-capybara-t04-bearer-residual-honesty/](task-scr-capybara-t04-bearer-residual-honesty/) |
| t05 | [task-scr-capybara-t05-evidence-u3-write-after-pass/](task-scr-capybara-t05-evidence-u3-write-after-pass/) |

## Validation Gate
- Live pass evidence file remains absent until real live run.
- `npm test` PASS (**683**) is soft signal only; does not close AC-H08.
