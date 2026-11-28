# P4 Audit — STORY-SCR-CAPY-JCUT-01 (Store-first journal read + filtered list)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-01-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md) · pipeline twin Present
- **Pkg tip:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list/story-acceptance-gate-STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md) → P3 **PASS Soft** `2026-11-28T09:40:48Z` · OPEN TASKED=0 · npm **650** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · no invent Live Pass / REQ-14 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| Filtered list mode+child · debt/advance/daily store-first · Soft coexistence · Soft unit · t01–t05 | story §Acceptance Criteria |
| OOS | Host/CLI/MCP inject (JCUT-02) · NDJSON import (JCUT-03) · RLS (JCUT-04) · Live evidence (JCUT-05) · REQ-15 |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| Filtered list API Present Soft for debt/advance/activity by mode + child | `packages/core/src/journals/journalListFilter.js` · `MemoryJournalStore.js` / `PostgresJournalStore.js` `list*Payloads(filter)` · Soft residual: Postgres `_listPayloads` `select('*')` then in-process filter · unit t01 | **Pass** |
| With store inject Soft: debt / advance / daily reads store payloads | `DebtLedgerAction.js` `eventsFor` → `listDebtPayloads` · `AdvanceLedgerAction.js` → `listAdvancePayloads` · `ndjsonLogReader.js` `actualByDayFromJournal` / `readLastLogDate` · `reconcileEngine.js` passes `journalStore` · unit t02–t04 | **Pass** |
| Without store: file Soft coexistence unchanged | `eventsFor` / ndjson readers file branch · unit t05 (`journalStore === null`) | **Pass** |
| Soft unit green Soft≠Live ≠ invent REQ-14 Done / Live Pass | `tests/unit/jcut01-store-first-journal-read-filtered-list.test.js` Present · honesty note → JCUT-05 · gate npm **650** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Live Pass Absent (expected residual → JCUT-05) | No `docs/manuals/evidence/*jcut*` · story/gate Soft residual · Soft≠Live locks | **Confirm Residual** |
| Host/CLI/MCP `journalStore` inject Absent → JCUT-02 | Grep `host/` · `scripts/lib/capybara/` · no `journalStore` / `PostgresJournalStore` | **Confirm Absent** Soft residual |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS**

**Residual / Pass disposition:** Live Pass = **Absent** → expected residual for **JCUT-05**. Soft gate **PASS**. Host inject Absent → **JCUT-02**. ≠ invent Live Pass / REQ-14 Done.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-JCUT-01 | 🟢 Done Soft · gate PASS Soft · Soft residual | **Confirm Done Soft** · Soft≠Live · Live→JCUT-05 |
| t01 filtered-list-api-mode-child | 🟢 Done Soft | **Confirm Done Soft** |
| t02 debt-ledger-store-first-read | 🟢 Done Soft | **Confirm Done Soft** |
| t03 advance-ledger-store-first-read | 🟢 Done Soft | **Confirm Done Soft** |
| t04 daily-reader-store-first-projection | 🟢 Done Soft | **Confirm Done Soft** |
| t05 soft-unit-store-first-coexistence | 🟢 Done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live Pass **Absent** — expected residual for **JCUT-05** | Live evidence path under JCUT-05; do not invent Pass here |
| F-RES-02 | Host/CLI/MCP `journalStore` inject **Absent** | JCUT-02 compose inject Soft |
| F-RES-03 | Postgres list filter after `select('*')` Soft MVP (not pushdown) | Documented Soft residual; later pushdown only if OP unlocks |
| F-INFO-01 | Soft≠Live: Soft unit / npm ≠ invent REQ-14 Done / Live Pass | OP Accept only via Live + process |
| F-INFO-02 | npm **650** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / JCUT Pass evidence stub | **None** |
| Soft claims REQ-14 Done / Phase 3 Done | **None** |
| Store Present but readers ignore store (debt/advance/daily) | **None** Soft |
| Soft coexistence broken when store Absent | **None** Soft (file branch Present) |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Soft residual (Live→JCUT-05 · inject→JCUT-02) · Soft≠Live · may P7 skip / Done Soft / next story per OP (VAL does not advance).
- No invent Live Pass / REQ-14 Done.
