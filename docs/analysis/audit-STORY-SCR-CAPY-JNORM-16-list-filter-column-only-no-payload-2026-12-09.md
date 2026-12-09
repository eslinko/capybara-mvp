# P4 Audit — STORY-SCR-CAPY-JNORM-16 (List / filter column-only · no payload)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-09
- **UTC run:** 2026-12-09T17:56:15Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload/STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload.md`
- **AC:** AC-R-01 … AC-R-04 Soft≠Live
- **Pkg tip:** `pkg-000143-20261209-capy-jnorm-16-list-filter-column-only-no-payload` (`capybara-active-package.current.yaml` **active**)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload.md` — PASS Soft≠Live · `2026-12-09T17:54:50Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261209-1754-capy-jnorm-16-list-filter-column-only-no-payload.md`
- Soft≠Live: Live list filter verify ≠ invent Pass · REQ-16 Done ≠ invent

## Scope

`matchJournalListFilter` child contract (attrs · address map · legacy payload tokens); `user_id`/`family_id` column filters; null-payload `payloadPreferNormalizedColumns` + attrs merge (JNORM-11 cite); Memory/Postgres list paths; soft unit; residual doc. OOS: Live PG list evidence · REQ-16 lifecycle Done · JNORM-17 DROP.

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-R-01 child without blob-only | `journalListFilter.js` `childTokenFromPayloadOrRow` L20–33 · `childMatchesViaAddressMap` L42–54 · `matchJournalListFilter` L90–101 · tests L18–47 | Pass Soft≠Live |
| AC-R-02 null-payload synthesize | `dualReadPreferColumns.js` `payloadPreferNormalizedColumns` L46+ · test L49–60 | Pass Soft≠Live |
| AC-R-03 list child + user_id | `MemoryJournalStore.js` L236 · `PostgresJournalStore.js` L240 · tests L76–115 | Pass Soft≠Live |
| AC-R-04 charge attrs merge | `payloadPreferNormalizedColumns` attrs `Object.assign` L55–56 · test L63–74 | Pass Soft≠Live |
| Residual honesty | `docs/manuals/evidence/jnorm16-list-filter-soft-ne-live-residual.md` | Pass Soft≠Live |
| Soft unit VAL re-run | `npm test -- --grep JNORM-16` → **8 passing** (VAL `2026-12-09T17:56:15Z`) | Pass Soft≠Live |
| Live list filter Pass | gate OPEN residual · evidence | Residual OK · ≠ invent |
| ≠ invent REQ-16 Done | gate · story · residual | Pass Soft≠Live |

**Child-filter SSOT (documented):** hybrid — payload tokens when Present · else `row.attrs` wallet/child · else `from_addr`/`to_addr` + `resolveAddressMap()` · prefer `filter.user_id` when bind suffices (pipeline story §Verified L37–39).

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **2**

### Gaps (≠ invent Live list filter Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source §**Verified current state** L33–36 still «`filter.child` blob-only · open gap» vs pipeline P3 Done + code/tests Present | TASKED backlog §Verified sync **or** WAIVE `backlog snapshot` |
| F-TEST-01 | Low | AC-R-04 cites unknown-type attrs sample · suite only **charge** case (L63–74) | TASKED unknown-type overlay test **or** WAIVE «charge covers attrs merge path» |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live Postgres production list/filter after deploy **Absent** · OP-gated via `jnorm16-list-filter-soft-ne-live-residual.md`

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full npm suite not re-run in VAL (JNORM-16 grep only) | Non-blocking |
| F-INFO-02 | Info | `EPIC-SCR-CAPY-JNORM.md` header still «gate OPEN · await P2» vs story P3 Done gate PASS | Doc drift · epic header sync |

## Regressions

- **None observed** vs JNORM-11 overlay baseline: `payloadPreferNormalizedColumns` unchanged except consumers; legacy rows with non-null `payload` still match `filter.child` via payload tokens first (dual-read compatible).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-JNORM-16 | Done P3 · await P4 | **Confirmed** P3 `2026-12-09T17:54:50Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · AC-R-01…04 code-backed |
| t01 child-filter-contract | P3 confirmed | **Confirmed** · `journalListFilter.js` |
| t02 soft-unit-null-payload-fidelity | P3 confirmed | **Confirmed** · AC-R-02/04 tests |
| t03 soft-unit-column-only-filter | P3 confirmed | **Confirmed** · list + user_id tests |
| t04 soft-ne-live-honesty | P3 confirmed | **Confirmed** · residual md |
| t05 story-acceptance-verification | P3 confirmed | **Confirmed** · gate PASS |
| Актуальная точка header | await P4 JNORM-16 | **Updated** post-audit · **P4 PASS** · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-TEST-01
- Live list filter residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000143** immutable until OP flip Soft≠Live