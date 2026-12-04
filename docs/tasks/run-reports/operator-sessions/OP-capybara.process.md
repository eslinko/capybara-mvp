# OP-capybara.process — JCUT-06

Mirror of working plan (no agent ids).  
**Working plan:** [`.cursor/plans/OP-capybara-jcut06-20261201.plan.md`](../../../../../.cursor/plans/OP-capybara-jcut06-20261201.plan.md)  
**Updated:** `2026-12-01T15:25:49Z`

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
| hasUxPipeline | false → clean P1.3/P3/P4 |
| tip pre-wave | pointer `pkg-000121` · `pkg-000122` yaml Present |

## Queue (1)

1. JCUT-06 … postgres-list-pagination  

## Plan-sim + ROLE_LOCK

```text
ROLE_LOCK: Execute ONLY the fence below. RETURN_TO_ROOT: paths + ≤5 lines facts. Do not advance phases yourself.
```

P1.3a/P5a PLAN_DRAFT → auto → P1.3b/P5b PLAN_APPLY.

## Phase script

```text
[skip P1.3 if pkg Present] tip retarget → P2 → P3 → P4
→ [gaps] P5a → auto → P5b → (P6 if TASKED>0) → P7 → P8 no-push → next
```
