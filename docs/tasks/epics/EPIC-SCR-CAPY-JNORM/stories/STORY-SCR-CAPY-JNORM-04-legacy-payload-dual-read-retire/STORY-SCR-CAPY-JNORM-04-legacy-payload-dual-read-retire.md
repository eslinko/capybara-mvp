# STORY-SCR-CAPY-JNORM-04 — Legacy payload dual-read retire gate

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire`
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`
- **Status:** 🟢 Done Soft≠Live
- **Done Soft≠Live:** `2026-12-05T09:48:26Z`
- **pkg:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire`
- **Scaffolded:** `2026-12-05T09:39:06Z`
- **Skill:** javascript-pro
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-16 Done · ≠ invent DROP Live · DROP timing Unknown until OP · residual → JNORM-05

## Scope
- Document/implement end condition: dual-read OK during transition; readers prefer normalized columns.
- Forbid dual-write blob+columns forever.
- Gate residual or drop full-blob-as-only-SoT after verify (exact DROP timing may stay residual honesty / Unknown until OP).

## Out of scope
- Remigrate rewrite · invent new tables · Live Pass claim · invent DROP SQL body until OP lock

## Verified current state (code-fact pointer)
- Backlog Verified SSOT: [`../../../../backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](../../../../backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) — dual-read overlay does not map `amount_raw`; Done ≠ columns-primary money → soft **JNORM-11**.

## Acceptance Criteria
- [x] AC-N08: dual-read end condition documented + enforced (no dual-write forever) Soft≠Live
- [x] Soft≠Live ≠ invent REQ-16 Done from Soft unit alone Soft≠Live

## Technical subtasks

| ID | Path | Status |
|---------|-----------|-------------|
| t01 | task-scr-capybara-t01-dual-read-prefer-columns | 🟢 Done Soft≠Live |
| t02 | task-scr-capybara-t02-assert-no-dual-write-forever | 🟢 Done Soft≠Live |
| t03 | task-scr-capybara-t03-retire-gate-end-condition-doc | 🟢 Done Soft≠Live |
| t04 | task-scr-capybara-t04-soft-honesty-blob-not-only-sot | 🟢 Done Soft≠Live |

## Acceptance Gate
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) **PASS Soft≠Live** · ≠ invent Live Pass / REQ-16 Done · DROP timing Unknown Soft≠Live
