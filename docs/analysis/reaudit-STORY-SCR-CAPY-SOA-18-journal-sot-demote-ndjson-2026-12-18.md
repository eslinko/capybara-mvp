# P7 Re-audit — STORY-SCR-CAPY-SOA-18 (`journal-sot-demote-ndjson`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-18T10:24:41Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `wave-20261218-capy-soa18-p5-gap` (P6 closed `2026-12-18T10:23:46Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md`](./audit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md)
- **P5 SSOT:** [`p5-soa18-gap-decision-20261218.md`](../tasks/run-reports/p5-soa18-gap-decision-20261218.md) · Utc APPLY `2026-12-18T10:22:49Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-18 P5 gap (`run_mode=wave-20261218-capy-soa18-p5-gap`)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000183-20261218-capy-soa-18-journal-sot-demote-ndjson` · immutable pointer · **pkg-000184** `activation: none`
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-21 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (F-COV-01 · F-DOC-01 · F-ARCH-01 · F-INFO-01 + SSOT t08) |
| P6 claimed CLOSED for TASKED gaps | **partial** (t06 · t08 ok · **t07 fails verify**) |
| follow_up | F-ARCH-01 → SOA-19+ optional (WAIVED) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-COV-01 | OPEN | **CLOSED** | orch smoke L108–162 · writer L164–175 |
| F-DOC-01 | OPEN | **OPEN** | JSDoc L222 still contains token `appendFile` · test L76–84 **fails** |
| F-ARCH-01 | OPEN → P5 WAIVED | **WAIVED** (valid) | OOS `appendDailyPaymentsLog` · follow_up SOA-19+ |
| F-INFO-01 | Info → P5 WAIVED | **WAIVED** (valid) | info-nonblocking |
| (SSOT t08) | — | **CLOSED** | pipeline/bullrun post-P4/P6 on disk |

→ **≠** `WAVE_STALLED_NO_DELTA` (F-COV-01 closed; F-DOC-01 regress vs P6 claim)

**Actionable gap wave:** **не complete** — F-DOC-01 **OPEN** · incomplete TASKED **t07**

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-18"
# 10 passing · 1 failing @ 2026-12-18T10:24:41Z
# FAIL: appendTypedLedgerEntries JSDoc aligned to H3 (t07 / F-DOC-01)
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | `soa18-…-soft.test.js` L108–175 · **10** pass (excl. t07 fail) |
| F-DOC-01 | Low | **TASKED** → t07 | **CLOSED** | **OPEN** | `ndjsonLogWriter.js` L221–223 · test L83 `not.include('appendFile')` **fails** |
| F-ARCH-01 | Low | **WAIVED** | — | **WAIVED** (valid) | OOS bank-core path |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (valid) | CI residual |
| SSOT | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | backlog/pipeline/bullrun P6 sync |

**P6 run-summary:** [`run-summary-20261218-1023-capy-soa-18-p5-gap.md`](../tasks/run-reports/run-summary-20261218-1023-capy-soa-18-p5-gap.md) — **10 passing claim not reproduced** VAL P7 (1 failing)

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H03 runtime demotion | sweep/charge assert · `appendTypedLedgerEntries` body · **9/10** soft pass | Pass Soft≠Live (product code) |
| Product gate on disk | PASS `2026-12-18T10:20:37Z` retained | Pass Soft≠Live |
| Live Pass / REQ-21 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **F-DOC-01** (1)  
**WAIVED recorded:** **F-ARCH-01** · **F-INFO-01**  
**REQ-21 Accept / story lifecycle DONE:** **not asserted**

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **1** | **1** (t07 / F-DOC-01) | **2** |

OPEN invent product Med+ = **0**.

**Wave complete:** **no**

## Verdict

**P7 FAIL** Soft≠Live · gap wave **incomplete** · OPEN **F-DOC-01** · await **P6 fix / P7 re-run** · ≠ invent story lifecycle DONE

### Finding (actionable)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | JSDoc L222 mentions `` `appendFile` `` (negation); grep test t07 forbids substring | Rephrase JSDoc without `appendFile` token or align test scope to runtime body only |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — P7 FAIL · §SOA-18 t06–t08 · OPEN F-DOC-01