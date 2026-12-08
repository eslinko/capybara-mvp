# OP-capybara.process — JNORM-07

Mirror of working plan (no agent ids).  
**Working plan:** [`.cursor/plans/OP-capybara-jnorm07-20261207.plan.md`](../../../../../.cursor/plans/OP-capybara-jnorm07-20261207.plan.md)  
**Updated:** `2026-12-07T16:34:29Z`

## Model

- OP orchestrate only · delivery=subagent · overnight=on
- Exactly 2 agents: BLD-capybara + VAL-capybara
- Verbatim fences · ROLE_LOCK each phase · no operator paste
- Agent ids **only** in `OP-capybara.session.yaml`

## Overnight

| Rule | Behavior |
|------|----------|
| Stop | only `стоп`/`stop`/`pause`/`halt` |
| P1.3b / P5b GATE | auto-approve |
| After P8/DONE/BLOCKED | next story immediately |
| P8 | local no-push |

## Constants

| Var | Value |
|-----|-------|
| `$builderProject` | `capybara` |
| `$tasksRoot` | `capybara/docs/tasks` |
| `$planFile` | `.cursor/plans/Capybara_builder.plan.md` |
| `$verifyCmd` | `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify` |
| contract | `docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md` |
| dashboard | `capybara/docs/tasks/capybara-backlog-dashboard.md` |
| `$backlogIndex` | `capybara/docs/tasks/backlog-stories/INDEX.md` |
| `$p13Appendix` | contract §7 naming (`task-scr-capybara-tNN-*`) |
| hasUxPipeline | false → clean P1.3/P3/P4 |
| tip pre-wave | `pkg-000128` |
| epic | `EPIC-SCR-CAPY-JNORM` Present Soft → reuse Soft |
| skill | story Meta `javascript-pro` Soft |

## Queue (1)

1. JNORM-07 … journal-bind-from-tx-address  

**mode:** sequential · Soft≠Live Soft · pipeline Soft Absent Soft → P1.3 required Soft

## Plan-sim + ROLE_LOCK

P1.3a/P5a PLAN_DRAFT → auto GATE → PLAN_APPLY.  
ROLE_LOCK prepend every Task fence. Fixed `$planFile` @attach only.

## Phase script

```text
P1.3a → auto → P1.3b → P2 → P3 → P4 → [gaps] P5… → P8 no-push
```
