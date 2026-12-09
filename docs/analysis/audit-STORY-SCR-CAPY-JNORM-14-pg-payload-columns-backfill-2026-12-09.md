# P4 Audit — STORY-SCR-CAPY-JNORM-14 (PG payload → empty columns backfill)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-09
- **UTC run:** 2026-12-09T17:29:28Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill/STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill.md`
- **AC:** AC-BF-01 … AC-BF-05 Soft≠Live
- **Pkg tip:** `pkg-000141-20261209-capy-jnorm-14-pg-payload-columns-backfill` (`capybara-active-package.current.yaml` **active**)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill.md` — PASS Soft≠Live · `2026-12-09T17:26:48Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261209-1726-capy-jnorm-14-pg-payload-columns-backfill.md`
- Soft≠Live: Live PG `--apply` ≠ invent Pass · REQ-16 Done ≠ invent

## Scope

PG-resident backfill: non-null `payload` → empty **inventory** columns on `activity` · `debt` · `advance`; attrs extension for `charge` / `sweep` + unknown activity fallback; CLI dry-run/apply; soft unit; residual doc. OOS: Live production apply evidence · REQ-16 lifecycle Done · JNORM-15…17.

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-BF-01 eligible row detect | `pgPayloadColumnsBackfillRunner.js` `INVENTORY_COLUMNS_BY_KIND` L18–67 · `rowNeedsBackfill` L96–100 · `runPgPayloadColumnsBackfill` loop L254–259 | Pass Soft≠Live |
| AC-BF-02 map · fill-only-empty · bind from row | `buildBackfillPatch` L118–148 · `buildNormalizedColumns` import L9–13 · soft unit L82–101 | Pass Soft≠Live |
| AC-BF-03 CLI + stats | `backfill-journal-payload-columns.js` `--dry-run`/`--apply`/`--kind` L55–83 · runner `stats.orphan_empty` · `attrs_miss_rows` · `inventory_empty_*` L237–245 | Pass Soft≠Live |
| AC-BF-04 soft unit empty→filled | `jnorm14-pg-payload-columns-backfill.test.js` L82–101 | Pass Soft≠Live |
| AC-BF-05 charge/sweep/unknown attrs | `remigrateNormalizedRunner.js` `ACTIVITY_ATTRS_KEYS_BY_TYPE.charge`/`sweep` L367–376 · `pickActivityAttrsFallback` L445–458 · tests L23–80 | Pass Soft≠Live |
| Store apply path | `PostgresJournalStore.js` `updateNormalizedColumns` L313–326 · runner apply L271–276 | Pass Soft≠Live |
| Residual honesty doc | `docs/manuals/evidence/jnorm14-pg-backfill-soft-ne-live-residual.md` | Pass Soft≠Live |
| Soft unit VAL re-run | `npm test -- --grep JNORM-14` → **6 passing** (VAL `2026-12-09T17:29:28Z`) | Pass Soft≠Live |
| Live PG backfill Pass | gate OPEN residual · evidence doc | Residual OK · ≠ invent |
| ≠ invent REQ-16 Done | gate · story AC · residual | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live PG backfill Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source `backlog-stories/…/STORY-SCR-CAPY-JNORM-14-….md` still **Todo** · AC `[ ]` · §Verified current state «backfill Absent» vs pipeline P3 Done + code Present | TASKED backlog Handoff sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `capybara-journal-normalize-user-bind-remigration/INDEX.md` footer still «JNORM-14…18 **Todo**» vs JNORM-14 row **Done** P3 | TASKED INDEX footer sync **or** WAIVE working-doc |
| F-TEST-01 | Low | Soft unit mocks `runPgPayloadColumnsBackfill` for **activity** only (L119–148); debt/advance kinds untested in integration-style dry-run (shared code path) | TASKED add debt/advance mock page test **or** WAIVE «kind-symmetric logic» |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live Supabase `--apply` backfill on production corpus **Absent** · OP-gated via `jnorm14-pg-backfill-soft-ne-live-residual.md`

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 775 not re-run in VAL (JNORM-14 grep only) | Non-blocking |
| F-INFO-02 | Info | `fetchPage` full-table pagination + in-memory `rowNeedsBackfill` (no SQL `payload IS NOT NULL` filter) | AC met; scale follow-up OOS |

## Regressions

- **None observed** vs pre-JNORM-14 remigrate baseline: `buildNormalizedColumns` / NDJSON remigrate path unchanged except **additive** `charge`/`sweep` keys + `ACTIVITY_FLAT_PAYLOAD_KEYS` fallback export (`remigrateNormalizedRunner.js` L367–400).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-JNORM-14 | Done P3 · await P4 | **Confirmed** P3 `2026-12-09T17:26:48Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · AC-BF-01…05 code-backed |
| t01 attrs-allowlist-fallback | Done P3 | **Confirmed** · `remigrateNormalizedRunner.js` charge/sweep/fallback |
| t02 pg-backfill-runner | Done P3 | **Confirmed** · `pgPayloadColumnsBackfillRunner.js` |
| t03 cli-dry-run-apply | Done P3 | **Confirmed** · `backfill-journal-payload-columns.js` |
| t04 soft-unit-backfill-attrs | Done P3 | **Confirmed** · 6 passing (VAL grep) |
| t05 soft-ne-live-report | Done P3 | **Confirmed** · residual evidence md |
| t06 story-acceptance-verification | Done P3 | **Confirmed** · gate PASS |
| Актуальная точка header | await P4 JNORM-14 | **Updated** post-audit · **P4 PASS** · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-TEST-01
- Live PG apply residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000141** immutable until OP flip Soft≠Live