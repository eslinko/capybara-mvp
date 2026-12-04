## Task workspace — `task-scr-capybara-t01-operator-live-checklist`

- Story: [`../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`](../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md)
- Prerequisite: SBPORT-02 Done · SBPORT-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000082-20261124-capy-sbport-04-live-proof-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog SBPORT-04 · `task-scr-capybara-t01-operator-live-checklist`  
**Scaffolded:** 2026-11-24T14:44:58Z  
---

## Task: implement — Operator live checklist

### Цель
Document operator live checklist: Railway + real Supabase + wallet Sign (REQ-10) → `/auth/verify` → real Auth `userId` (not residual/memory-only). Do not invent AC. Do not invent HTTP routes. Do not claim REQ-09 Done from docs alone.

### Code Facts
- SBPORT-01..03 Done (factory · host wiring · supabase-js packaging)
- REQ-10 live A/B Accepted Present; live Supabase bind proof **Absent**
- IDENTITY manual still has stale residual wording relative to SBPORT-02 (honesty update target)

### AC/DoD
- [x] Live proof checklist executable (or residual documented) — no false Done from unit alone

### Где менять
- capybara/docs/manuals/ (new or extend operator surface) · consume host `/auth/verify`

### Out of scope
- Implementing port/wiring · MCP · Phase 3 journals · inventing HTTP routes

### Проверка
AC-S05 honesty Present; live checklist executable or residual labeled; unit green ≠ Done.
