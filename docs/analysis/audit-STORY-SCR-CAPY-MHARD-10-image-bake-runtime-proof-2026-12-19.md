# P4 Audit — STORY-SCR-CAPY-MHARD-10 (`image-bake-runtime-proof`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-19
- **UTC run:** 2026-12-19T12:28:00Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-15 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md`
- **AC:** AC-H10-01…05 · REQ-15 coexistence · arch-15/04 · MHARD-06 grep ≠ image proof
- **Pkg tip:** `pkg-000200-20261219-capy-mhard-10-image-bake-runtime-proof` (active)
- **Gate (post-P4 VAL):** **PASS** Soft≠Live · `2026-12-19T12:28:00Z` (gate file on disk still OPEN — sync at OP disposition)
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261219-1225-capy-mhard-10-p3.md`
- **Evidence:** `capybara/docs/manuals/evidence/mhard10-image-bake-runtime-proof-evidence.md`
- Soft≠Live: Live Pass / REQ-15 Accept / story lifecycle DONE ≠ invent · Railway redeploy OOS

## Scope

Local `docker build` + image inspect for three `/app/config` runtime paths; no `.env` in image; automated proof ≠ MHARD-06 Dockerfile grep; Railway SUCCESS SHA lag recorded fact-only.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "MHARD-10"
# 5 passing @ 2026-12-19T12:28:00Z (docker reachable · image capy-mhard10-soft:local)

cd capybara && npm test -- --grep "MHARD-06"
# 4 passing (regression)

docker image inspect capy-mhard10-soft:local
# Id sha256:b00bb4dd8e697ca0a46c9c95a4c2f877d0fbf1c1d7742cbb75e18b9d127feba9 — matches evidence
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H10-01 docker build | evidence L7–14 SUCCESS · image tag on disk · P3 run-summary | Pass Soft≠Live |
| AC-H10-02 three paths | evidence L24–28 · live test `docker run … test -f` ×3 | Pass Soft≠Live |
| AC-H10-03 no `.env` | evidence L29 · live test `test ! -f /app/.env` · `Dockerfile` L28 no COPY `.env` · `.dockerignore` | Pass Soft≠Live |
| AC-H10-04 image proof test | `mhard10-image-bake-runtime-proof-soft.test.js` **5** cases · `assertEvidencePaths` negative case · ≠ MHARD-06 docker in grep | Pass Soft≠Live |
| AC-H10-05 SHA honesty | evidence L33–39 · `3b31d63` vs `0d8edad` not ancestor · manual/arch §MHARD-10 | Pass Soft≠Live |
| MHARD-06 dependency | `Dockerfile` L22–24 unchanged bake · **4** grep MHARD-06 | No regression |
| Loaders paths | `debtLimits.js` / `advanceLimits.js` / `family-catalog/load.js` WORKING paths under `/app/config` class | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (VAL) Soft≠Live · **VAL code-backed AC:** **yes** (**5** cases when docker + `capy-mhard10-soft:local` Present).

**REQ-15 Accept / Live Pass / story lifecycle DONE:** **not asserted** (await OP **P5/P8**). **Deployed Railway image** still on `3b31d63` ≠ bake `0d8edad` until OP redeploy.

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog meta **Todo** · AC L38–42 `[ ]` · `backlog-stories/INDEX.md` still «await P2/P3» | SSOT reconcile backlog vs pipeline P3 Done (P5 doc) |
| F-DOC-02 | Low | `story-acceptance-gate-…md` · pipeline backlog gate file still **OPEN** pre-P4 sync | OP sync gate PASS + audit link |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Without docker daemon, MHARD-10 live case **skipped** (4 pass · 1 pending) | CI with docker or document skip |
| F-INFO-02 | Info | VAL did not re-`docker build` at P4 — reused image ID matching P3 evidence | Optional rebuild at release |

## Task / gate alignment (disk)

| Artifact | P3 claim | P4 VAL |
|----------|----------|--------|
| t01 docker build | Done | **confirmed** evidence SUCCESS + image ID |
| t02 inspect paths | Done | **confirmed** live docker test |
| t03 SHA lag record | Done | **confirmed** evidence + unit t03 |
| t04 image-proof test | Done | **confirmed** **5** grep MHARD-10 |
| t05 arch/manual | Done | **confirmed** `MCP-RAILWAY-HOST.md` · arch `04-runtime-image…` |
| t06 story acceptance | TASKED gate OPEN | **confirmed** VAL gate **PASS** |
| Gate file | OPEN | VAL **PASS** (file sync pending) |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация для отчёта)

| Key | Type | Path | Status (post-P4 VAL) | Input package | Notes |
|-----|------|------|----------------------|---------------|-------|
| STORY-SCR-CAPY-MHARD-10 | story | […/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/) | 🟢 P4 PASS Soft≠Live | pkg-000200 active | [audit](./audit-STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof-2026-12-19.md) · **5** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/story-acceptance-gate-STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md) | 🟢 PASS Soft≠Live (sync) | pkg-000200 | P4 `2026-12-19T12:28:00Z` |
| t01 | task | […/task-scr-capybara-t01-docker-build-current-dockerfile/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t01-docker-build-current-dockerfile/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | AC-H10-01 |
| t02 | task | […/task-scr-capybara-t02-inspect-app-config-runtime-paths/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t02-inspect-app-config-runtime-paths/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | AC-H10-02/03 |
| t03 | task | […/task-scr-capybara-t03-railway-success-sha-lag-record/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t03-railway-success-sha-lag-record/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | AC-H10-05 |
| t04 | task | […/task-scr-capybara-t04-image-proof-test-not-dockerfile-grep/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t04-image-proof-test-not-dockerfile-grep/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | AC-H10-04 |
| t05 | task | […/task-scr-capybara-t05-arch-manual-sha-honesty/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t05-arch-manual-sha-honesty/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | AC-H10-05 |
| t06 | task | […/task-scr-capybara-t06-story-acceptance-verification/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/task-scr-capybara-t06-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000200 | gate PASS |

*VAL-only deliverable: отчёт на диске; синхронизация `bullrun-launch-index.md` / gate YAML — handoff OP.*