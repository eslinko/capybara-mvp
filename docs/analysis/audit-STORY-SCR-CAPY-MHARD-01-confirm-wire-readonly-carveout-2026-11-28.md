# P4 Audit — STORY-SCR-CAPY-MHARD-01 (Confirm Phase A/B wire + read-only carve-out)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MHARD-01-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md) · backlog twin (Verified stale pre-fix — F-INFO-01)
- **Pkg tip:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout/story-acceptance-gate-STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md) → P3 **PASS Soft** `2026-11-28T10:24:33Z` · OPEN TASKED=0 · npm **674** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · Live Pass Absent → **MHARD-04** residual OK
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-H01 Phase A wire · AC-H02 mutating schemas + Phase B Soft · AC-H03 read-only carve-out · preview U2 · t01–t05 | story §Acceptance Criteria / gate |
| OOS | Durable confirm invent · MHARD-02/03 · Live evidence (MHARD-04) · invent REQ-15 Done |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-H01 Soft Phase A exposes `needs_confirm` + `confirm_token` + preview (U2) | `host/mcp/mcpHttp.js` Phase A top-level Soft · `buildPhaseAPreview` · unit t02/t05 Soft | **Pass** |
| AC-H02 Soft Mutating schemas declare token; Phase B consume Soft | `toolRegistry.js` `CONFIRM_TOKEN_ARGS` on mutators Soft · `executeFamilyAction` Phase B Soft · unit t03/t05 Soft | **Pass** |
| AC-H03 Soft `debt.summary`/`show` (+ advance twins) without token → result Soft | `actionNeedsConfirmToken` carve-out Soft · read-only schemas omit token Soft · unit t01/t04 Soft | **Pass** |
| Soft unit green Soft≠Live ≠ invent REQ-15 Done Soft | `tests/unit/mhard01-confirm-wire-readonly-carveout.test.js` · gate npm **674** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Live Pass Absent → MHARD-04 residual OK | Gate Soft residual · pipeline Soft · no invent Live Pass Soft | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS Soft**

**Residual / Pass disposition:** Live Pass = **Absent Soft** → expected residual for **MHARD-04**. Soft gate **PASS Soft**. ≠ invent Live Pass / REQ-15 Done Soft alone.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MHARD-01 | 🟢 Done Soft · gate PASS Soft | **Confirm Done Soft** Soft≠Live · Live→MHARD-04 |
| t01 carveout-debtop-advanceop | done Soft | **Confirm Done Soft** |
| t02 mcphttp-phase-a-toplevel-fields | done Soft | **Confirm Done Soft** |
| t03 mutating-schemas-confirm-token | done Soft | **Confirm Done Soft** |
| t04 preview-u2-trim | done Soft | **Confirm Done Soft** |
| t05 soft-units-phase-ab-readonly | done Soft | **Confirm Done Soft** |
| Incomplete TASKED | — | **0** |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN TASKED)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-RES-01 | Live Pass **Absent Soft** — expected residual for **MHARD-04** | Live MCP confirm evidence under MHARD-04; do not invent Pass here |
| F-INFO-01 | Backlog §Verified still describes pre-fix drop/all-action-6-true Soft — **stale** vs Soft Present code + pipeline Soft | OP sync backlog Verified Soft |
| F-INFO-02 | Soft≠Live: Soft unit / Soft wire ≠ invent REQ-15 Done / Phase 4 Done Soft alone | OP Accept only with Live + process |
| F-INFO-03 | npm **674** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| mcpHttp drops Phase A confirm fields Soft | **None Soft** — top-level Present Soft |
| Read-only schemas still require confirm_token Soft | **None Soft** — omit Soft |
| Preview dumps full `isolatedEnv` Soft to client Soft | **None Soft** — U2 `argsLite` Soft |
| Invent Live Pass / REQ-15 Done Soft | **None Soft** |

---

## 4. Next label only

- OP: P4 **PASS Soft** · OPEN=0 · Soft residual (Live→MHARD-04) · Soft≠Live · may P7 skip / Done Soft / next story per OP (VAL does not advance).
- No invent Live Pass / REQ-15 Done Soft alone.
