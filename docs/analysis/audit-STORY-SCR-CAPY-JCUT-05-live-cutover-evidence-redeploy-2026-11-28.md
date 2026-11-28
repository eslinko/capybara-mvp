# P4 Audit — STORY-SCR-CAPY-JCUT-05 (Live cutover evidence + redeploy)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JCUT-05-….md`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md) · pipeline twin Present Soft Residual
- **Pkg tip:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy/story-acceptance-gate-STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md) → P3 **Soft Residual** `2026-11-28T10:12:55Z` · Soft AC-J08 PASS Soft · npm **669** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · **Live Pass Absent = expected residual** — do **not** invent Live Pass as OPEN invent-gap
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-J05/J06 Live Pass (or Residual honesty) · AC-J08 Soft≠Live · evidence name≠create · t01–t04 | story §Acceptance Criteria / gate |
| OOS | Invent Pass without Live evidence · invent Pass file Soft alone · REQ-15 · mandatory NDJSON delete |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-J08 Soft honesty Soft≠Live enforced | `docs/manuals/evidence/live-journals-supabase-cutover-residual.md` · jcut05 Soft · Pass file **Absent Soft** · unit t04 | **Pass Soft** |
| Docs/unit alone ≠ story Done Soft | Soft Residual disposition Soft · residual «Not claimed» · Soft≠Live locks | **Pass Soft** |
| AC-J05 Live Pass (redeploy / no volume) | Live redeploy **Absent Soft** · Soft Dockerfile no `COPY …logs` / no `VOLUME` Soft · residual labeled Soft | **Residual OK** (not invent-gap) |
| AC-J06 Live Pass (counts + evidence) | Pass `live-journals-supabase-cutover-result.md` **Absent Soft** · Live counts/read **Absent Soft** · residual Soft | **Residual OK** (not invent-gap) |
| Soft packaging / import Soft Present Soft≠Live | `scripts/import-journals.js` Soft · `Dockerfile` Soft · Soft JCUT-01…04 Soft | **Confirm Soft** Soft≠Live |
| Soft unit Soft≠Live | `tests/unit/jcut05-live-cutover-evidence-soft-ne-live.test.js` · gate npm **669** artifact · this P4 no shell re-run | **Confirm (artifact)** Soft≠Live |
| Invent Live Pass / invent Pass evidence Soft | Pass result file Glob=0 · residual forbids invent · unit asserts Pass Absent Soft | **None Soft** |

**Soft AC-J08 verdict: Pass Soft≠Live.**  
**Live AC-J05/J06: Residual OK (Live Pass Absent expected).**  
**OPEN invent-TASKED = 0.**

**Verdict: Soft Residual PASS (honesty)** — ≠ invent Live Pass / REQ-14 Done.

**Residual / Pass disposition:** Live Pass = **Absent Soft** → labeled **Residual** (`live-journals-supabase-cutover-residual.md`). Pass evidence reserved (name ≠ create until Pass). Soft AC-J08 **PASS Soft**.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-JCUT-05 | 🟡 Soft Residual · Soft AC-J08 PASS Soft · Live Pass Absent Soft | **Confirm Soft Residual** Soft≠Live · Live Absent = expected residual |
| t01 live-import-pre-post-counts | Soft Residual | **Confirm Soft Residual** (Live Absent Soft · ≠ invent Pass) |
| t02 live-store-first-read-proof | Soft Residual | **Confirm Soft Residual** |
| t03 redeploy-no-volume-proof | Soft Residual | **Confirm Soft Residual** · Soft Dockerfile no volume Soft |
| t04 evidence-file-honesty | 🟢 Done Soft Soft residual | **Confirm Done Soft** AC-J08 Soft honesty |
| Incomplete invent-TASKED | — | **0** |

---

## 2. Findings by severity

| Severity | OPEN invent-TASKED | CLOSED |
|----------|-------------------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN invent-TASKED · do not invent Live Pass evidence)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-RES-01 | Live import apply + pre/post counts **Absent Soft** | Operator Live `--apply` + counts → then Pass evidence under JCUT-05 |
| F-RES-02 | Live store-first PG read **Absent Soft** | Live `debt.summary` / daily last-payment after Live wire |
| F-RES-03 | Live Railway redeploy proof **Absent Soft** | Redeploy host; journals resolvable; no invent volume |
| F-RES-04 | Pass evidence file **Absent Soft** (name ≠ create until Pass) | Create `live-journals-supabase-cutover-result.md` **only after** Live Pass |
| F-INFO-01 | Soft≠Live: Soft unit / Soft dry-run ≠ invent REQ-14 Done / Live Pass | OP Accept only with Live evidence |
| F-INFO-02 | npm **669** not re-executed this P4 (Read/Glob fence) | Confirm via gate artifact; OP may re-run `cd capybara && npm test` |

### Gap IDs (OPEN invent-TASKED): **none**

### **OPEN invent = 0** · Live Absent = **Residual OK** (fence)

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Pass evidence Soft (`*-result.md` Present without Live) | **None Soft** — Absent Soft |
| Soft claims Live Pass / REQ-14 Done | **None Soft** — residual «Not claimed» |
| Soft Dockerfile journals VOLUME / logs COPY | **None Soft** |
| Soft residual invents Pass | **None Soft** |

---

## 4. Next label only

- OP: P4 **Soft Residual PASS (AC-J08 Soft)** · OPEN invent=0 · Live Pass Absent = expected residual Soft≠Live · may P7 skip / Done Soft Residual / Live operator wave when OP unlocks (VAL does not advance).
- Do **not** invent Live Pass evidence Soft alone.
