# P4 Audit — STORY-SCR-CAPY-MHARD-02 (Advance CatalogAlias + Soft stub retire)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MHARD-02-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md) · backlog twin (Verified stale pre-fix — F-INFO-01)
- **Pkg tip:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/story-acceptance-gate-STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md) → P3 **PASS Soft** `2026-11-28T10:35:38Z` · OPEN TASKED=0 · npm **678** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · Live Pass Absent → **MHARD-04** residual OK
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-H04 advance.* → family.journal Soft · AC-H05 PARENT_ONLY stubs retired Soft · Soft unit Soft≠Live · t01–t04 | story §Acceptance Criteria / gate |
| OOS | Confirm wire (MHARD-01) · money EMCP (MHARD-03) · invent CAPABILITIES.ADVANCE · invent Live Pass Soft |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-H04 Soft in-scope `advance.*` not solely `unmapped_capability` Soft | `catalogAliasSeed.js` seed Soft `advance.view\|create\|forgive\|settle_ops` → `FAMILY_JOURNAL` Soft · narrowed `isAdvanceUnmapped` Soft · `catalogAlias.js` seed-before-unmapped Soft · unit t01/t02 Soft · parent `decideWithCatalogAlias` allow Soft | **Pass** |
| AC-H05 Soft gate stubs retired from Action callable Soft | `mcpToolRegistry.js` `PARENT_ONLY_MCP_TOOLS = Object.freeze([])` Soft · `mcpHttp.js` loop no-op Soft · unit t03 Soft | **Pass** |
| Soft unit green Soft≠Live Soft | `tests/unit/mhard02-advance-alias-stub-retire.test.js` Soft · gate npm **678** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| ≠ invent `CAPABILITIES.ADVANCE` Soft | `capabilities.js` Soft · unit t01 Soft | **Pass Soft** |
| Live Pass Absent → MHARD-04 residual OK Soft | Gate Soft residual Soft · pipeline Soft | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS Soft**

**Residual / Pass disposition:** Live Pass = **Absent Soft** → expected residual for **MHARD-04**. Soft gate **PASS Soft**. ≠ invent Live Pass / REQ-15 Done Soft alone.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MHARD-02 | 🟢 Done Soft · gate PASS Soft | **Confirm Done Soft** Soft≠Live · Live→MHARD-04 Soft |
| t01 seed-advance-family-journal | done Soft | **Confirm Done Soft** |
| t02 narrow-is-advance-unmapped | done Soft | **Confirm Done Soft** |
| t03 retire-parent-only-mcp-stubs | done Soft | **Confirm Done Soft** |
| t04 soft-units-alias-stubs-absent | done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live Pass **Absent Soft** — expected residual for **MHARD-04** Soft | Live MCP evidence under MHARD-04 Soft; do not invent Pass Soft here Soft |
| F-INFO-01 | Backlog §Verified still describes pre-fix blanket `isAdvanceUnmapped` Soft + stubs Present Soft — **stale** vs Soft Present Soft code Soft | OP sync backlog Verified Soft |
| F-INFO-02 | Soft≠Live: Soft unit Soft ≠ invent REQ-15 Done Soft / Phase 4 Done Soft alone Soft | OP Accept only with Live Soft + process Soft |
| F-INFO-03 | npm **678** not re-executed this P4 Soft (Read/Glob fence Soft) Soft | Confirm via gate artifact Soft; OP may re-run `cd capybara && npm test` Soft |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Mapped `advance.view` still `unmapped_capability` Soft for parent Soft | **None Soft** — alias mapped Soft · decide allow Soft |
| Invent `CAPABILITIES.ADVANCE` Soft | **None Soft** |
| Soft stubs `debt.view`/`pool.view`/`family.invite_member` re-callable Soft | **None Soft** — empty freeze Soft |
| Invent Live Pass Soft | **None Soft** |

---

## 4. Next label only

- OP: P4 **PASS Soft** · OPEN=0 · Soft residual (Live→MHARD-04 Soft) · Soft≠Live · may P7 skip / Done Soft / next story Soft per OP Soft (VAL does not advance Soft).
- No invent Live Pass Soft / REQ-15 Done Soft alone Soft.
