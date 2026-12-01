# P4 Audit — STORY-SCR-CAPY-JCUT-06 (Postgres journal list pagination)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-12-01
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-06-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) · pipeline twin Present Soft
- **Pkg tip:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination` · pointer [`capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml)
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks **actualized in this report** (auditor); on-disk bullrun §JCUT-06 rows **stale Todo** → F-DOC-01
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) → P3 **PASS Soft Soft≠Live** `2026-12-01T15:28:04Z` · npm **687** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · **Live Pass Absent = expected residual** → JCUT-05 / OP Live · **do not invent Live Pass as OPEN invent-gap**
- **Правило:** findings only; no implementation; no P5/P8/phase advance.

---

## Scope

| Item | Anchor |
|------|--------|
| `_listPayloads` `.range` page loop · list* completeness Soft · Soft unit >1000 + filter · truncate honesty · Soft≠Live Live residual pointer t01–t04 | story §Acceptance Criteria / gate |
| OOS | Server-side `.eq` pushdown · rewrite `actualByDayFromJournal` · NDJSON re-import ops · invent Live Pass / REQ-14 Done Soft alone |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| `_listPayloads` pages via `.range` until short page Soft; `LIST_PAGE_SIZE=1000` | `packages/core/src/journals/PostgresJournalStore.js` (`_listPayloads` loop + `LIST_PAGE_SIZE`) | **Pass Soft** |
| `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` unchanged signatures → `_listPayloads` | same file · list* wrappers | **Pass Soft** |
| Filter after full page concat Soft (`matchJournalListFilter`) · no `.eq` pushdown | `PostgresJournalStore.js` post-loop filter · `packages/core/src/journals/journalListFilter.js` | **Pass Soft** |
| Soft unit >1000 → full list Soft; filter mode+child Soft | `tests/unit/jcut06-postgres-list-pagination.test.js` (t02) | **Pass Soft** |
| Soft truncate-baseline honesty Soft (unpaged ≠ paged when >1000) | same test file (t03) | **Pass Soft** |
| Soft≠Live · Live redeploy/Pass residual Soft · ≠ invent Live Pass / REQ-14 Done | gate OPEN Live residual · unit t04 · story Validation Gate | **Pass Soft residual** |
| Consumer `readLastLogDate` → `listActivityPayloads` Soft (no rewrite required Soft) | `packages/core/src/daily-payments/ndjsonLogReader.js` | **Confirm Soft** Soft≠Live |
| Live Pass / Live Tristan redeploy Soft | Live evidence **Absent Soft** · residual → JCUT-05 / OP Live (fence OK) | **Residual OK** (not invent-gap) |
| npm **687** Soft | gate + task acceptance-verification artifacts · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |

**Soft AC verdict: Pass Soft≠Live.**  
**Live Pass: Residual OK (Absent expected → JCUT-05 / OP Live).**  
**OPEN invent Soft product = 0.**

**Verdict: Soft PASS Soft≠Live** — ≠ invent Live Pass / REQ-14 Done.

---

## 1. Story / tasks actualization (auditor vs $bullrun)

| Key | Bullrun on-disk (stale) | Pipeline / gate / README | Auditor |
|-----|-------------------------|--------------------------|---------|
| STORY-SCR-CAPY-JCUT-06 | 🔵 Todo Soft · rolled back Soft · gate OPEN Soft | backlog + pipeline **🟢 Done Soft** · gate **PASS Soft Soft≠Live** | **Confirm 🟢 Done Soft Soft≠Live** · Live Pass Absent Soft residual OK |
| t01 page-range-list-payloads | Todo Soft | README **🟢 Done Soft** · acceptance PASS Soft | **Confirm Done Soft** — `.range` loop Present Soft |
| t02 soft-unit-pagination-gt-1000 | Todo Soft | README **🟢 Done Soft** · jcut06 Present Soft | **Confirm Done Soft** |
| t03 soft-truncate-baseline-honesty | Todo Soft | README **🟢 Done Soft** · unit t03 Present Soft | **Confirm Done Soft** |
| t04 soft-ne-live-redeploy-pointer | Todo Soft | README **🟢 Done Soft** · residual pointer Soft | **Confirm Done Soft** Soft residual · ≠ invent Live Pass |
| Epic row `EPIC-SCR-CAPY-JCUT` | «JCUT-06 Todo Soft» | tip Last closed JCUT-06 Done Soft · pkg-000122 | **Stale** — auditor: JCUT-06 **Done Soft Soft≠Live** (see F-DOC-01) |
| Incomplete invent Soft product | — | — | **0** |

### Auditor-recommended bullrun touchpoints (VAL does not edit $bullrun this fence)

| Field | Recommended status after this P4 |
|-------|----------------------------------|
| §Актуальная точка Post-audit (JCUT-06) | link this audit · Soft PASS Soft≠Live · OPEN invent=0 · Live residual → JCUT-05 |
| Story/Task Backlog §JCUT-06 | story + t01–t04 → **done Soft · P4 Confirm** · gate PASS Soft Soft≠Live |
| Epic table JCUT line | JCUT-01…04 Done Soft · JCUT-05 Soft Residual · **JCUT-06 Done Soft Soft≠Live** |
| History | add P3 Execute Done Soft + P4 Audit Soft PASS Soft≠Live rows |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 1 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### OPEN gaps

| ID | Severity | Finding | How to close (disposition only · no impl) |
|----|----------|---------|-------------------------------------------|
| F-DOC-01 | Medium | `$bullrun` §JCUT-06 story/t01–t04 + epic JCUT line still **Todo Soft / rolled back Soft / gate OPEN Soft** while code + gate + task READMEs are **Done Soft Soft≠Live** (`PostgresJournalStore.js` · `jcut06-…test.js` · gate `2026-12-01T15:28:04Z`). Tip §Актуальная точка already claims Last closed Done Soft — index body inconsistent. | OP/P5: sync bullrun story/task/epic/history + Post-audit link to this file; do not re-open Soft product AC |

### Residual (not OPEN invent Soft product · Live Pass Absent expected)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-RES-01 | Live Pass / Live Railway redeploy / Tristan `payout.daily` period remediation **Absent Soft** Soft≠Live | JCUT-05 / OP Live wave after host carries Soft pagination · ≠ invent Pass Soft alone |
| F-INFO-01 | Soft≠Live: Soft unit green Soft ≠ invent REQ-14 Done / Phase 3 Done Soft | OP Accept Live only with Live evidence |
| F-INFO-02 | npm **687** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |
| F-INFO-03 | `_listPayloads` pages without explicit `.order(…)` Soft — Soft AC OOS; Live concurrent insert stability Unknown Soft | Live residual / arch follow-up if needed · not Soft invent-gap |

### Gap IDs invent Soft product (OPEN): **none**

### **OPEN invent Soft product = 0** · **OPEN doc = 1 (F-DOC-01 Medium)** · Live Absent = **Residual OK** (fence)

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Silent single-`select('*')` truncate Soft (JCUT-01 residual) | **Closed Soft** — page loop Present Soft |
| list* API signature break Soft | **None Soft** — wrappers unchanged Soft |
| Filter removed / replaced by invent `.eq` Soft | **None Soft** — in-process `matchJournalListFilter` after concat Soft |
| Soft claims Live Pass / REQ-14 Done Soft | **None Soft** — residual pointer Soft |
| Soft Execute invent without gate Soft | **None Soft** — gate PASS Soft Present Soft |

---

## 4. Next label only

- OP: P4 **Soft PASS Soft≠Live** · OPEN invent Soft product=0 · OPEN F-DOC-01 Medium (bullrun stale) · Live Pass Absent = expected residual → JCUT-05 / OP Live · may P5 disposition F-DOC-01 / P7 skip Soft · VAL does not advance phases.
- Do **not** invent Live Pass evidence Soft alone.
