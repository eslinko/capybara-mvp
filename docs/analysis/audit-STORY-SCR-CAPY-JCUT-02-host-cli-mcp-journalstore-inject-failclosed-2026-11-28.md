# P4 Audit — STORY-SCR-CAPY-JCUT-02 (Host/CLI/MCP journalStore inject + FailClosed)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-JCUT-02-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md) · backlog twin (Verified stale — see F-INFO-01)
- **Pkg tip:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/story-acceptance-gate-STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md) → P3 **PASS Soft** `2026-11-28T09:52:46Z` · OPEN TASKED=0 · npm **655** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · no invent Live Pass / REQ-14 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-J02 host+CLI+MCP inject · FailClosed prod · AC-J03 store→NDJSON not primary · Soft unit · t01–t05 | story §Acceptance Criteria |
| OOS | Import · RLS bodies · REQ-15 · invent Bearer durable · invent Live Pass |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-J02 host compose: same Auth client → `PostgresJournalStore`; FailClosed when durable Absent | `host/authHttp.js` `createAuthRuntime` → `resolveJournalStore` · `packages/core/src/journals/composeJournalStore.js` · `FailClosedJournalStore.js` `EJOURNAL_STORE_REQUIRED` · unit t01/t04 | **Pass** |
| AC-J02 CLI Actions 2/6/7 receive `journalStore` | `CapybaraRouter.js` `initialize` → `resolveJournalStoreFromEnv` · `actions/index.js` passes `this.router.journalStore` into Daily/Debt/Advance · unit t02 Soft | **Pass** |
| AC-J02 MCP `actionInvoker` Debt/Daily/Advance + store | `host/mcp/actionInvoker.js` `createFamilyActionInstance` · `mcpHttp.js` runtime `journalStore` · unit t03 Soft | **Pass** |
| AC-J03 store Present → NDJSON not primary for new writes Soft | `ndjsonLogWriter.js` `appendTypedLedgerEntries` store branch skips file · `debtWriter.js` / `advanceWriter.js` store-first Soft | **Pass** |
| Soft unit compose/inject Soft≠Live ≠ Live Pass | `tests/unit/jcut02-host-cli-mcp-journalstore-inject-failclosed.test.js` · honesty → JCUT-05 · gate npm **655** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Live Pass Absent (expected residual → JCUT-05) | No JCUT Live Pass evidence under `docs/manuals/evidence/` · gate Soft residual | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS**

**Residual / Pass disposition:** Live Pass = **Absent** → expected residual for **JCUT-05**. Soft gate **PASS**. ≠ invent Live Pass / REQ-14 Done.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-JCUT-02 | 🟢 Done Soft · gate PASS Soft · Soft residual | **Confirm Done Soft** · Soft≠Live · Live→JCUT-05 |
| t01 host-compose-journalstore | 🟢 Done Soft | **Confirm Done Soft** |
| t02 cli-action-bootstrap-inject | 🟢 Done Soft | **Confirm Done Soft** |
| t03 mcp-actioninvoker-inject | 🟢 Done Soft | **Confirm Done Soft** |
| t04 failclosed-prod-no-store | 🟢 Done Soft | **Confirm Done Soft** |
| t05 soft-unit-inject-failclosed | 🟢 Done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live Pass **Absent** — expected residual for **JCUT-05** | Live evidence under JCUT-05; do not invent Pass here |
| F-INFO-01 | Backlog twin §Verified still claims `journalStore` in `host/` **Absent** — **stale** vs Soft Present code + pipeline story | OP sync backlog Verified to match pipeline Soft Present (VAL does not rewrite backlog this fence beyond bullrun) |
| F-INFO-02 | Soft≠Live: Soft unit / npm ≠ invent REQ-14 Done / Live Pass | OP Accept only via Live + process |
| F-INFO-03 | npm **655** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / JCUT Pass evidence stub | **None** |
| Soft claims REQ-14 Done | **None** (gate/pipeline Soft residual) |
| Durable path without store silent file SoT | **None Soft** — FailClosed throws `EJOURNAL_STORE_REQUIRED` |
| MCP Actions 2/6/7 omit store when Present | **None Soft** — inject Present |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Soft residual (Live→JCUT-05) · Soft≠Live · may P7 skip / Done Soft / next story per OP (VAL does not advance).
- No invent Live Pass / REQ-14 Done.
