# P4 Audit — STORY-SCR-CAPY-JNORM-17 (Payload null strip + DROP OP gate)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-09
- **UTC run:** 2026-12-09T18:10:31Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate/STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate.md`
- **AC:** AC-DROP-01 … AC-DROP-05 Soft≠Live
- **Pkg tip:** `pkg-000144-20261209-capy-jnorm-17-payload-null-strip-and-drop-gate` (`capybara-active-package.current.yaml` **active**)
- **Meta:** Depends soft **JNORM-18** · operator order **17 before 18** (attrs-miss FailClosed until JNORM-18 or documented Accept)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate.md` — PASS Soft≠Live · `2026-12-09T18:08:53Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261209-1808-capy-jnorm-17-payload-null-strip-and-drop-gate.md`
- Soft≠Live: Live strip/DROP ≠ invent Pass · REQ-16 Done ≠ invent · DROP Done ≠ invent

## Scope

Soft `SET payload = NULL` when JNORM-14 inventory filled + attrs-miss gate; CLI dry-run/apply; dual-read `corpusPayloadNullSoft`; DROP draft + JNORM-13 OP checklist pointer; soft unit; residual. OOS: Live strip/DROP · REQ-16 lifecycle Done · JNORM-18 attr-row table product wave.

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-DROP-01 inventory gate · strip apply | `pgPayloadNullStripRunner.js` `classifyStripRow` L40–55 · `runPgPayloadNullStrip` L116–142 · `updateNormalizedColumns` `{ payload: null }` L136–140 · tests L91–104 | Pass Soft≠Live |
| AC-DROP-02 dual-read + list null corpus | `dualReadPreferColumns.js` `corpusPayloadNullSoft` L156–158 · test L106–114 `matchJournalListFilter` | Pass Soft≠Live |
| AC-DROP-03 DROP draft / checklist | `docs/manuals/evidence/jnorm17-optional-drop-payload-column-draft.sql` · `JNORM-13-LIVE-VIEW-DROP-OPERATOR-CHECKLIST.md` · residual L10 | Pass Soft≠Live |
| AC-DROP-04 orphan refuse · eligible | `classifyStripRow` orphan L41–42 · tests L67–89 | Pass Soft≠Live |
| AC-DROP-05 attrs-miss FailClosed | `attrsMissKeysForRow` (JNORM-14) L50–53 · charge test L71–83 | Pass Soft≠Live |
| CLI dry-run/apply | `scripts/strip-journal-payload-null.js` | Pass Soft≠Live |
| JNORM-18 dependency honesty | residual §JNORM-18 · runner `honesty.jnorm18AttrRowTableSoftDependency` L164 | Documented Accept (jsonb attrs gate · ≠ attr-row SSOT yet) |
| Soft unit VAL re-run | `npm test -- --grep JNORM-17` → **6 passing** (VAL `2026-12-09T18:10:31Z`) | Pass Soft≠Live |
| Live strip / DROP Done | residual · gate OPEN | Residual OK · ≠ invent |
| ≠ invent REQ-16 Done | gate · residual | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live strip/DROP Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source still **Todo** · AC `[ ]` · §Verified pre-implement (no strip runner) vs P3 Done + code Present | TASKED backlog sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `EPIC-SCR-CAPY-JNORM/INDEX.md` row JNORM-17 still **Todo** vs tip P3 Done | TASKED INDEX sync **or** WAIVE working-doc |
| F-TEST-01 | Low | Strip unit exercises **activity** kind only; debt/advance `classifyStripRow` paths not isolated in suite | TASKED kind-symmetric tests **or** WAIVE shared classifier |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live PG `--apply` strip · Live DDL DROP **Absent** · OP-gated via JNORM-13 checklist + residual
- **JNORM-18** attr-row table **Absent** — attrs-miss uses jsonb `attrs` (JNORM-14) until JNORM-18; documented Accept in residual · operator order **17 before 18**

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full npm suite not re-run in VAL (JNORM-17 grep only) | Non-blocking |
| F-INFO-02 | Info | Payload-retire plan lists **18→17**; story Meta **17 before 18** — both documented; not contradictory for Soft strip gate | Operator order per story Meta |

## Regressions

- **None observed** vs JNORM-14 backfill/strip shared inventory: strip reuses `INVENTORY_COLUMNS_BY_KIND` · `attrsMissKeysForRow`; does not weaken writer columns-primary (JNORM-15).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-JNORM-17 | Done P3 · await P4 | **Confirmed** P3 `2026-12-09T18:08:53Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · AC-DROP-01…05 code-backed |
| t01–t07 | Done P3 | **Confirmed** P4 on disk artifacts |
| Актуальная точка header | await P4 JNORM-17 | **Updated** post-audit · **P4 PASS** · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-TEST-01
- Live strip/DROP · JNORM-18 attr-row follow-up **Outside** this wave's OPEN invent product
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000144** immutable until OP flip Soft≠Live