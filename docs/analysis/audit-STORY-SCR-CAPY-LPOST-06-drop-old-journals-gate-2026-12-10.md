# P4 Audit — STORY-SCR-CAPY-LPOST-06 (`--drop-old` / удаление трёх журналов)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T17:25:49Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate/STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate.md`
- **AC:** AC-LPOST-06a–d · REQ-17 §7 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000151-20261210-capy-lpost-06-drop-old-journals-gate` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate.md` — PASS Soft≠Live · `2026-12-10T17:24:36Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1724-capy-lpost-06-drop-old-journals-gate.md`
- Soft≠Live: Live PG DROP ≠ invent Pass · REQ-17 Done ≠ invent · RPC deploy Absent

## Scope

CLI `--drop-old` в `migrate-ledger-from-json.js` · `ledgerMigrateDropOld.js` gates + SQL · RPC `lpost06_drop_legacy_journal_tables`. OOS: Live Supabase DROP · удаление view.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-06
# 7 passing @ 2026-12-10T17:25:49Z
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-06a refuse while action-write names legacy | `collectActionWriteSeamLegacyHits()` — `ledgerWriterFromJournalPayload.js` + `appendActivity`/`appendDebt`/`appendAdvance` bodies only (`ledgerMigrateDropOld.js` L41–62) · test empty hits | Pass **narrow** (LPOST-04 append seam) Soft≠Live |
| AC-LPOST-06a **list/upsert** still names legacy | `PostgresJournalStore.js` L15–21 `LEGACY_JOURNAL_TABLES` · `upsertNormalized` L350–402 · **not** in drop-old scan · test L130–144 documents | **Residual** · gate allows DROP |
| AC-LPOST-06b refuse while view references legacy | `assertChildLedgerViewClearOfLegacyNames` · negative test t02 | Pass Soft≠Live |
| AC-LPOST-06b effective view source | `readRepoEffectiveChildLedgerViewSql()` — **repo** `lpost05_v_child_ledger_columns` migration, not `pg_get_viewdef` (L115–133, L176–177) | Pass repo-intent · Live drift residual |
| AC-LPOST-06c DROP three tables + REQ phrase | `buildDropLegacyJournalsSql` L101–108 · RPC migration `20261210180000_lpost06_drop_legacy_journals_rpc.sql` L10–14 · memory test t03 | Pass Soft≠Live |
| AC-LPOST-06c protected objects | SQL excludes memberships/posting/view · memory `protectedPresent` | Pass Soft≠Live |
| AC-LPOST-06d `--apply` no DROP | `ledgerMigrateApply.js` grep · test t04 | Pass Soft≠Live |
| CLI standalone `--drop-old` | `migrate-ledger-from-json.js` L77–88, L109–127 · env fail-closed exit 2 | Pass Soft≠Live |
| Live RPC / PG DROP | not run VAL | Residual OK · ≠ invent |

**OPEN invent product code (Crit/High/Med) = 1**

**Verdict: FAIL Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-10T17:24:36Z`) Soft≠Live · **VAL code-backed AC:** **partial** — append-seam gate OK; **upsert/list** legacy table names remain unguarded vs REQ §7 L386 strict «код записи».

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **1** · Low **2** · Info **2**

### Gaps (product · Med+)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-GATE-06a | Med | `runLedgerDropOld` refuses only LPOST-04 **append** seam; `PostgresJournalStore.upsertNormalized*` / `list*Payloads` still target `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` — `--drop-old` can succeed while remigrate/list write paths remain · post-DROP runtime break | Extend gate to all store methods that `.from(legacy)` OR retire upsert before DROP; align REQ §7 wording vs story narrow scope in P5 |

### Gaps (doc / Soft · Low)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog §Verified L19 still «Скрипта с `--drop-old` нет» while AC `[x]` / P3 Done | SSOT §Verified sync |
| F-VIEW-01 | Low | View guard reads **disk** lpost05 migration, not Live catalog definition | P5 WAIVE with Soft≠Live note or add optional `pg_get_viewdef` when client Present |

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Live DROP requires RPC migration deploy + operator run · VAL did not execute | Expected Soft≠Live |
| F-INFO-02 | Info | Honesty test L130–144 records `LEGACY_JOURNAL_TABLES` residual | Documented on disk; ≠ CLOSED product risk |

## Regressions

- **None** on LPOST-03 `--apply` path (still no DROP).
- **Risk:** successful `--drop-old` with upsert/list legacy paths leaves broken remigrate/list until code retired (**F-GATE-06a**).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | VAL audit status |
|-----|------------------|
| STORY-SCR-CAPY-LPOST-06 | P3 Done confirmed · **P4 this file FAIL** · await **OP P5** |
| GATE | Disk **PASS** · VAL **partial** vs F-GATE-06a |
| t01–t06 | P3 Done on disk · **P4 gap** t01/t05 (append-only vs upsert) |

## Disposition readiness

- OPEN invent product Med+ = **1** → **FAIL** Soft≠Live
- Low OPEN: F-DOC-01 · F-VIEW-01
- **Next (VAL does not advance phase):** OP **P5** gap disposition LPOST-06 Soft≠Live