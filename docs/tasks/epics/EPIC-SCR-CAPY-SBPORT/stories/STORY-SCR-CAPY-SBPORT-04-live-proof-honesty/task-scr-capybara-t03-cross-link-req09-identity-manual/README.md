## Task workspace — `task-scr-capybara-t03-cross-link-req09-identity-manual`

- Story: [`../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`](../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md)
- Prerequisite: SBPORT-02 Done · SBPORT-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000082-20261124-capy-sbport-04-live-proof-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog SBPORT-04 · `task-scr-capybara-t03-cross-link-req09-identity-manual`  
**Scaffolded:** 2026-11-24T14:44:58Z  
---

## Task: implement — Cross-link REQ-09 / IDENTITY manual

### Цель
Thin pointers between REQ-09, IDENTITY-HTTP-EDGE-MANUAL, and live-proof honesty surface. Do not invent HTTP routes. Do not invent AC. Do not invent HTTP routes. Do not claim REQ-09 Done from docs alone.

### Code Facts
- SBPORT-01..03 Done (factory · host wiring · supabase-js packaging)
- REQ-10 live A/B Accepted Present; live Supabase bind proof **Absent**
- IDENTITY manual still has stale residual wording relative to SBPORT-02 (honesty update target)

### AC/DoD
- [x] AC-S05 honesty Present in operator/manual or story evidence path

### Где менять
- docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md · docs/requirements/09-live-supabase-auth-port.md · new honesty manual pointers

### Out of scope
- Implementing port/wiring · MCP · Phase 3 journals · inventing HTTP routes

### Проверка
AC-S05 honesty Present; live checklist executable or residual labeled; unit green ≠ Done.
