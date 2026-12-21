# P4 Audit — STORY-SCR-CAPY-SOA-22 (`fromenv-debt-sanction-fine-operation-keys`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **UTC run:** `2026-12-21T13:06:00Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent Live Pass / REQ-21 Accept**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- **Pkg tip:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys` (active)
- **Gate (post-P3):** **PASS** Soft≠Live (unit) · `2026-12-21T13:03:57Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261221-1303-capy-soa-22-p3.md`
- **Out of scope @ P4:** DEBT-10 · MHARD-16 matrix E36/E37/E40 evidence · **≠** require wire in this audit

## Scope

FromEnv maps `CAPYBARA_DEBT_*` sanction/fine/operation keys with legacy fallback; `command.operationId`; `reconcile()` reads command first; command-only `_transportEnv === null`; unit Soft≠Live; MHARD-12/13 **BLOCKED** unchanged.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-22"
# 9 passing @ 2026-12-21T13:06:00Z

python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
# ok 5 paths pkg-000218
```

## Disk vs backlog (contradictions)

| Artifact | Backlog | VAL on disk |
|----------|---------|-------------|
| Meta L6 | «Draft · wire **Absent**» | P3 product Present · gate **PASS** |
| Verified L31–42 | pre-P3 SANCTION_/FINE_ only | `debtLedgerCommand.js` L54–58 · L83 · reconcile L956–958 |
| Pipeline story Verified L33–42 | same stale pre-P3 | **desync** with code |
| Validation Gate L79–83 | «Draft · pipeline not scaffolded» | pkg-000218 · P3 PASS |

## Facts (code vs Target / AC)

| AC (Target) | Evidence | P4 VAL |
|-------------|----------|--------|
| `CAPYBARA_DEBT_SANCTION_TYPE` + dates → `command.sanctionType` | `debtLedgerCommand.js` L54–55 · `envTextDebtFirst` L14–19 · test L63–71 | **Pass** |
| DEBT fine/sanction/operation ids on command | L56–58 · test L73–82 | **Pass** |
| `reconcile` uses harvested `operationId` when `_transportEnv` null | `debtLedgerOrchestratorService.js` L76 `_transportEnv null` · L956–958 · test L114–150 | **Pass** |
| `_transportEnv` null command-only | ctor L74–76 unchanged | **Pass** |
| Legacy `CAPYBARA_SANCTION_TYPE` callers | fallback L54–57 · test L84–95 | **Pass** |
| MHARD-12/13 flip | not in pkg | **Pass** lock (unchanged) |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (unit-backed Target AC) · **≠** Live Pass / REQ-21 Accept · **≠** lifecycle DONE · **≠** MHARD-16 matrix pass

**Product AC/DoD (VAL code-backed):** **yes** (`9` SOA-22 tests)  
**Gate on disk:** **PASS** — backlog Meta **desync** F-DOC-01

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog Meta **Draft · wire Absent** vs P3 execute + gate PASS | P5 backlog Meta sync Product Done (unit) |
| F-DOC-02 | Low | Backlog **Verified current state** L31–42 still pre-P3 (no DEBT_ mapping · no `operationId`) | P5 backlog Verified + Technical solution wire Present |
| F-DOC-03 | Low | Pipeline story **Verified current state** L33–42 duplicate stale | P5 pipeline story sync post-P3 |
| F-COV-01 | Low | **t04** MHARD-11 alignment **grep/verify** only · SOA-22 suite does not re-run `mhard11-*` mocha | P5 waive or spot `npm test` mhard11 in handoff |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Local mock E36/E37/E40 — **out of scope** SOA-22; backlog correctly defers to MHARD-16 after DEBT-10 | Document only · no P4 fail |

## Task / gate alignment

| Artifact | Bullrun P3 | P4 VAL |
|----------|------------|--------|
| t01 FromEnv DEBT_ + fallback | P3 Done | **confirmed** L54–58 |
| t02 shim + reconcile | P3 Done | **confirmed** L83 · orchestrator L956–958 |
| t03 unit isolated env | P3 Done | **confirmed** 9 tests |
| t04 command-only / MHARD-11 | P3 Done | **confirmed** partial **F-COV-01** |
| t05 gate | P3 Done | gate **PASS** on disk |
| Pipeline Meta | await P4 | **P4 PASS** · await **P5** / **P8** |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-SOA-22 | P4 **PASS** Soft≠Live `13:06:00Z` | [audit](./capybara-soa-22-fromenv-debt-sanction-fine-operation-keys-p4-audit.md) · **9** mocha · ≠ DONE |
| GATE | **PASS** (unit) | Verified `13:03:57Z` |
| t01–t05 | P4 **confirmed** | FromEnv DEBT_* seam |
| pkg-000218 | active | verify **5** paths |
| MHARD-12/13 | **BLOCKED** | tip lock unchanged |

**Suggested §Now:** P4 VAL PASS · doc gaps F-DOC-* · await **P5** · MHARD-16 queued after DEBT-10

## Next (label only)

**P5** (doc disposition) **or** **P8** (lifecycle) — **do not execute** from VAL.