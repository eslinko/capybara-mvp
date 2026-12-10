# P7 Re-audit — STORY-SCR-CAPY-LPOST-06 (`--drop-old` / удаление трёх журналов)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-10T17:29:58Z
- **builder_project:** capybara
- **run_mode:** `capylpost06_dec10_audit_followup` (P6 closed `2026-12-10T17:29:03Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate-2026-12-10.md`](./audit-STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate-2026-12-10.md)
- **P5 SSOT:** [`p5-lpost06-gap-decision-20261210.md`](../tasks/run-reports/p5-lpost06-gap-decision-20261210.md) · Utc APPLY `2026-12-10T17:27:35Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-06 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000151-20261210-capy-lpost-06-drop-old-journals-gate` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live PG DROP / REQ-17 Done · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (5 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t07 · t08) |
| follow_up | **none** (complete) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-06
# 8 passing @ 2026-12-10T17:29:58Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-GATE-06a | Med | **TASKED** → t07 | **CLOSED** | **CLOSED** | `assertLegacyJournalStoreWriteGateClear` L104–113 · `runLedgerDropOld` L237 · `ELPOST_DROP_OLD_STORE_WRITE_REF` test L72–81 · upsert/update/`_append` detected while `TABLES = LEGACY_JOURNAL_TABLES` |
| F-DOC-01 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | backlog §Verified L19 Present · AC `[x]` · P6 timestamp meta |
| F-VIEW-01 | Low | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (unchanged) | repo lpost05 SQL guard · no Live `pg_get_viewdef` required Soft≠Live |
| F-INFO-01 | Info | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (unchanged) | Live RPC/deploy not run VAL |
| F-INFO-02 | Info | **WAIVED** `info-nonblocking` | WAIVED | **WAIVED** (unchanged) | superseded by t07 refuse test |

**P6 run-summary:** [`run-summary-20261210-1729-capy-lpost-06-audit-followup.md`](../tasks/run-reports/run-summary-20261210-1729-capy-lpost-06-audit-followup.md) — **Confirmed on disk**

### Note (residual · non-actionable)

- `list*Payloads` read paths still name legacy tables; **not** in write gate (read-only). `--drop-old` blocked until **write** paths retired — aligns P6 t07 scope.
- Full `runLedgerDropOld` **success** path not exercised in tests while store writes remain in repo (expected); DROP mechanics covered in t03 memory store.

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-06a refuse (append + store writes) | writer seam empty · store write gate **refuse** with upsert Present | Pass Soft≠Live |
| AC-LPOST-06b view legacy refuse | t02 | Pass Soft≠Live |
| AC-LPOST-06c DROP SQL + protected objects | `buildDropLegacyJournalsSql` · RPC · t03 | Pass Soft≠Live (gate blocks until writes clear) |
| AC-LPOST-06d apply no DROP | t04 | Pass Soft≠Live |
| Live PG DROP | not run VAL | Residual OK · ≠ invent |

**Product AC/DoD (gate on disk):** **yes** (`2026-12-10T17:24:36Z`) Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **3** (F-VIEW-01 · F-INFO-01 · F-INFO-02) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-GATE-06a · F-DOC-01 **CLOSED** via P6 **t07–t08**); **WAIVED recorded** for F-VIEW-01 · F-INFO-01/02.

**Stop-rule:** `$priorReaudit` unset → `WAVE_STALLED_NO_DELTA` **not applicable**.

## Handoff

- Gap wave **closed** · OPEN TASKED empty
- Residual: Live Supabase RPC DROP · retire `upsertNormalized` before operator `--drop-old` succeeds · `list*` read paths post-DROP
- **Next:** await **OP P8** (VAL does not advance phase · ≠ mark story DONE) · tip **pkg-000151** immutable until OP flip Soft≠Live