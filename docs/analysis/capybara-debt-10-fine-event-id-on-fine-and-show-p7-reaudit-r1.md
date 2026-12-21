# P7 Re-audit (gap wave r1) — STORY-SCR-CAPY-DEBT-10

- **UTC run:** `2026-12-21T13:28:12Z`
- **run_mode:** `capydebt10_dec21_p5_gap`
- **Source audit:** [`capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md`](./capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md)
- **P5 disposition:** [`p5-debt10-gap-decision-20261221.md`](../tasks/run-reports/p5-debt10-gap-decision-20261221.md) · plan [`Capybara_builder.plan.md`](../../.cursor/plans/Capybara_builder.plan.md) §`capydebt10_dec21_p5_gap`
- **P6 evidence:** [`run-summary-20261221-1325-capy-debt-10-p6-gap.md`](../tasks/run-reports/run-summary-20261221-1325-capy-debt-10-p6-gap.md)
- **priorReaudit:** none (r1)
- **Active tip:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show` · [`capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml)
- **Gap pkg:** `pkg-000221` · `activation: none`
- **Locks:** Soft≠Live · ≠ Live Pass · ≠ REQ-01 Accept · ≠ lifecycle DONE · §Now REQ-08 · MHARD-12/13 **BLOCKED** · E35 → MHARD-16 **OOS**

## Disposition wave (P5 map)

| Gap | P5 | P7 verify | Result | Evidence |
|-----|-----|-----------|--------|----------|
| F-DOC-02 | TASKED t05 | backlog Verified L28–37 post-P3 | **CLOSED** | `backlog-stories/.../STORY-SCR-CAPY-DEBT-10-...md` Refresh `13:25:18Z` · `fineId` L30 · `activeFines` L32 |
| F-DOC-03 | TASKED t05 | pipeline **Verified** L30–36 | **CLOSED** | pipeline story Verified aligned · P4 audit link L31 |
| F-DOC-04 | TASKED t05 | backlog T + technical solution | **CLOSED** | backlog L49–58 **`activeFines`** · wire **Present** L50 |
| F-COV-01 | TASKED t06 | `harvestFineId` unit | **CLOSED** | `mhard12-matrix-e2e.js` `module.exports.harvestFineId` L1194–1198 · test L14 L121–142 · **4/4** @ P7 |
| F-INFO-01 | WAIVED out-of-DoD | E35 deferred MHARD-16 | **WAIVED** | backlog L35–36 · fence unchanged |

**Actionable gaps (TASKED):** verified closed on disk. **Statement:** правки по actionable gap-листу выполнены (t05 doc · t06 export + unit).

**WAIVED:** F-INFO-01 — reason still applies; not reopened.

## Residual SSOT (not in P5 disposition table)

| ID | Sev | Finding | P7 status | How to close |
|----|-----|---------|-------------|--------------|
| F-DOC-05 | Low | Pipeline story **Technical solution** L48–57 still «wire **Absent until execute**» + pre-P3 seam («fine() этот id не кладёт») while **Verified** + backlog SSOT say Present | **OPEN** | Mirror backlog technical solution block (doc-only); label-only follow-up |

## Commands (P7)

```bash
cd capybara && npx mocha tests/unit/debt10-fine-event-id-soft.test.js
# 4 passing @ 2026-12-21T13:28:12Z
```

## Wave completeness

| Criterion | P5 disposition set | Including F-DOC-05 |
|-----------|-------------------|---------------------|
| OPEN | **0** | **1** (Low) |
| Incomplete TASKED | **0** | **0** |
| Med+ OPEN | **0** | **0** |

**Verdict (P5 disposition wave):** **PASS** — 0 OPEN · 0 incomplete TASKED on mapped gaps.  
**Verdict (strict SSOT incl. pipeline Technical solution):** **FAIL** — F-DOC-05 OPEN (Low).

**Product / gate (unchanged):** AC **yes** Soft≠Live · gate PASS (unit) · **≠** lifecycle DONE.

## Bullrun note (may actualize)

DEBT-10 · P7 r1 PASS (disposition wave) · residual **F-DOC-05** pipeline technical solution · await doc follow-up or P8 · §Now REQ-08 unchanged.

**STOP:** no P5→P7 loop required for disposition IDs; optional doc-only pass for F-DOC-05.