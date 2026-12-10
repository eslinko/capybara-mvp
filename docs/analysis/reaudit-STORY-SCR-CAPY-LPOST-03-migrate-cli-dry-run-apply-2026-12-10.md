# P7 Re-audit — STORY-SCR-CAPY-LPOST-03 (Сухой прогон и запись переноса)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc
- **UTC run:** 2026-12-10T16:48:35Z
- **builder_project:** capybara
- **run_mode:** `capylpost03_dec10_audit_followup` (P6 closed `2026-12-10T16:47:41Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply-2026-12-10.md`](./audit-STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply-2026-12-10.md)
- **P5 SSOT:** [`p5-lpost03-gap-decision-20261210.md`](../tasks/run-reports/p5-lpost03-gap-decision-20261210.md) · Utc APPLY `2026-12-10T16:45:36Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-03 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000148-20261210-capy-lpost-03-migrate-cli-dry-run-apply` · pointer unchanged Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live migrate Pass / REQ-17 Done / DROP · ≠ mark story lifecycle DONE (OP P8 only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (5 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t07–t10) |
| follow_up | **none** (complete) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ P5_DISPOSITION_INCOMPLETE

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-CLI-01 | Med | **TASKED** → t07 | **CLOSED** | **CLOSED** | `migrate-ledger-from-json.js` L108–114 optional client on dry-run · `includePayload` when client · test t07 · stderr when no env |
| F-CLI-02 | Med | **TASKED** → t08 | **CLOSED** | **CLOSED** | `countMergedEventsWithPosting` `ledgerMigrateApply.js` L335–366 · runner L63–71 · test t08 |
| F-DOC-01 | Low | **TASKED** → t10 | **CLOSED** | **CLOSED** | backlog Done · AC `[x]` · INDEX L13 · gate `2026-12-10T16:47:41Z` |
| F-TEST-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | test t09 bogus type · `ok:false` · no apply |
| F-INFO-01 | Info | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (unchanged) | No Live PG apply in CI · residual doc |

**P6 run-summary:** [`run-summary-20261210-1647-capy-lpost-03-audit-followup.md`](../tasks/run-reports/run-summary-20261210-1647-capy-lpost-03-audit-followup.md) — **Confirmed on disk**

```bash
cd capybara && npm test -- --grep LPOST-03
# 8 passing @ 2026-12-10T16:48:35Z
```

### Note (non-actionable · documented)

- Dry-run **without** `SUPABASE_URL`+key: CLI stderr «NDJSON files only» (`migrate-ledger-from-json.js` L111–113) — operator must set env for full payload merge; **not** OPEN TASKED (t07 scope = read-only merge when client Present).

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-03a–d | mapper runner + CLI + **8** tests | Pass Soft≠Live |
| Gate PASS | gate `2026-12-10T16:47:41Z` | Pass Soft≠Live |
| Live `--apply` PG | residual · not run VAL | Residual OK · ≠ invent |
| `--drop-old` / REQ §8 import | unchanged OOS guards | Pass Soft≠Live |

**Product AC/DoD (gate):** **yes**  
**VAL code-backed AC (post-P6):** **yes**  
**OPEN actionable gap-list:** **empty**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — **OP marks after P8**

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **1** (F-INFO-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-CLI-01/02 · F-DOC-01 · F-TEST-01 **CLOSED** on disk via P6 **t07–t10**); **WAIVED recorded** for F-INFO-01.

**Stop-rule:** `$priorReaudit` unset → WAVE_STALLED_NO_DELTA **not applicable**.

## Handoff

- Gap wave closed · OPEN TASKED empty
- Residual OOS: Live Supabase `--apply` · REQ-17 lifecycle · `--drop-old` LPOST-06
- **Next:** await **OP P8** (VAL does not advance phase · ≠ mark story DONE) · tip **pkg-000148** immutable until OP flip Soft≠Live