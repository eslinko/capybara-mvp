# Wave 2026-11-27 capy-connector

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-11-27T13:18:13Z`
- Updated: `2026-11-27T13:40:00Z`
- working plan: `.cursor/plans/OP-capybara-connector-20261127.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip end: `pkg-000097`
- result: queue exhausted · DONE=3 · BLOCKED=0 · remaining=0

## Story queue

| # | story | status | tip pkg | note |
|---|-------|--------|---------|------|
| 1 | EDGE-11 connector-cors-auth | DONE | 095 | P8 `21a2b9f`/`0836128`/`b64b4da` · OPEN=0 · npm 560 |
| 2 | EDGE-12 connector-origin-siwe-domain | DONE | 096 | P8 `72f5f27`/`9400934`/`7486cef` · OPEN=0 · npm 567 |
| 3 | WPROOF-10 connector-url-retire-sign-poc | DONE | 097 | P8 `0213ae6`/`d8a744a`/`ed0d07c` · OPEN=0 · npm 572 |

## Handoff log (condensed)

| UTC | story | phase | note |
|-----|-------|-------|------|
| 2026-11-27T13:18:13Z | — | bootstrap | plan/process/session/wave · queue=3 |
| 2026-11-27T13:23:xxZ | EDGE-11 | P3→P8 | DONE OPEN=0 |
| 2026-11-27T13:29:xxZ | EDGE-12 | P3→P8 | DONE OPEN=0 |
| 2026-11-27T13:37:xxZ | WPROOF-10 | P3→P8 | DONE OPEN=0 |
| 2026-11-27T13:40:00Z | — | STOP | DONE=3 BLOCKED=0 remaining=0 |

## Stop-rules

- halt only: `стоп` \| `stop` \| `pause` \| `halt`
- verify FAIL → BLOCKED + next
- Soft≠Live residual → honesty facts → continue
- P8 local, no push unless operator ordered
