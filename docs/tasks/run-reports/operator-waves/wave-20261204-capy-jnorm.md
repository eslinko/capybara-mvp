# Wave 2026-12-04 capy-jnorm

## Meta

- builder_project: `capybara`
- mode: `sequential`
- delivery: `subagent`
- overnight: `on`
- created: `2026-12-04T15:38:59Z`
- Updated: `2026-12-05T10:28:09Z`
- status: `STOP Soft` · queue exhausted Soft · DONE Soft Soft≠Live Soft = 5 · BLOCKED Soft = 0
- working plan: `.cursor/plans/OP-capybara-jnorm-20261204.plan.md`
- process: `capybara/docs/tasks/run-reports/operator-sessions/OP-capybara.process.md`
- tip pre-wave: `pkg-000122`
- tip Active: `pkg-000127` (JNORM-05 DONE Soft Soft≠Live Soft)

- epic: `EPIC-SCR-CAPY-JNORM` Present Soft

## Story queue

| # | story path | status | current phase | blocked_reason |
|---|------------|--------|---------------|----------------|
| 1 | `…/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md` | DONE Soft | P8 | Soft≠Live residual Live → JNORM-02 |
| 2 | `…/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md` | DONE Soft | P8 | Soft≠Live residual Live remigrate → JNORM-05 |
| 3 | `…/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md` | DONE Soft | P8 | Soft≠Live residual Live MCP → JNORM-05 |
| 4 | `…/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md` | DONE Soft | P8 | Soft≠Live residual DROP/Live → JNORM-05 |
| 5 | `…/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md` | DONE Soft | P8 | Soft≠Live residual Live remigrate/MCP Soft · Pass evidence Absent Soft |

## Per-story checklist

### 1 — JNORM-01
- P1.3–P8: **DONE Soft** Soft≠Live · migration Present · P7 OPEN=0 · P8 feat `b438b69` docs `cac1bb5`

### 2 — JNORM-02
- P1.3–P8 **DONE Soft Soft≠Live Soft** · P4 OPEN=0 · P8 feat `37f66b9` test `c2eae7d` docs `f9de664` · no push · residual Live remigrate → JNORM-05

### 3 — JNORM-03
- P1.3–P8 **DONE Soft Soft≠Live Soft** · P4 OPEN=0 · P8 feat `39ce24e` test `50ee8b8` docs `e237601` · no push · residual Live MCP → JNORM-05

### 4 — JNORM-04
- P1.3–P8 **DONE Soft Soft≠Live Soft** · P7 OPEN=0 · P8 feat `b7df93b` test `6094dec` docs `95aa3b4` · no push · residual DROP/Live → JNORM-05

### 5 — JNORM-05
- P1.3–P8 **DONE Soft Soft≠Live Soft** · P4 OPEN=0 · P8 test `45ec884` docs `8f4639c` · no push · residual Live remigrate/MCP Soft · Pass evidence Absent Soft

## Handoff log

| UTC | story | phase | agent | artifact / note |
|-----|-------|-------|-------|-----------------|
| 2026-12-04T15:38:59Z | — | bootstrap | OP | plan/process/session/wave; queue=5 |
| 2026-12-05T08:45:00Z | JNORM-01 | P8 | BLD | Soft Done Soft≠Live Soft |
| 2026-12-05T08:57:00Z | JNORM-02 | P3 | BLD | Soft Done Soft Residual Soft · tip pkg-000124 |
| 2026-12-05T09:08:00Z | JNORM-02 | P4 | VAL | background audit Soft · agent f731706d dead · audit Absent Soft |
| 2026-12-05T09:15:26Z | JNORM-02 | P4 | VAL | respawn d35ed2fe Soft · dead Soft · audit Absent Soft |
| 2026-12-05T09:18:50Z | JNORM-02 | P4 | VAL | respawn 2be5297f Soft · write-first Soft |
| 2026-12-05T09:19:20Z | JNORM-02 | P4 | VAL | Soft PASS OPEN=0 Soft · audit Present Soft |
| 2026-12-05T09:19:29Z | JNORM-02 | P8 | BLD | resume 1060e7bc Soft · dead Soft |
| 2026-12-05T09:20:33Z | JNORM-02 | P8 | BLD | respawn 1dde58cb Soft · no push Soft |
| 2026-12-05T09:22:10Z | JNORM-02 | P8 | BLD | Soft Done Soft≠Live Soft · feat 37f66b9 test c2eae7d docs f9de664 Soft |
| 2026-12-05T09:22:20Z | JNORM-03 | P1.3 | BLD | PLAN_DRAFT+APPLY Soft · 1dde58cb dead Soft · scaffold Absent Soft |
| 2026-12-05T09:24:05Z | JNORM-03 | P1.3 | BLD | respawn 917440ad Soft · write-first Soft · unavailable Soft · tip 125 Soft · t07 Absent Soft |
| 2026-12-05T09:25:39Z | JNORM-03 | P1.3 | BLD | respawn 763f29b2 Soft · finish t07 Soft |
| 2026-12-05T09:26:30Z | JNORM-03 | P1.3 | BLD | Applied Soft · tip pkg-000125 Soft · verify_dates ok Soft |
| 2026-12-05T09:26:36Z | JNORM-03 | P2 | OP | verify+window ok Soft |
| 2026-12-05T09:26:40Z | JNORM-03 | P3 | BLD | spawn 869fb101 Soft · dead Soft · partial Soft |
| 2026-12-05T09:31:06Z | JNORM-03 | P3 | BLD | respawn 4b911f22 Soft · continue Soft · dead Soft · store helpers Soft |
| 2026-12-05T09:33:01Z | JNORM-03 | P3 | BLD | respawn 185a4b9a Soft · dead Soft · _append still blob Soft |
| 2026-12-05T09:34:57Z | JNORM-03 | P3 | BLD | respawn 2a9a37c0 Soft · one-StrReplace _append Soft |
| 2026-12-05T09:35:10Z | JNORM-03 | P3 | BLD | store-append FailClosed Soft DONE Soft |
| 2026-12-05T09:35:16Z | JNORM-03 | P3 | BLD | writers-bind 4de8aa7b Soft · debt/advance/activity ok Soft |
| 2026-12-05T09:35:51Z | JNORM-03 | P3 | BLD | tests+gate b0191ee9 Soft · fix buildNormalizedColumns Soft |
| 2026-12-05T09:36:20Z | JNORM-03 | P3 | BLD | Soft Done Soft≠Live Soft · tests 5 Soft · gate PASS Soft |
| 2026-12-05T09:37:46Z | JNORM-03 | P4 | VAL | spawn 5a3eff63 Soft · write-first Soft |
| 2026-12-05T09:38:20Z | JNORM-03 | P4 | VAL | Soft PASS OPEN=0 Soft · audit Present Soft |
| 2026-12-05T09:38:28Z | JNORM-03 | P8 | BLD | spawn c2914f99 Soft · no push Soft |
| 2026-12-05T09:38:40Z | JNORM-03 | P8 | BLD | Soft Done Soft≠Live Soft · feat 39ce24e test 50ee8b8 docs e237601 Soft |
| 2026-12-05T09:38:49Z | JNORM-04 | P1.3 | BLD | spawn 349b2f03 Soft · unavailable Soft · partial Soft |
| 2026-12-05T09:40:18Z | JNORM-04 | P1.3 | BLD | respawn 684a3560 Soft · finish t04+pkg Soft |
| 2026-12-05T09:40:50Z | JNORM-04 | P1.3 | BLD | Applied Soft · tip pkg-000126 Soft · verify_dates ok Soft |
| 2026-12-05T09:41:01Z | JNORM-04 | P2 | OP | verify+window ok Soft |
| 2026-12-05T09:41:05Z | JNORM-04 | P3 | BLD | spawn 815ded76 Soft · dead Soft · zero delta Soft |
| 2026-12-05T09:43:03Z | JNORM-04 | P3 | BLD | respawn c27a0308 Soft · write-first Soft |
| 2026-12-05T09:43:30Z | JNORM-04 | P3 | BLD | Soft Done Soft≠Live Soft · tests 4 Soft · dualReadPreferColumns Soft |
| 2026-12-05T09:43:43Z | JNORM-04 | P4 | VAL | spawn 356f3fa3 Soft · unavailable Soft · audit Absent Soft |
| 2026-12-05T09:45:02Z | JNORM-04 | P4 | VAL | respawn d5956244 Soft · unavailable Soft · audit Absent Soft |
| 2026-12-05T09:46:28Z | JNORM-04 | P4 | VAL | resume 5a3eff63 Soft · unavailable Soft |
| 2026-12-05T09:47:49Z | JNORM-04 | P4 | VAL | resume 2be5297f Soft · Write-only Soft |
| 2026-12-05T09:47:55Z | JNORM-04 | P4 | VAL | fresh 44093065 Soft · Write-only Soft |
| 2026-12-05T09:48:10Z | JNORM-04 | P4 | VAL | Soft PASS Soft · OPEN Med=1 F-DOC Soft · audit Present Soft · 2be5297f Soft |
| 2026-12-05T09:48:14Z | JNORM-04 | P5/P6 | BLD | spawn 01becb32 Soft · gate PASS Soft |
| 2026-12-05T09:48:30Z | JNORM-04 | P6 | BLD | gate PASS Soft≠Live Soft · Date 2026-12-05T09:48:26Z Soft |
| 2026-12-05T09:48:47Z | JNORM-04 | P7 | VAL | spawn b12a3e5b Soft · reaudit Soft |
| 2026-12-05T09:49:40Z | JNORM-04 | P7 | VAL | Soft PASS OPEN=0 Soft · reaudit Present Soft |
| 2026-12-05T09:49:51Z | JNORM-04 | P8 | BLD | spawn 2eef4171 Soft · no push Soft |
| 2026-12-05T09:50:05Z | JNORM-04 | P8 | BLD | Soft Done Soft≠Live Soft · feat b7df93b test 6094dec docs 95aa3b4 Soft |
| 2026-12-05T09:50:10Z | JNORM-05 | P1.3 | BLD | PLAN_APPLY Soft spawn 47feb3b4 Soft |
| 2026-12-05T09:52:20Z | JNORM-05 | P1.3 | BLD | Applied Soft · tip pkg-000127 Soft · tasks=3 Soft |
| 2026-12-05T09:52:33Z | JNORM-05 | P2 | OP | verify+window ok Soft |
| 2026-12-05T09:52:40Z | JNORM-05 | P3 | BLD | spawn b5a7a59f Soft · unavailable Soft · zero delta Soft |
| 2026-12-05T09:53:51Z | JNORM-05 | P3 | BLD | respawn 4a1b0d5a Soft · unavailable Soft · arch 06 Soft only Soft |
| 2026-12-05T09:59:19Z | JNORM-05 | P3 | BLD | respawn 79d4eddc Soft · finish residual Soft |
| 2026-12-05T10:00:45Z | JNORM-05 | P3 | BLD | 79d4eddc Soft unavailable Soft · Write-only Soft 0b6fde9d Soft |
| 2026-12-05T10:27:01Z | JNORM-05 | P3 | BLD | Soft Done Soft≠Live Soft · 0b6fde9d Soft · gate PASS Soft · 6 Soft · await OP P4 Soft |
| 2026-12-05T10:27:10Z | JNORM-05 | P4 | VAL | Write-only Soft b45ba6f4 Soft |
| 2026-12-05T10:27:40Z | JNORM-05 | P4 | VAL | Soft PASS Soft OPEN=0 Soft · audit Present Soft · await OP P8 Soft |
| 2026-12-05T10:27:50Z | JNORM-05 | P8 | BLD | Soft 79590ac0 Soft · no push Soft |
| 2026-12-05T10:28:09Z | JNORM-05 | P8 | BLD | Soft Done Soft≠Live Soft · test 45ec884 docs 8f4639c Soft |
| 2026-12-05T10:28:09Z | — | STOP | OP | queue exhausted Soft · DONE Soft Soft≠Live Soft = 5 Soft · no push Soft |
| 2026-12-05T09:36:16Z | JNORM-03 | P3 | BLD | Soft Done Soft≠Live Soft · gate PASS Soft · 5 Soft passing Soft · Live MCP → JNORM-05 Soft · await OP P4 Soft |

## Stop-rules

- halt only: `стоп` \| `stop` \| `pause` \| `halt`
- verify FAIL → BLOCKED + next
- Soft≠Live / live residual → honesty facts → continue
- P8 local, no push unless operator ordered
