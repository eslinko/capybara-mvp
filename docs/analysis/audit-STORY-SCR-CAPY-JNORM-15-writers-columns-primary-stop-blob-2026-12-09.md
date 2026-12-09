# P4 Audit — STORY-SCR-CAPY-JNORM-15 (Writers columns-primary · stop blob)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-09
- **UTC run:** 2026-12-09T17:43:31Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob/STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob.md`
- **AC:** AC-W-01 … AC-W-06 Soft≠Live
- **Pkg tip:** `pkg-000142-20261209-capy-jnorm-15-writers-columns-primary-stop-blob` (`capybara-active-package.current.yaml` **active**)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob.md` — PASS Soft≠Live · `2026-12-09T17:41:53Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261209-1741-capy-jnorm-15-writers-columns-primary-stop-blob.md`
- Soft≠Live: Live PG writer verify ≠ invent Pass · REQ-16 Done ≠ invent

## Scope

Bound append paths: `debtWriter` · `advanceWriter` · `ndjsonLogWriter` / typed ledger / daily rows → `prepareColumnsPrimaryJournalAppend` · `payload: null` when useful columns; import `appendByKind`; remigrate `upsertNormalized` null payload when columns-primary; FailClosed bind; soft unit; residual doc. OOS: Live production append evidence · REQ-16 lifecycle Done · JNORM-16/17.

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-W-01 debt/advance columns-primary | `debtWriter.js` L155–169 · `advanceWriter.js` L160–174 · `columnsPrimaryWrite.js` L67–74 `payload: null` | Pass Soft≠Live |
| AC-W-02 activity / daily / charge | `ndjsonLogWriter.js` L122–147 · L301–310 · `activityJournal.js` L273–284 → `appendTypedLedgerEntries` | Pass Soft≠Live |
| AC-W-03 import + remigrate | `importJournalsRunner.js` `appendByKind` L194–214 · `remigrateNormalizedRunner.js` `upsertNormalized` L591–617 · fallback append L626–636 | Pass Soft≠Live |
| AC-W-04 FailClosed bind | `debtWriter.js` L152–153 · `ndjsonLogWriter.js` L112–113 · test L50–71 `EJOURNAL_BIND_REQUIRED` | Pass Soft≠Live |
| AC-W-05 null payload + overlay | `jnorm15-writers-columns-primary-stop-blob.test.js` L22–48 · L103–125 · `payloadPreferNormalizedColumns` | Pass Soft≠Live |
| AC-W-06 charge/unknown attrs | test L74–101 · L128–143 · JNORM-14 `buildNormalizedColumns` / attrs | Pass Soft≠Live |
| Store honors null payload | `PostgresJournalStore.js` `resolveColumnsPrimaryWrite` L67–98 · `_append` L377+ | Pass Soft≠Live |
| Residual honesty | `docs/manuals/evidence/jnorm15-writers-soft-ne-live-residual.md` | Pass Soft≠Live |
| Soft unit VAL re-run | `npm test -- --grep JNORM-15` → **6 passing** (VAL `2026-12-09T17:43:31Z`) | Pass Soft≠Live |
| Live writer verify Pass | gate OPEN residual · evidence doc | Residual OK · ≠ invent |
| ≠ invent REQ-16 Done | gate · story AC · residual | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live writer Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source `backlog-stories/…/STORY-SCR-CAPY-JNORM-15-….md` still **Todo** · AC `[ ]` · §Verified «writers always pass full blob» vs code + pipeline P3 Done | TASKED backlog Handoff sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | Pipeline story §**Verified current state** L35–43 still describes pre-implement blob-only writers vs `prepareColumnsPrimaryJournalAppend` Present | TASKED pipeline story §Verified sync **or** WAIVE working-doc |
| F-TEST-01 | Low | Soft unit covers debt/charge/unknown · **no** `appendAdvance` · **no** import/remigrate path assertions (AC-W-03 code-only) | TASKED unit tests **or** WAIVE «symmetric writers + upsert code-reviewed» |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live Postgres production append after deploy **Absent** · OP-gated via `jnorm15-writers-soft-ne-live-residual.md`

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 783 not re-run in VAL (JNORM-15 grep only) | Non-blocking |
| F-INFO-02 | Info | `sweep` entry_type not isolated in JNORM-15 suite (same mapper path as `charge`) | Non-blocking |

## Regressions

- **None observed** vs JNORM-14 remigrate attrs baseline: writers call shared `buildNormalizedColumns`; unbound `mock` paths may still retain blob when no `user_id` (pre-existing · AC-W-04 scoped to `gfl_reality` FailClosed).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-JNORM-15 | Done P3 · await P4 | **Confirmed** P3 `2026-12-09T17:41:53Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · AC-W-01…06 code-backed |
| t01 wire-debt-advance | Todo (bullrun stale) | **Confirmed** Done P3 · `debtWriter`/`advanceWriter` |
| t02 wire-activity | Todo | **Confirmed** Done P3 · `ndjsonLogWriter` |
| t03 wire-import-remigrate | Todo | **Confirmed** Done P3 · import + `upsertNormalized` |
| t04 soft-unit | Todo | **Confirmed** Done P3 · 6 passing (VAL grep) |
| t05 soft-ne-live-honesty | Todo | **Confirmed** Done P3 · residual md |
| t06 story-acceptance-verification | Todo | **Confirmed** Done P3 · gate PASS |
| Актуальная точка header | await P4 JNORM-15 | **Updated** post-audit · **P4 PASS** · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-TEST-01
- Live writer residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000142** immutable until OP flip Soft≠Live