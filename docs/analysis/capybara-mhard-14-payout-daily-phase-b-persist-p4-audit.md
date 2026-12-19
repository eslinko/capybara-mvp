# P4 Audit — STORY-SCR-CAPY-MHARD-14 (`payout-daily-phase-b-persist`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **evidence-first** (no full E00–E71 matrix)
- **Дата:** 2026-12-19
- **UTC run:** 2026-12-19T19:12:00Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent Live Pass / REQ-15 Accept** · **no Bearer logged**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md`
- **Pkg tip:** `pkg-000210-20261219-capy-mhard-14-payout-daily-phase-b-persist` (active)
- **Gate (post-P4 VAL):** **PASS** Soft≠Live (execute contour) · `2026-12-19T19:12:00Z` · gate file **OPEN** until sync
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261219-1909-capy-mhard-14-p3.md` @ `19:09:35Z`
- **Evidence:** `capybara/docs/manuals/evidence/mhard14-payout-daily-phase-b-persist-evidence.md` @ `19:09:25.914Z`
- **Probe:** `capybara/scripts/mhard14-payout-daily-probe.js` — **not re-run** @ VAL (host down)

## Scope

Targeted local mock `payout.daily` Phase A/B after LPOST-14 batch seam; E24 ok on contour; disposition recast; MHARD-12/13 Status **not** flipped; Soft≠Live ≠ Live Pass / REQ-15.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep MHARD-14
# 3 passing @ 2026-12-19T19:12:00Z (evidence honesty · no host)

cd capybara && npm test -- --grep LPOST-14
# 6 passing (dependency regression)

curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1:18080/health
# 000 connect failed @ VAL — evidence relied for live slice

# Dump keys (no token): /tmp/mhard14-payout-daily-probe-2026-12-19T19-09-22-588Z.json
# e24=pass · keys: phaseA, phaseB, e24, healthCode, … · has_bearer_word False
```

## Facts (code vs AC)

| AC | Evidence / disk | P4 VAL |
|----|-----------------|--------|
| AC-H14-01 Phase A needs_confirm | mhard14 evidence L9 · Phase A pass | **Pass** on P3 probe snapshot · **not** re-live @ VAL |
| AC-H14-02 Phase B persist | evidence L10 · LPOST-14 `ndjsonLogWriter.js` L147–148 `appendActivityBatch` | **Pass** on snapshot · seam **confirmed** in code |
| AC-H14-03 E24 honesty | evidence L28–29 · dump `e24=pass` · mhard12 L46 **historical residual** retained | **Pass** (targeted ≠ matrix residual Pass) |
| AC-H14-04 disposition recast | mhard14 evidence L31–36 · mhard13 § MHARD-14 recast L68+ **persist seam / code** | **Pass** |
| AC-H14-05 re-gate lock | mhard12 Overall **BLOCKED** L77+ · MHARD-12/13 backlog Status BLOCKED · evidence L40 | **Pass** tip no flip |
| AC-H14-06 prod untouched | evidence L15 | **Pass** declared |
| tip no flip | MHARD-12/13 **≠** DONE / Pass flip | **Pass** |
| F-HYG-01 | evidence L44 | **does not** close E24 alone — documented |

**OPEN invent product Med+ = 0**

**Verdict: PASS** Soft≠Live (execute AC on evidence + unit) · **≠** Live Pass · **≠** REQ-15 Accept · **≠** MHARD-12 product re-gate · **≠** lifecycle DONE

**Product AC/DoD (targeted execute):** **yes** (P3 evidence + dump) · **MHARD-12 product gate:** still **BLOCKED (E24)** until honest re-gate

**VAL live re-probe @ audit time:** **no** (host down) — F-RUNTIME-01

## Findings counts

Crit **0** · High **0** · Med **1** · Low **3** · Info **1**

### Gaps (Med)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-RUNTIME-01 | Med | Host `:18080` **down** @ P4 VAL · cannot confirm Phase A/B independent of P3 evidence `19:09:25Z` | Operator restart host + optional `mhard14-payout-daily-probe.js` before P5/P8 · no full matrix |

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog AC L48–55 still `[ ]` · Verified state «Absent until execute» vs pipeline `[x]` | P5 backlog SSOT sync |
| F-DOC-02 | Low | Backlog Meta L6–8 still **Todo / materialize / product absent** vs P3 execute | P5 backlog Meta sync |
| F-COV-01 | Low | `mhard14-*-soft.test.js` **does not** call host (by design) — live AC = single OP probe window | Document · optional spot re-probe when host up |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Gate file **OPEN** · AC rows **PASS** — desync until OP sync | P5 gate file Result **PASS** |

## Task / gate alignment

| Artifact | P3 claim | P4 VAL |
|----------|----------|--------|
| t01–t06 | P3 Done | **confirmed** evidence + pointers |
| t07 acceptance | gate OPEN | VAL gate **PASS** execute · await P5/P8 |
| LPOST-14 regression | Present | **6** passing |
| mhard12/mhard13 | BLOCKED unchanged | **confirmed** |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация для отчёта)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-MHARD-14 | P4 **PASS** Soft≠Live execute `19:12:00Z` | [audit](./capybara-mhard-14-payout-daily-phase-b-persist-p4-audit.md) · **≠** story DONE · **≠** flip MHARD-12/13 |
| GATE | **PASS** execute (sync) | OPEN on disk |
| t01–t06 | P4 **confirmed** | targeted probe |
| t07 | P4 VAL PASS | await P5/P8 |
| pkg-000210 | active | P3 `19:09:35Z` |

*VAL-only deliverable; bullrun/gate/backlog sync — handoff OP.*