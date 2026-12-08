# P4 Audit — STORY-SCR-CAPY-JCUT-06 (Postgres journal list pagination)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **wave re-entry** `2026-12-08`
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:02:15Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)
- **Pkg tip:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination` · `--verify` ok 4 paths (VAL `2026-12-08T17:02:15Z`)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md` — PASS Soft≠Live · `2026-12-08T17:01:27Z` · P3 re-entry Soft≠Live
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1701-capy-jcut-06-postgres-list-pagination.md`
- **Prior audit (historical):** [`audit-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination-2026-12-01.md`](./audit-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination-2026-12-01.md) · P6 F-DOC-01 CLOSED `2026-12-01` Soft≠Live
- Soft≠Live: Soft pagination Present ≠ invent Live Pass / REQ-14 Done Soft≠Live · Live residual → JCUT-05 Soft≠Live

## Scope

Paginate `PostgresJournalStore._listPayloads` via PostgREST `.range` (≤1000) Soft≠Live · Soft unit >1000 rows Soft≠Live · truncate-baseline honesty Soft≠Live · Soft≠Live Live redeploy proof OOS invent Soft≠Live. OOS Soft≠Live: server-side filter pushdown Soft≠Live · invent Live Pass / REQ-14 Done Soft≠Live · Live Tristan remediation Soft≠Live.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC: `.range` page loop until short page Soft≠Live | `PostgresJournalStore.js` Soft≠Live `_listPayloads` Soft≠Live L215–237 Soft≠Live · `LIST_PAGE_SIZE=1000` Soft≠Live L458 Soft≠Live | Pass Soft≠Live |
| AC: debt/advance/activity use `_listPayloads` Soft≠Live | `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` Soft≠Live L181–204 Soft≠Live | Pass Soft≠Live |
| AC: Soft unit >1000 → full list Soft≠Live | `jcut06-postgres-list-pagination.test.js` Soft≠Live L73–95 Soft≠Live · L98–139 Soft≠Live | Pass Soft≠Live |
| AC: truncate baseline ≠ paged honesty Soft≠Live | same test Soft≠Live L142–174 Soft≠Live | Pass Soft≠Live |
| AC: Soft≠Live residual pointer Soft≠Live | test t04 Soft≠Live L177–186 Soft≠Live · gate OPEN residual Soft≠Live | Pass Soft≠Live |
| Post-JNORM-11 projection seam Soft≠Live | `_listPayloads` Soft≠Live L243–244 Soft≠Live `payloadPreferNormalizedColumns(row)` Soft≠Live — pagination fetch ≠ columns-primary shape Soft≠Live (story Verified SSOT Soft≠Live) | Pass Soft≠Live · no regression Soft≠Live |
| Soft unit VAL re-run Soft≠Live | `npm test -- --grep JCUT-06` → **4 passing** Soft≠Live (VAL `2026-12-08T17:02:15Z`) Soft≠Live | Pass Soft≠Live |
| Gate PASS re-entry Soft≠Live | gate table Soft≠Live · `2026-12-08T17:01:27Z` Soft≠Live | Pass Soft≠Live |
| Run-summary Present Soft≠Live | run-summary-20261208-1701 Soft≠Live npm **747** / JCUT-06 **4** Soft≠Live | Pass Soft≠Live |
| Live Pass / REQ-14 Done Soft≠Live | Gate OPEN Soft≠Live · run-summary residual Soft≠Live | Residual OK Soft≠Live → JCUT-05 Soft≠Live |
| ≠ invent Live Pass Soft≠Live | Story Meta Soft≠Live · gate Soft≠Live · unit t04 Soft≠Live | Pass Soft≠Live |

OPEN invent product code (Crit/High/Med) = **0**.

**Verdict: PASS Soft≠Live** (wave `2026-12-08` re-entry Confirm Soft≠Live)

## Findings counts

Crit 0 · High 0 · Med 0 · Low 2 · Info 1

### Gaps (≠ invent Live Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | `$bullrun` §JCUT-06 body Soft≠Live still **Todo / rolled back / await P3** Soft≠Live while pipeline story **Done Soft≠Live** `2026-12-08T17:01:27Z` Soft≠Live · epic row «JCUT-06 Todo» Soft≠Live | TASKED Soft≠Live bullrun+epic sync Soft≠Live (t05 pattern / new housekeeping) Soft≠Live **or** WAIVE Soft≠Live `working-doc` Soft≠Live if SSOT = pipeline+this audit Soft≠Live |
| F-DOC-02 | Low | Backlog story Soft≠Live [`backlog-stories/…/STORY-SCR-CAPY-JCUT-06-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) Soft≠Live still **Todo** Soft≠Live · AC checkboxes open Soft≠Live vs pipeline Done Soft≠Live | TASKED Soft≠Live backlog Verified/AC sync Soft≠Live **or** WAIVE Soft≠Live backlog snapshot Soft≠Live |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live Pass / Railway redeploy / Tristan `payout.daily` remediation **Absent** Soft≠Live → JCUT-05 / OP Live Soft≠Live
- Filter after full-table page fetch Soft≠Live (no server-side `.eq` pushdown) Soft≠Live — story OOS Soft≠Live
- t01 page-loop Soft≠Live: no standalone unit title «t01» Soft≠Live — covered by implementation + t02/t03 Soft≠Live

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 747 Soft≠Live not re-run in VAL Soft≠Live (JCUT-06 grep only) Soft≠Live | Non-blocking Soft≠Live |

## Bullrun touchpoints (P4 · актуализация vs `$bullrun`)

Verified against `capybara/docs/tasks/bullrun-launch-index.md` Soft≠Live · `wave-20261208-capy-jcut06-mcp-mhard.md` Soft≠Live:

| Key | Bullrun on-disk (pre-audit) | VAL audit status |
|-----|----------------------------|------------------|
| STORY-SCR-CAPY-JCUT-06 | 🔵 Todo Soft≠Live · rolled back Soft≠Live | **Confirm 🟢 Done Soft≠Live** · `2026-12-08T17:01:27Z` Soft≠Live · **P4 this file Soft≠Live** |
| GATE | PASS Soft≠Live (pipeline) Soft≠Live · bullrun stale Soft≠Live | **Confirmed Soft≠Live** · `2026-12-08T17:01:27Z` Soft≠Live |
| t01 page-range-list-payloads | done · P4 Confirm (body stale Todo) Soft≠Live | **Confirmed Done Soft≠Live** · `.range` loop Soft≠Live |
| t02 soft-unit-pagination-gt-1000 | done · P4 Confirm Soft≠Live | **Confirmed Done Soft≠Live** · unit t02 Soft≠Live |
| t03 soft-truncate-baseline-honesty | done · P4 Confirm Soft≠Live | **Confirmed Done Soft≠Live** · unit t03 Soft≠Live |
| t04 soft-ne-live-redeploy-pointer | done · P4 Confirm Soft≠Live | **Confirmed Done Soft≠Live** · unit t04 Soft≠Live |
| t05 bullrun-jcut06-ssot-sync | done · P6 prior CLOSED Soft≠Live | **Historical CLOSED Soft≠Live** · **re-drifts** F-DOC-01 Soft≠Live (Dec-08 wave) Soft≠Live |
| EPIC-SCR-CAPY-JCUT row | JCUT-06 Todo Soft≠Live | **Stale** → **Done Soft Soft≠Live** (auditor) Soft≠Live |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story Done Soft≠Live holds Soft≠Live
- Low OPEN for OP P5 Soft≠Live: F-DOC-01 Soft≠Live · F-DOC-02 Soft≠Live
- Live residual Outside Soft≠Live → JCUT-05 Soft≠Live · ≠ invent Live Pass Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000122** Soft≠Live · prior audit `2026-12-01` remains historical Soft≠Live