# P4 Audit — STORY-SCR-CAPY-DEBT-10 (`fine-event-id-on-fine-and-show`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **UTC run:** `2026-12-21T13:20:56Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent Live Pass / REQ-01 Accept**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`
- **Pkg tip:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show` (active)
- **Gate (post-P3):** **PASS** Soft≠Live (unit) · `2026-12-21T13:19:36Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261221-1319-capy-debt-10-p3.md`
- **OOS @ P4:** E35 local mock (MHARD-16) · SOA-22 FromEnv FINE_ID map · SQL harvest

## Scope

`fine()` host payload exposes journal `event_id` as `fineId`; `debt.show` card exposes per-fine id for `cancel_fine` without SQL; runner `harvestFineId` can use `fineRes.fineId` first; no dummy UUID; MHARD-12/13 **BLOCKED** unchanged.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "DEBT-10"
# 4 passing @ 2026-12-21T13:20:56Z

python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
# ok 4 paths pkg-000220
```

## Disk vs backlog (contradictions)

| Artifact | Backlog | VAL on disk |
|----------|---------|-------------|
| Meta L6 | Product Done · wire Present | **aligned** with P3 |
| Verified L28–38 | pre-P3 «fine() без id» | **stale** vs L688–697 `fineId` |
| Pipeline Verified L30–40 | duplicate stale | **desync** |
| Technical solution L57 | card list `{ fineId, amount, reason }` | field **`activeFines`** L218 · aggregate **`fines`** L196 (token sum) — **≠** invent AC failure |

## Facts (code vs Target / AC verbatim)

| AC (Target L40–43) | Evidence | P4 VAL |
|--------------------|----------|--------|
| После успешного fine host JSON содержит непустой fine id | `debtLedgerOrchestratorService.js` L688–697 `fineId: written.event.event_id` · test L72–89 | **Pass** |
| `debt.show` того же `debtId` позволяет снять этот id без SQL | `debtLedgerReadService.js` L129–157 `activeFinesOnCard` · L218 on card · test L92–117 | **Pass** (id on **`activeFines`**, not aggregate `card.fines`) |
| `debt.cancel_fine` с этим id доходит до domain (FINE_ID — SOA-22) | test L127–159 cancel-fine removes from `activeFines` · orchestrator L708–746 | **Pass** unit path · full MCP E35 → MHARD-16 **OOS** |
| `harvestFineId` contract (t03) | `mhard12-matrix-e2e.js` L221–233 **`fineRes?.fineId` first** · `deepFind(showRes,'fineId')` hits `activeFines[]` | **Pass** runtime contract · unit t03 **does not** call `harvestFineId` |
| SQL harvest / dummy UUID | no SQL in product path · ids from writer `event_id` | **Pass** fence |
| Remainder / cancel invariants | `cancelFine` still requires id L711 · cancelled omitted L132–137 | **Pass** |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (unit-backed Target AC) · **≠** Live Pass / REQ-01 Accept · **≠** lifecycle DONE · **≠** E35 matrix pass

**Product AC/DoD (VAL code-backed):** **yes** (`4` DEBT-10 tests)  
**Gate on disk:** **PASS** — backlog/pipeline **Verified** blocks **desync** F-DOC-02/03

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-02 | Low | Backlog **Verified current state** L28–38 still pre-P3 («fine() без id») | P5 backlog Verified sync post-P3 |
| F-DOC-03 | Low | Pipeline story **Verified** L30–40 duplicate stale | P5 pipeline Verified sync |
| F-COV-01 | Low | Unit t03 **simulates** harvest (`fineId \|\| ''`) · **≠** import/call `harvestFineId` from `mhard12-matrix-e2e.js` L221–233 | P5 waive or add fixture test with show `card.activeFines` |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | E35 local mock — deferred MHARD-16 after SOA-22 (backlog L73–77) | No P4 fail |
| F-DOC-04 | Info | Solution text «список fines» vs shipped **`activeFines`** — AC verbatim satisfied (id on card) | P5 doc naming note in backlog T table |

## Task / gate alignment

| Artifact | Bullrun P3 | P4 VAL |
|----------|------------|--------|
| t01 fine returns fineId | P3 Done | **confirmed** L695 |
| t02 show card id | P3 Done | **confirmed** `activeFines` L218 |
| t03 harvest shape | P3 Done | **confirmed** partial **F-COV-01** |
| t04 gate | P3 Done | gate **PASS** on disk |
| Pipeline Meta | await P4 | **P4 PASS** · await **P5** / **P8** |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-DEBT-10 | P4 **PASS** Soft≠Live `13:20:56Z` | [audit](./capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md) · **4** mocha · ≠ DONE |
| GATE | **PASS** (unit) | Verified `13:19:36Z` |
| t01–t04 | P4 **confirmed** | fineId seam |
| pkg-000220 | active | verify **4** paths |
| §Now | **REQ-08** | unchanged |
| MHARD-12/13 | **BLOCKED** | unchanged |

**Suggested §Now:** P4 VAL PASS · doc gaps F-DOC-* · await **P5** · MHARD-16 after DEBT-10 execute chain

## Next (label only)

**P5** (doc/coverage) **or** **P8** (lifecycle) — **do not execute** from VAL.