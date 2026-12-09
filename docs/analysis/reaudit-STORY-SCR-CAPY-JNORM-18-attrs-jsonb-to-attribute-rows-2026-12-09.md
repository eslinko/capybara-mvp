# P7 Re-audit — STORY-SCR-CAPY-JNORM-18 (Attrs jsonb → attribute rows)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc
- **UTC run:** 2026-12-09T18:32:31Z
- **builder_project:** capybara
- **run_mode:** `capyjnorm18_dec09_audit_followup` (P6 closed)
- **$auditReport:** [`audit-STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows-2026-12-09.md`](./audit-STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows-2026-12-09.md) (P4 FAIL · F-READ-01 Med at audit time)
- **P5 SSOT:** [`p5-jnorm18-gap-decision-20261209.md`](../tasks/run-reports/p5-jnorm18-gap-decision-20261209.md) · Utc APPLY `2026-12-09T18:28:04Z` · P6 close `2026-12-09T18:31:11Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override CAPY-JNORM-18 Dec-09 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000145-20261209-capy-jnorm-18-attrs-jsonb-to-attribute-rows` · active pointer unchanged Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live backfill/DROP `attrs` Pass / REQ-16 Done
- **Story lifecycle DONE (P8):** after local feat/test/docs commit trio · pointer **pkg-000145** unchanged · pipeline/bullrun SSOT uncommitted per P8 fence

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for F-READ-01 · F-WRITE-01 · F-DOC-01 · F-TEST-01 · F-INFO-01 · F-INFO-02 | **yes** (plan L891–900) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t09 · t10 · t11) |
| follow_up | **none** (complete) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ P5_DISPOSITION_INCOMPLETE

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-READ-01 | Med | **TASKED** → t09 | **CLOSED** | **CLOSED** | `fetchEntryAttrsMapsForKind` `journalEntryAttrs.js` L130–158 · `_listPayloads` hydrate L258–289 `PostgresJournalStore.js` · test L259+ list e2e |
| F-WRITE-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | `upsertNormalized` `routeAttrsJsonbToRowTable` L321–347 · test L198–257 |
| F-DOC-01 | Low | **TASKED** → t10 | **CLOSED** | **CLOSED** | backlog source Done · AC `[x]` · §Verified L15–19 · P4/P6 refs |
| F-TEST-01 | Low | **TASKED** → t11 | **CLOSED** | **CLOSED** | debt backfill test L177+ · list hydrate + upsert tests · grep **9 passing** (VAL `2026-12-09T18:32:31Z`) |
| F-INFO-01 | Info | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (unchanged) | VAL JNORM-18 grep only |
| F-INFO-02 | Info | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (historical gate vs P4; P6 closed AC-AT-05 e2e) | non-actionable |

**t09 acceptance:** [`acceptance-verification-task-scr-capybara-t09-pg-read-list-hydrate-attr-rows-and-upsert-align.md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows/task-scr-capybara-t09-pg-read-list-hydrate-attr-rows-and-upsert-align/acceptance-verification-task-scr-capybara-t09-pg-read-list-hydrate-attr-rows-and-upsert-align.md) — PASS · `2026-12-09T18:31:05Z` · **Confirmed on disk**

**t10 acceptance:** [`acceptance-verification-task-scr-capybara-t10-audit-ssot-backlog-index-sync.md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows/task-scr-capybara-t10-audit-ssot-backlog-index-sync/acceptance-verification-task-scr-capybara-t10-audit-ssot-backlog-index-sync.md) — PASS · `2026-12-09T18:31:08Z` · **Confirmed on disk**

**t11 acceptance:** [`acceptance-verification-task-scr-capybara-t11-soft-store-attrs-roundtrip-and-backfill-kinds.md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows/task-scr-capybara-t11-soft-store-attrs-roundtrip-and-backfill-kinds/acceptance-verification-task-scr-capybara-t11-soft-store-attrs-roundtrip-and-backfill-kinds.md) — PASS · `2026-12-09T18:31:11Z` · **Confirmed on disk**

### Note (non-actionable)

- Backfill unit covers **activity** + **debt** kinds; **advance** kind not an isolated test case — outside F-TEST-01 closure scope after list/upsert e2e added · **not** OPEN TASKED.

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-AT-01…04 · 06 | P4 audit facts · P6 paths unchanged | Pass Soft≠Live |
| AC-AT-05 e2e (post-P6) | `_listPayloads` + `fetchEntryAttrsMapsForKind` · test list hydrate | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-09T18:23:44Z` | Pass Soft≠Live |
| Soft unit | `npm test -- --grep JNORM-18` → **9 passing** (VAL `2026-12-09T18:32:31Z`) | Pass Soft≠Live |
| Live backfill / DROP `attrs` Done | residual · gate OPEN | Residual OK · ≠ invent |
| ≠ REQ-16 Done | gate · residual | Pass Soft≠Live |

**Product AC/DoD (gate):** **yes** (VAL code-first post-P6)  
**OPEN actionable gap-list:** **empty**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — **OP marks after P8**

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** (F-INFO-01 · F-INFO-02) |

OPEN invent product Med+ = **0** (F-READ-01 **CLOSED**).

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-READ-01 · F-WRITE-01 · F-DOC-01 · F-TEST-01 **CLOSED** on disk via P6 **t09** / **t10** / **t11**); **WAIVED recorded** for F-INFO-01 · F-INFO-02.

**Stop-rule:** `$priorReaudit` unset → WAVE_STALLED_NO_DELTA **not applicable**.

## Handoff

- P4 FAIL (F-READ-01) **superseded** for gap wave by P6 close; product AC-AT-05 e2e **verified** this pass
- Gap wave closed · OPEN TASKED empty
- Residual OOS: Live PG backfill `--apply` · Live DDL DROP `attrs` · JNORM-17 strip row-table refinement · ≠ invent REQ-16 Done invent
- **Next:** OP flip / next story intake · tip **pkg-000145** immutable until OP command Soft≠Live