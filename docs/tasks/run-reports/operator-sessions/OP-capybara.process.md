# OP-capybara.process — mirror

**Working plan:** [`.cursor/plans/OP-capybara-soa22-debt10-mhard16-20261221.plan.md`](../../../../../.cursor/plans/OP-capybara-soa22-debt10-mhard16-20261221.plan.md)  
**Runtime SSOT:** `docs/methodology/Zeya888-builder-queue/guides/orchestrator-builder-reference.md`  
**NO agent ids in this file.**

## Model

- delivery=`subagent` · overnight=`on` · pause_after_story=`false` · auto_approve_plan=`true`
- Titles: OP-capybara / BLD-capybara / VAL-capybara
- Fences verbatim · ROLE_LOCK every Task · OP no product code · no invent AC · P8 no-push

## Overnight

| Правило | Поведение |
|---------|-----------|
| Стоп | стоп\|stop\|pause\|halt only |
| GATE P1.3b/P5b | auto-approve |
| After P8/DONE/BLOCKED | next QUEUED immediately |
| P8 | local · no push |

## Constants

| Variable | Value |
|----------|-------|
| `$builderProject` | `capybara` |
| `$tasksRoot` | `capybara/docs/tasks` |
| `$planFile` | `.cursor/plans/Capybara_builder.plan.md` |
| `$verifyCmd` | `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify` |
| contract | `docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md` |
| dashboard | `capybara/docs/tasks/capybara-backlog-dashboard.md` |
| skill | story Meta `javascript-pro` Soft≠Live |
| hasUxPipeline | false |
| tip | `pkg-000215` Soft≠Live · SOA-22/DEBT-10/MHARD-16 pkg/pipeline Absent Soft≠Live → P1.3 Soft≠Live |
| epic | HYGN + DEBT + MHARD REUSE Soft≠Live |

## Queue

`$queueSpec` paste: SOA-22 · DEBT-10 · MHARD-16  
Execute: **SOA-22 → DEBT-10 → MHARD-16** Soft≠Live · pkg/pipeline Absent Soft≠Live → P1.3 Soft≠Live  
MHARD-12/13 leftover body: OOS this queue Soft≠Live

## Plan-sim + ROLE_LOCK

P1.3a/P5a PLAN_DRAFT → auto GATE → P1.3b/P5b PLAN_APPLY  
ROLE_LOCK prepend every Task · ephemeral `p1_*`/`p5_*` only · `$planFile` @attach only

## Phase script

```text
P1.3a → auto → P1.3b → P2 → P3 → P4
→ [gaps] P5a → auto → P5b → (P6 if TASKED>0) → P7 → P8 no-push → next
```
