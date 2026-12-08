# P4 Audit — STORY-SCR-CAPY-JNORM-12 (Residual unbound activity bind)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T15:21:09Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md`
- **AC:** AC-RES-01 · AC-RES-02 · AC-RES-03 Soft≠Live
- **Pkg tip:** `pkg-000134-20261208-capy-jnorm-12-residual-unbound-activity-bind` · `--verify` ok 4 paths (VAL `2026-12-08T15:21:09Z`)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md` — PASS Soft≠Live · `2026-12-08T15:04:20Z` · Present Soft≠Live · Live Pass Absent Soft≠Live
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1504-capy-jnorm-12-residual-unbound-activity-bind.md`
- Soft≠Live: Soft classify/bind-or-accept/post-count Soft ≠ invent Live Pass / REQ-16 Done Soft≠Live · Live residual **743** Accept Soft≠Live

## Scope

G-RES-01 Soft≠Live: activity `gfl_reality` rows with `user_id IS NULL` outside NDJSON remigrate corpus Soft≠Live (historical snapshot **743** Soft≠Live). Strategy Soft≠Live: classify residual (mock OOS vs bindable via address/membership vs accept unbound) Soft≠Live + remediate bindable subset Soft≠Live **or** documented Accept with honesty Soft≠Live. OOS Soft≠Live: invent Live SQL/bind Pass Soft≠Live · DROP → JNORM-13 Soft≠Live · mock corpus remigrate Soft≠Live.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-RES-01 Soft classification counts Present Soft≠Live | `residualUnboundActivityBind.js` Soft≠Live `classifyResidualActivityInventory` Soft≠Live L146–177 Soft≠Live · `CLASS_*` Soft≠Live · reuse `resolveMembershipBindByAddress` Soft≠Live L107–108 Soft≠Live · Soft unit Soft≠Live AC-RES-01 test Soft≠Live | Pass Soft≠Live |
| AC-RES-02 Soft bind bindable via membership Soft≠Live | `bindOrAcceptResidualActivity` Soft≠Live L198–256 Soft≠Live · `journalStore.upsertNormalizedActivity` Soft≠Live L214–238 Soft≠Live · Soft unit Soft≠Live bind test Soft≠Live | Pass Soft≠Live |
| AC-RES-02 Soft Accept residual honesty Soft≠Live | `bindOrAcceptResidualActivity` Soft≠Live accept branch Soft≠Live L243–244 Soft≠Live · honesty string Soft≠Live L253–254 Soft≠Live · Soft unit Soft≠Live | Pass Soft≠Live |
| AC-RES-03 Soft post-count honesty Soft≠Live | `residualPostCountHonesty` Soft≠Live L280–298 Soft≠Live · `live_sql_pass: 'Absent'` Soft≠Live · snapshot **743** Soft≠Live in Soft unit Soft≠Live · Soft unit Soft≠Live | Pass Soft≠Live |
| Mock OOS classify Soft≠Live | `isMockOosResidual` Soft≠Live L31–44 Soft≠Live · Soft unit Soft≠Live `CLASS_MOCK_OOS` Soft≠Live | Pass Soft≠Live |
| Public export Soft≠Live | `packages/core/src/journals/index.js` Soft≠Live re-exports Soft≠Live classify/bind/honesty Soft≠Live | Pass Soft≠Live |
| Soft unit VAL re-run Soft≠Live | `npm test -- --grep JNORM-12` → **5 passing** Soft≠Live (VAL `2026-12-08T15:21:09Z`) Soft≠Live | Pass Soft≠Live |
| Gate PASS Soft≠Live Present Soft≠Live | Gate table AC-RES Soft≠Live · OPEN residual Live SQL Absent Soft≠Live | Pass Soft≠Live |
| Run-summary Present Soft≠Live | run-summary-20261208-1504 Soft≠Live npm **743** / JNORM-12 **5** Soft≠Live · residual **743** Accept Soft≠Live | Pass Soft≠Live |
| Historical **743** snapshot Soft≠Live | `run-summary-20261208-remigrate-journals-normalized-soft.md` Soft≠Live L53 Soft≠Live · L60 Soft≠Live | Pass Soft≠Live |
| Live SQL/bind Pass Absent Soft≠Live | Gate OPEN Soft≠Live · code `live_sql_pass: 'Absent'` Soft≠Live · run-summary Soft≠Live | Residual OK Soft≠Live |
| ≠ invent Live Pass / REQ-16 Done Soft≠Live | Story Meta Soft≠Live · gate Soft≠Live · run-summary Soft≠Live · honesty strings Soft≠Live | Pass Soft≠Live |

OPEN invent product code (Crit/High/Med) = **0**.

**Verdict: PASS Soft≠Live**

## Findings counts

Crit 0 · High 0 · Med 0 · Low 1 · Info 0

### Gaps (≠ invent Live Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | `jnorm-children-column-only-ledger-view-gaps-2026-12-08.md` Soft≠Live G-RES-01 Soft≠Live narrative Soft≠Live (§recommendations L291 Soft≠Live) still reads as undecided bind strategy Soft≠Live without Soft JNORM-12 Done Soft≠Live cross-link Soft≠Live | TASKED Soft≠Live annotate G-RES Soft closed Soft Soft≠Live + link this audit Soft≠Live **or** WAIVE Soft≠Live `working-doc` Soft≠Live |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live SQL classify/bind Pass Absent Soft≠Live · OP-gated Soft≠Live
- Live residual null-`user_id` activity gfl snapshot **743** Soft≠Live Accept Soft≠Live until OP Live Soft≠Live
- DROP column Soft≠Live Absent Soft≠Live → JNORM-13 Soft≠Live
- t01 name `residual-classify-sql` Soft≠Live implements Soft in-memory inventory Soft≠Live (task README OOS Live SQL Soft≠Live) — consistent Soft≠Live honesty Soft≠Live · not a product gap Soft≠Live

## Bullrun touchpoints (P4 · актуализация vs `$bullrun`)

Verified against `capybara/docs/tasks/bullrun-launch-index.md` Soft≠Live L5–8 Soft≠Live · L1239–1248 Soft≠Live + `wave-20261208-capy-jnorm08-13.md` Soft≠Live:

| Key | Bullrun / disk status | VAL audit status |
|-----|----------------------|------------------|
| STORY-SCR-CAPY-JNORM-12 | 🟢 Done Soft≠Live · `2026-12-08T15:04:20Z` Soft≠Live · tip pkg-000134 Soft≠Live · gate PASS Soft≠Live · Live Pass Absent Soft≠Live | **Confirmed Soft≠Live** · AC Soft PASS Soft≠Live · **P4 this file Soft≠Live** |
| GATE | ✅ PASS Soft≠Live · Present Soft≠Live · Live Pass Absent Soft≠Live | **Confirmed Soft≠Live** Soft≠Live |
| t01 residual-classify-sql | ✅ Done Soft≠Live | **Confirmed Soft≠Live** · `classifyResidualActivityInventory` Soft≠Live · AC-RES-01 Soft≠Live |
| t02 bind-or-accept-residual | ✅ Done Soft≠Live | **Confirmed Soft≠Live** · `bindOrAcceptResidualActivity` Soft≠Live · AC-RES-02 Soft≠Live |
| t03 post-count-honesty | ✅ Done Soft≠Live | **Confirmed Soft≠Live** · `residualPostCountHonesty` Soft≠Live · AC-RES-03 Soft≠Live |
| t04 story-acceptance-verification | ✅ Done Soft≠Live · gate PASS Soft≠Live | **Confirmed Soft≠Live** Soft≠Live |
| EPIC-SCR-CAPY-JNORM row | JNORM-01…12 Done Soft≠Live · JNORM-13 Todo Soft≠Live · tip pkg-000134 Soft≠Live | **Confirmed Soft≠Live** Soft≠Live |
| Актуальная точка | Was: await OP **P4** Soft≠Live | **P4 closed by this audit Soft≠Live** · next OP **P5** Soft≠Live |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story Done Soft≠Live holds Soft≠Live
- Low OPEN for OP P5 Soft≠Live: F-DOC-01 Soft≠Live (optional WAIVE working-doc Soft≠Live)
- Live residual Soft≠Live Outside Soft≠Live · ≠ invent Live Pass Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next:** OP P5 Soft≠Live · tip pkg-000134 Soft≠Live · ≠ invent Live Pass Soft≠Live · ≠ invent REQ-16 Done Soft≠Live