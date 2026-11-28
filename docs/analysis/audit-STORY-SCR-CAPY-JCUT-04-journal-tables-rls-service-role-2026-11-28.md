# P4 Audit — STORY-SCR-CAPY-JCUT-04 (Journal tables RLS service-role)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-04-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md) · pipeline twin Present Soft
- **Pkg tip:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role/story-acceptance-gate-STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md) → P3 **PASS Soft** `2026-11-28T10:06:52Z` · OPEN TASKED=0 · npm **664** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · no invent Live Pass / Live RLS apply / REQ-14 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-J07 Soft · Git migration RLS · deny anon/authenticated · service_role host Soft · t01–t03 | story §Acceptance Criteria / gate |
| OOS | Per-family JWT policy invent · wholesale identity RLS · invent Live RLS apply Pass |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-J07 Soft: ENABLE RLS on three journal tables | `supabase/migrations/20261128100628_jcut04_journal_tables_rls_service_role.sql` · tables from PGDUR-01 `20261127175331_pgdur01_proof_and_journals.sql` · unit t01 | **Pass** |
| Deny anon/authenticated open-table Soft (REVOKE; no permissive policies) | same migration REVOKE ALL … FROM anon, authenticated · unit t02 (no CREATE POLICY to anon/authenticated) | **Pass** |
| Host service_role path Soft continues | migration GRANT ALL … TO service_role · `createServiceSupabaseClient.js` · `resolveJournalStore` Soft compose · unit t03 | **Pass** |
| Migration Present in Git Soft≠Live ≠ invent REQ-14 Done | `20261128100628_jcut04_….sql` Present · Soft residual honesty in SQL header · Live → soft JCUT-05 | **Pass** |
| Soft unit green Soft≠Live | `tests/unit/jcut04-journal-tables-rls-service-role.test.js` · gate npm **664** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Live RLS apply / Live Pass Absent (expected residual → JCUT-05) | No JCUT RLS Live evidence under `docs/manuals/evidence/` · gate Soft residual | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS**

**Residual / Pass disposition:** Live RLS apply / Live Pass = **Absent** → expected residual for **JCUT-05**. Soft gate **PASS**. ≠ invent Live Pass / Live RLS apply / REQ-14 Done.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-JCUT-04 | 🟢 Done Soft · gate PASS Soft · Soft residual | **Confirm Done Soft** · Soft≠Live · Live RLS→JCUT-05 |
| t01 migration-rls-journal-tables | 🟢 Done Soft | **Confirm Done Soft** |
| t02 deny-anon-authenticated | 🟢 Done Soft | **Confirm Done Soft** |
| t03 service-role-host-path-verify | 🟢 Done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live RLS apply / Live Pass **Absent** — expected residual for **JCUT-05** | Apply migration on Live + dated evidence under JCUT-05; do not invent Pass here |
| F-INFO-01 | Backlog §Точки still says new migration **Absent** while §Verified + Git say Present Soft | OP sync backlog Точки |
| F-INFO-02 | Soft harness verifies SQL text + compose Soft≠Live — not Live DB RLS probe | By design Soft; Live RLS probe → JCUT-05 |
| F-INFO-03 | npm **664** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / Live RLS apply Done | **None** |
| Soft invents JWT CREATE POLICY as Done | **None Soft** — migration explicitly OOS invent |
| Soft grants anon/authenticated journal R/W | **None Soft** — REVOKE Present |
| Soft omits service_role GRANT | **None Soft** — GRANT Present |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Soft residual (Live RLS apply→JCUT-05) · Soft≠Live · may P7 skip / Done Soft / next story per OP (VAL does not advance).
- No invent Live Pass / Live RLS apply / REQ-14 Done.
