# Story acceptance gate — STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy

- **Story:** Live cutover evidence + redeploy
- **Package:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy.yaml`
- **Result:** **Soft Residual** (Live Pass Absent Soft · Soft AC-J08 honesty PASS Soft)
- **Date:** 2026-11-28T10:12:55Z
- **Skill:** javascript-pro
- **OPEN:** Live AC-J05 / AC-J06 Pass TASKED residual Soft · Soft residual honesty Present Soft
- **Lock:** Soft≠Live · AC-J08 Soft · ≠ invent Live Pass / REQ-14 Done / Phase 3 Done Soft alone · Pass evidence name ≠ create until Pass
- **npm test:** **669** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J05: redeploy does not wipe imported journal history; volume not required | Soft Residual | Soft Dockerfile no volume Soft · Live redeploy Absent Soft · residual Soft≠Live |
| AC-J06: evidence with counts + journal read after redeploy Present | Soft Residual | Pass evidence Absent Soft · Live counts/read Absent Soft · residual Soft≠Live |
| AC-J08: honesty Soft≠Live enforced in checklist/evidence | PASS Soft | residual md Soft · jcut05 Soft · Pass file Absent Soft Soft≠Live |
| Docs/unit alone ≠ story Done | PASS Soft | Soft Residual disposition Soft · ≠ invent Live Pass Soft |

## OPEN

Live Pass / Live import counts / Live store-first read / Live redeploy — **Absent Soft** → Soft Residual. Pass evidence `live-journals-supabase-cutover-result.md` reserved (name ≠ create until Pass). Soft residual: [`../../../../../manuals/evidence/live-journals-supabase-cutover-residual.md`](../../../../../manuals/evidence/live-journals-supabase-cutover-residual.md).

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
