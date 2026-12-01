# Acceptance gate — STORY-SCR-CAPY-JCUT-06-postgres-list-pagination

**UTC scaffold:** `2026-12-01T14:35:05Z`  
**Soft≠Live:** Soft unit ≠ invent Live Pass / REQ-14 Done  
**Status:** 🟢 PASS Soft (`2026-12-01T14:55:46Z`) Soft≠Live Soft residual Live

| Criterion | Soft | Evidence |
|-----------|------|----------|
| `_listPayloads` pages via `.range` until short page Soft | PASS Soft | t01 |
| Soft unit >1000 rows → full list Soft | PASS Soft | t02 |
| Soft truncate-baseline honesty Soft | PASS Soft | t03 |
| Soft≠Live Live redeploy pointer Soft residual | PASS Soft residual | t04 · incident plan / JCUT-05 |
