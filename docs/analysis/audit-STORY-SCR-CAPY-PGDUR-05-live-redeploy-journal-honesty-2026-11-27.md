# P4 Audit — STORY-SCR-CAPY-PGDUR-05 (Live redeploy + journal evidence honesty)

- **Тип:** hard audit manuals/evidence vs AC · Soft≠Live honesty · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-PGDUR-05-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md)
- **Pkg tip:** `pkg-000102-20261127-capy-pgdur-05-live-redeploy-journal-honesty`
- **Bullrun ($bullrun):** [`run-summary-20261127-1851-….md`](../tasks/run-reports/run-summary-20261127-1851-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/story-acceptance-gate-STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md) → P3 **PASS** Residual Soft≠Live `2026-11-27T18:51:59Z` · OPEN=0 · npm 594
- **Deliverables:** operator checklist · Residual evidence · EDGE-08 residual · Soft≠Live gate note
- **Метод:** Read/Glob + `npm test` · **no invent Live Pass** · Live exercise Absent → Residual honesty
- **Правило:** findings only; no implementation; no P5/P8.

---

## Disposition (core fact)

| Item | State |
|------|-------|
| Story gate / DoD | **PASS** Soft≠Live with **Residual** evidence (honesty story) |
| Live Railway redeploy Pass | **Absent** — **not** claimed |
| Evidence label | **Residual** (`docs/manuals/evidence/pgdur-live-redeploy-journal-residual.md`) |
| EDGE-08 AC-G8-01/02 | **Residual continued** (`MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`) |
| REQ-12 / Phase 3 Done | **Not claimed** |
| OPEN TASKED | **0** |

**Residual ≠ invent Pass.** Soft product PGDUR-02…04 Present Soft≠Live ≠ Live Pass.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-P05 Residual · P07 checklist · P08 honesty · P09 manuals · t01–t04 | story §Acceptance Criteria |
| OOS | Invent Pass without live evidence · challenge/Bearer durability · NEW API |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-P05: after redeploy memberships resolvable | Live exercise **Absent** · evidence **Residual** · checklist documents sequence · EDGE-08 Residual continued | **Residual** (honest; not invent Pass) |
| AC-P08: unit ≠ Done; live required for Live Pass | `PGDUR-SOFT-NEQ-LIVE.md` · residual · npm 594 alone ≠ invent Done | **Pass** (honesty) |
| AC-P09: operator evidence/manual under `docs/manuals/` | `PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST.md` · `evidence/pgdur-live-redeploy-journal-residual.md` | **Pass** |
| AC-P07 spot-check non-leaking | checklist §7 Present · live exercise Absent/Residual | **Pass** (checklist item; live spot-check Residual) |
| Soft≠Live: no invent Pass | Residual labeled · Soft≠Live gate · EDGE-08 Residual continued | **Pass** |
| Suite | `npm test` **594** · alone ≠ Live Pass | **Confirm** Soft≠Live |

**AC verdict for story DoD: PASS (Residual honesty). OPEN = 0.**

**Verdict: PASS** · disposition **Residual** (Live Pass Absent)

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-PGDUR-05 | 🟢 Done · Residual · OPEN=0 · npm 594 | **Confirm Done Soft≠Live Residual** · ≠ invent Live Pass |
| t01 operator-checklist-redeploy | 🟢 Done | **Confirm Done** |
| t02 evidence-artifact-pass-residual | 🟢 Done | **Confirm Done** · labeled Residual |
| t03 edge08-disposition-update | 🟢 Done | **Confirm Done** · Residual continued |
| t04 soft-neq-live-gate | 🟢 Done | **Confirm Done** |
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

### Residual (not OPEN TASKED — disposition honesty)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-RES-01 | Live Railway redeploy + journal primary read Pass Absent | Operator runs checklist → on-disk Pass evidence → may close AC-P05 / EDGE-08 |
| F-RES-02 | EDGE-08 Residual continued | Same as F-RES-01 · do not invent Pass |
| F-RES-03 | REQ-12 / Phase 3 Accept deferred | After operator live Pass only |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / EDGE-08 Pass in manuals | **None** (Residual labeled) |
| npm claimed as REQ-12 Done | **None** |
| Full `npm test` green (594) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · disposition **Residual** · may P7 skip / Done Soft≠Live Residual / P8 per OP (VAL does not advance).
- No invent Live Pass; no code patches.
