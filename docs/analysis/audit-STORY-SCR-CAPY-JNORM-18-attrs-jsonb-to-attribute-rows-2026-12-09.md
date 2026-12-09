# P4 Audit — STORY-SCR-CAPY-JNORM-18 (Attrs jsonb → attribute rows)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-09
- **UTC run:** 2026-12-09T18:25:27Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows.md`
- **AC:** AC-AT-01 … AC-AT-06 Soft≠Live
- **Pkg tip:** `pkg-000145-20261209-capy-jnorm-18-attrs-jsonb-to-attribute-rows` (`capybara-active-package.current.yaml` **active**)
- **Gate (P3 on disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows.md` — PASS Soft≠Live · `2026-12-09T18:23:44Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261209-1823-capy-jnorm-18-attrs-jsonb-to-attribute-rows.md`
- Soft≠Live: Live backfill/DROP `attrs` ≠ invent Pass · REQ-16 Done ≠ invent · DROP `attrs` Done ≠ invent

## Scope

One `journal_entry_attrs` table; explode backfill + CLI; writer row upsert; read assembler; DROP draft; soft unit; residual. OOS: Live apply/DROP · REQ-16 lifecycle Done · JNORM-17 strip attrs-miss row-table wire (follow-up).

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-AT-01 migration | `supabase/migrations/20261209182025_jnorm18_journal_entry_attrs.sql` unique `(journal_kind, entry_id, attr_key)` · `attr_value jsonb` | Pass Soft≠Live |
| AC-AT-02 backfill dry-run/apply | `journalEntryAttrs.js` `runPgJournalEntryAttrsExplodeBackfill` L143–207 · `scripts/backfill-journal-entry-attrs.js` | Pass Soft≠Live |
| AC-AT-03 payload residual | `collectAttrsMapForExplode` L36–67 · test charge L81–96 | Pass Soft≠Live |
| AC-AT-04 writer row upsert | `PostgresJournalStore._append` L455–504 attrs → null jsonb + `upsertJournalEntryAttrs` | Pass **append path** Soft≠Live |
| AC-AT-05 read from rows when jsonb null | `resolveEntryAttrsOverlay` L88–97 · `dualReadPreferColumns` L56–57 · `_listPayloads` L215–246 **only** `select('*')` on journal tables — **no** `journal_entry_attrs` fetch · **no** `entry_attrs_map` hydration in store | **Fail e2e** Soft≠Live |
| AC-AT-06 DROP pointer | `docs/manuals/evidence/jnorm18-optional-drop-attrs-column-draft.sql` · residual L12 | Pass Soft≠Live |
| Helpers export | `packages/core/src/journals/index.js` exports `journalEntryAttrs` APIs | Pass Soft≠Live |
| Soft unit VAL re-run | `npm test -- --grep JNORM-18` → **6 passing** (VAL `2026-12-09T18:25:27Z`) | Pass Soft≠Live |
| Live backfill / DROP Done | residual · gate OPEN | Residual OK · ≠ invent |
| ≠ invent REQ-16 Done | gate · residual | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 1**

**Verdict: FAIL Soft≠Live** (code-first · AC-AT-05 e2e не закрыт; P3 gate на диске PASS — расхождение для OP)

**Product AC/DoD (gate file):** PASS on disk Soft≠Live  
**Product AC/DoD (VAL code-first):** **partial** — AC-AT-05 e2e **no** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **1** · Low **3** · Info **2**

### Gaps (≠ invent Live backfill/DROP Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-READ-01 | **Med** | AC-AT-05: после записи attrs только в `journal_entry_attrs` (`_append` nulls jsonb `attrs`), `_listPayloads` / list API не загружает attr rows — `payloadPreferNormalizedColumns` теряет residual keys при `attrs` null без предзаполненного `entry_attrs_map` (только в unit-mock) | TASKED hydrate attr rows on PG read/list (batch or join) + integration test **or** document Accept + gate adjust |
| F-DOC-01 | Low | Backlog source **Todo** · AC `[ ]` · §Verified «row table Absent» vs pipeline P3 Done + migration Present | TASKED backlog sync **or** WAIVE `backlog snapshot` |
| F-WRITE-01 | Low | `upsertNormalized` L263–295 пишет `columns.attrs` в jsonb без `replaceJournalEntryAttrs` — обход AC-AT-04 row SoT на upsert-пути | TASKED align upsert with `_append` attr-row routing **or** WAIVE «append-only writers» |
| F-TEST-01 | Low | Unit AC-AT-05 тестирует синтетический `entry_attrs_map`, не store list; backfill unit только `activity` kind | TASKED store-integration / debt·advance explode tests **or** WAIVE classifier-only |

### Residual Soft≠Live (OOS · not Med+ invent alone)

- Live PG `--apply` backfill · Live DDL DROP `attrs` **Absent** · OP-gated
- JNORM-17 `pgPayloadNullStripRunner` attrs-miss still jsonb `attrs` (`jnorm18AttrRowTableSoftDependency: true`) — refinement **outside** JNORM-18 AC table · Info

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full npm suite not re-run (JNORM-18 grep only) | Non-blocking |
| F-INFO-02 | Info | P3 gate claims AC-AT-05 PASS vs VAL e2e Fail — disposition for OP P5 | Gate vs code discrepancy |

## Regressions

- **Observed (conditional):** новые записи через `_append` с attr rows + `attrs: null` — list/dual-read **не** восстанавливает attrs из `journal_entry_attrs` (F-READ-01). До JNORM-18 тот же list видел jsonb `attrs` на row.
- **None observed** vs JNORM-14 `collectAttrsMapForExplode` / backfill shared helpers.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-JNORM-18 | Done P3 · await P4 | **Confirmed** P3 `2026-12-09T18:23:44Z` · **P4 this file** · gate disk PASS · VAL **FAIL** (F-READ-01) · await **OP P5** |
| GATE | PASS P3 | **On disk PASS** · VAL flags AC-AT-05 e2e gap |
| t01–t08 | Done P3 | **Confirmed** artifacts on disk · t04/t05 tied to F-READ-01 |
| Актуальная точка header | await P4 | **Updated** post-audit |

## Disposition readiness

- OPEN invent product Med+ = **1** (F-READ-01) → soft P3 gate **overstated** for AC-AT-05 e2e Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-WRITE-01 · F-TEST-01
- **Ready for OP P5:** **yes** (disposition required for F-READ-01) Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000145** immutable until OP flip Soft≠Live