# Wave 2026-11-27 capy-auth07-pgdur06-edge13

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-11-27T20:05:20Z`
- Updated: `2026-11-27T20:27:00Z`
- working plan: `.cursor/plans/OP-capybara-auth07-pgdur06-edge13-20261127.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip pre-wave: `pkg-000102`
- tip post-wave: `pkg-000105`
- result: DONE=3 · BLOCKED=0 · remaining=0

## Story queue

| # | story path | status | current phase | blocked_reason |
|---|------------|--------|---------------|----------------|
| 1 | `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md` | DONE | P8 | — |
| 2 | `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md` | DONE | P8 | Residual Soft≠Live |
| 3 | `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md` | DONE | P8 | — |

## Per-story checklist

### 1 — AUTH-07
- P1.3a–b: DONE → pkg-000103
- P2–P3: DONE → gate PASS · npm 602 · Soft≠Live
- P4: DONE OPEN=0 · P5–P7 SKIP · P8: `c01165a`·`146b009`·`710dc53` no push

### 2 — PGDUR-06
- P1.3a–b: DONE → pkg-000104
- P2–P3: DONE → storeKind · gate PASS · npm 607 · Soft≠Live Residual
- P4: DONE OPEN=0 · P5–P7 SKIP · P8: `57922cd`·`ca17c45`·`b83dc69` no push

### 3 — EDGE-13
- P1.3a–b: DONE → pkg-000105
- P2–P3: DONE → FailClosedVerifiedAddressProofStore · gate PASS · npm 611 · Soft≠Live
- P4: DONE OPEN=0 · P5–P7 SKIP · P8: `e64eb9b`·`f2bedf8`·`ca69d9a` no push

## Handoff log

| UTC | story | phase | agent | artifact / note |
|-----|-------|-------|-------|-----------------|
| 2026-11-27T20:05:20Z | — | bootstrap | OP | plan/process/session/wave written; queue=3 |
| 2026-11-27T20:06:28Z | AUTH-07 | P1.3a | BLD | draft p1_capy_auth07… · tip→103 |
| 2026-11-27T20:07:14Z | AUTH-07 | P1.3b | BLD | pkg-000103 |
| 2026-11-27T20:08:53Z | AUTH-07 | P2 | OP | verify + build-window |
| 2026-11-27T20:10:56Z | AUTH-07 | P3 | BLD | gate PASS npm602 Soft≠Live |
| 2026-11-27T20:11:30Z | AUTH-07 | P4 | VAL | OPEN=0 |
| 2026-11-27T20:12:00Z | AUTH-07 | P8 | BLD | c01165a·146b009·710dc53 · DONE |
| 2026-11-27T20:14:16Z | PGDUR-06 | P1.3a | BLD | draft p1_capy_pgdur06… · tip→104 |
| 2026-11-27T20:16:00Z | PGDUR-06 | P1.3b | BLD | pkg-000104 |
| 2026-11-27T20:17:17Z | PGDUR-06 | P2 | OP | verify + build-window |
| 2026-11-27T20:19:13Z | PGDUR-06 | P3 | BLD | gate PASS npm607 Residual |
| 2026-11-27T20:19:45Z | PGDUR-06 | P4 | VAL | OPEN=0 |
| 2026-11-27T20:20:30Z | PGDUR-06 | P8 | BLD | 57922cd·ca17c45·b83dc69 · DONE |
| 2026-11-27T20:21:46Z | EDGE-13 | P1.3a | BLD | draft p1_capy_edge13… · tip→105 |
| 2026-11-27T20:23:00Z | EDGE-13 | P1.3b | BLD | pkg-000105 |
| 2026-11-27T20:24:33Z | EDGE-13 | P2 | OP | verify + build-window |
| 2026-11-27T20:26:10Z | EDGE-13 | P3 | BLD | gate PASS npm611 Soft≠Live |
| 2026-11-27T20:26:40Z | EDGE-13 | P4 | VAL | OPEN=0 |
| 2026-11-27T20:27:00Z | EDGE-13 | P8 | BLD | e64eb9b·f2bedf8·ca69d9a · DONE |
| 2026-11-27T20:27:00Z | — | WAVE_END | OP | DONE=3 BLOCKED=0 remaining=0 · tip pkg-000105 |

## Stop-rules

- halt only: `стоп` \| `stop` \| `pause` \| `halt`
- verify FAIL → BLOCKED + next
- Soft≠Live / residual honesty → facts → continue
- P8 local, no push unless operator ordered
