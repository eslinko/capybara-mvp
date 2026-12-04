# Wave 2026-11-20 capy-inv

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-11-20T11:27:29Z`
- Updated: `2026-11-20T11:52:17Z`
- working plan: `.cursor/plans/OP-capybara-inv-20261120.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- status: **queue exhausted**

## Story queue

| # | story path | status | current phase | blocked_reason |
|---|------------|--------|---------------|----------------|
| 1 | `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-01-create-invite.md` | DONE | P8 | push=no · 18e6c13+3163a07 · P4 OPEN=0 skip P5–P7 |
| 2 | `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-02-bind-invitee.md` | DONE | P8 | push=no · 4f0cec8+18bdb6f · P4 OPEN=0 skip P5–P7 |
| 3 | `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-03-gates-refusals.md` | DONE | P8 | push=no · b222038+8ab3041 · P4 OPEN=0 skip P5–P7 |

## Counts

- DONE: **3**
- BLOCKED: **0**
- remaining: **0**

## Per-story checklist

### 1 — STORY-SCR-CAPY-INV-01-create-invite

- P1.3: `pkg-000058`
- P3: `packages/core/src/invite/` · npm 381 · gate PASS `2026-11-20T11:36:57Z`
- P4: OPEN=0 · `audit-STORY-SCR-CAPY-INV-01-2026-11-20.md`
- P8: `18e6c13`+`3163a07` · push=no

### 2 — STORY-SCR-CAPY-INV-02-bind-invitee

- P1.3: `pkg-000059`
- P3: bindInvitee · npm 388 · gate PASS `2026-11-20T11:43:26Z`
- P4: OPEN=0 · `audit-STORY-SCR-CAPY-INV-02-2026-11-20.md`
- P8: `4f0cec8`+`18bdb6f` · push=no

### 3 — STORY-SCR-CAPY-INV-03-gates-refusals

- P1.3: `pkg-000060`
- P3: refusal matrix · npm 396 · gate PASS `2026-11-20T11:49:40Z`
- P4: OPEN=0 · `audit-STORY-SCR-CAPY-INV-03-2026-11-20.md`
- P8: `b222038`+`8ab3041` · push=no

## Handoff log

| UTC | story | phase | agent | artifact / note |
|-----|-------|-------|-------|-----------------|
| 2026-11-20T11:27:29Z | — | bootstrap | OP | plan/process/session/wave written |
| 2026-11-20T11:52:17Z | INV-03 | P8 | BLD | queue exhausted |

## Stop-rules

- halt only: `стоп` \| `stop` \| `pause` \| `halt`
- P8 local, no push unless operator ordered
