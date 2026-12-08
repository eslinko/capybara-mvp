# Story acceptance gate — STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy

- **Story:** Live cutover evidence + redeploy
- **Package:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy.yaml`
- **Result:** ** Residual** (Live Pass Absent · AC-J08 honesty PASS)
- **Date:** 2026-11-28T10:12:55Z
- **Skill:** javascript-pro
- **OPEN:** Live AC-J05 / AC-J06 Pass TASKED residual · residual honesty Present
- **Lock:** Soft≠Live · AC-J08 · ≠ invent Live Pass / REQ-14 Done / Phase 3 Done alone · Pass evidence name ≠ create until Pass
- **npm test:** **669** passing

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J05: redeploy does not wipe imported journal history; volume not required | Residual | Dockerfile no volume · Live redeploy Absent · residual Soft≠Live |
| AC-J06: evidence with counts + journal read after redeploy Present | Residual | Pass evidence Absent · Live counts/read Absent · residual Soft≠Live |
| AC-J08: honesty Soft≠Live enforced in checklist/evidence | PASS | residual md · jcut05 · Pass file Absent Soft≠Live |
| Docs/unit alone ≠ story Done | PASS | Residual disposition · ≠ invent Live Pass |

## OPEN

Live Pass / Live import counts / Live store-first read / Live redeploy — **Absent ** → Residual. Pass evidence `live-journals-supabase-cutover-result.md` reserved (name ≠ create until Pass). residual: [`../../../../../manuals/evidence/live-journals-supabase-cutover-residual.md`](../../../../../manuals/evidence/live-journals-supabase-cutover-residual.md).

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
