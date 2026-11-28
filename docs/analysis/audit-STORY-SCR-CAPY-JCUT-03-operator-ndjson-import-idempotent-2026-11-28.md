# P4 Audit — STORY-SCR-CAPY-JCUT-03 (Operator NDJSON import idempotent)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-03-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md) · gate/tasks SSOT for Done Soft (pipeline body partial-stale — F-INFO-01)
- **Pkg tip:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent/story-acceptance-gate-STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md) → P3 **PASS Soft** `2026-11-28T10:01:45Z` · OPEN TASKED=0 · npm **660** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · no invent Live Pass / REQ-14 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-J01 idempotent three tables + mode · dry-run/apply · Soft harness · t01–t05 | story §Acceptance Criteria / gate |
| OOS | MCP bulk · bake NDJSON · volume · membership/proof · REQ-15 · invent Live Pass |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-J01: idempotent import into three journal tables with mode Soft | `packages/core/src/journals/importJournalsRunner.js` `discoverImportSources` / `appendByKind` activity\|debt\|advance · `importJournalId.js` · Soft unit t02 (modes preserved) | **Pass** |
| Dry-run counts without write; apply then second apply no dup Soft | `runImportJournals` dry-run default · skip on `EJOURNAL_DUPLICATE` · `MemoryJournalStore` / `PostgresJournalStore` duplicate Soft · unit t04 | **Pass** |
| Soft harness / documented dry-run Soft≠Live ≠ invent Live Pass | `scripts/import-journals.js` CLI `--dry-run`/`--apply` · Soft residual in stdout `live_pass: false` · unit t01/t05 · Live apply → JCUT-05 | **Pass** |
| Soft script surface Present Soft | `capybara/scripts/import-journals.js` · unit t01 `fs.stat` | **Pass** |
| Soft unit green Soft≠Live | `tests/unit/jcut03-operator-ndjson-import-idempotent.test.js` · gate npm **660** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Live apply / Live Pass Absent (expected residual → JCUT-05) | No JCUT Live apply evidence under `docs/manuals/evidence/` · gate Soft residual · script labels residual | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS**

**Residual / Pass disposition:** Live apply / Live Pass = **Absent** → expected residual for **JCUT-05**. Soft gate **PASS**. ≠ invent Live Pass / REQ-14 Done.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-JCUT-03 | 🟢 Done Soft · gate PASS Soft · Soft residual | **Confirm Done Soft** · Soft≠Live · Live apply→JCUT-05 |
| t01 import-script-scaffold | 🟢 Done Soft | **Confirm Done Soft** |
| t02 source-map-three-tables | 🟢 Done Soft | **Confirm Done Soft** |
| t03 idempotent-id-hash | 🟢 Done Soft | **Confirm Done Soft** |
| t04 dry-run-apply-loop | 🟢 Done Soft | **Confirm Done Soft** |
| t05 soft-idempotency-check | 🟢 Done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live apply / Live Pass **Absent** — expected residual for **JCUT-05** | Operator Live apply + dated evidence under JCUT-05; do not invent Pass here |
| F-INFO-01 | Pipeline story body still shows AC unchecked · tasks 🔵 Todo · script **Absent** / gate PENDING — **stale** vs Soft Present code + gate PASS Soft + task READMEs Done Soft | OP sync pipeline story body to Soft Done facts (VAL does not rewrite pipeline story this fence beyond bullrun) |
| F-INFO-02 | Backlog §Точки still says script **Absent** while §Verified says Present Soft | OP sync backlog Точки |
| F-INFO-03 | Soft harness uses MemoryJournalStore Soft≠Live (not Live Postgres apply) | By design Soft; Live Postgres apply evidence → JCUT-05 |
| F-INFO-04 | npm **660** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / Live apply Pass evidence stub | **None** |
| Soft claims REQ-14 Done | **None** Soft residual |
| Dry-run writes store Soft | **None Soft** — dry-run skips append |
| Second apply duplicates SoT Soft (Memory) | **None Soft** — t04 skipped=2 / rows=2 |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Soft residual (Live apply→JCUT-05) · Soft≠Live · may P7 skip / Done Soft / next story per OP (VAL does not advance).
- No invent Live Pass / REQ-14 Done.
