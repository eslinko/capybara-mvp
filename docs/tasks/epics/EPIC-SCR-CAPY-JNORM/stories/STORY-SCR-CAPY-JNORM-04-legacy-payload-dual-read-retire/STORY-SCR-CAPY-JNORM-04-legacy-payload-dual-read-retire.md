# STORY-SCR-CAPY-JNORM-04 — Legacy payload dual-read retire gate Soft

## Meta Soft
- **Key:** `STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire` Soft
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md` Soft
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md` Soft
- **Status:** 🔵 Todo Soft Soft≠Live Soft
- **pkg:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` Soft
- **Scaffolded:** `2026-12-05T09:39:06Z` Soft
- **Skill:** javascript-pro Soft
- **Lock:** Soft≠Live Soft · Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft ≠ invent DROP Soft Soft Live Soft Soft · Soft Soft DROP Soft Soft timing Soft Soft Unknown Soft Soft until Soft Soft OP Soft Soft · Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft

## Scope Soft
- Document/implement end condition: dual-read OK during transition; readers prefer normalized columns.
- Forbid dual-write blob+columns forever.
- Gate residual or drop full-blob-as-only-SoT after verify (exact DROP timing may stay residual honesty / Unknown until OP).

## Out of scope Soft
- Remigrate rewrite · invent new tables · Live Pass claim · invent DROP SQL body until OP lock

## Acceptance Criteria Soft
- [ ] AC-N08: dual-read end condition documented + enforced (no dual-write forever) Soft Soft≠Live Soft Soft
- [ ] Soft≠Live ≠ invent REQ-16 Done from Soft alone Soft Soft≠Live Soft Soft

## Technical subtasks Soft

| ID Soft | Path Soft | Status Soft |
|---------|-----------|-------------|
| t01 Soft | task-scr-capybara-t01-dual-read-prefer-columns Soft | 🔵 Todo Soft Soft≠Live Soft |
| t02 Soft | task-scr-capybara-t02-assert-no-dual-write-forever Soft | 🔵 Todo Soft Soft≠Live Soft |
| t03 Soft | task-scr-capybara-t03-retire-gate-end-condition-doc Soft | 🔵 Todo Soft Soft≠Live Soft |
| t04 Soft | task-scr-capybara-t04-soft-honesty-blob-not-only-sot Soft | 🔵 Todo Soft Soft≠Live Soft |

## Acceptance Gate Soft
- Soft Soft Gate Soft Soft: Soft Soft [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) Soft Soft **Pending Soft Soft Soft≠Live Soft Soft** Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft DROP Soft Soft timing Soft Soft Unknown Soft Soft Soft≠Live Soft Soft
