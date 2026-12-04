## Task workspace — `task-scr-capybara-t05-coexistence-note`

- Story: [`../STORY-SCR-CAPY-HOST-03-railway-live-health.md`](../STORY-SCR-CAPY-HOST-03-railway-live-health.md)
- Prerequisite: HOST-01 Present · HOST-02 Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000066-20261121-capy-host-03-railway-live-health`  
**Skill declared:** devops-engineer  
**Decision Ref:** backlog HOST-03 · `task-scr-capybara-t05-coexistence-note`  
**Scaffolded:** 2026-11-21T13:06:55Z  
---

## Task: implement — Coexistence note

### Цель
Short note: CLI residual unchanged; DualAuth live = Phase 2.

Target zone: Railway topology / deploy via HOST-02 packaging · honesty docs as needed. Do not invent AC or Railway project id.

### Code Facts
- HOST-01: `host/` + `npm start` Present.
- HOST-02: `Dockerfile` + `railway.toml` Present.
- Railway live host: Absent as-of scaffold — residual honesty allowed.

### AC/DoD
- [x] Coexistence note Present (CLI residual; DualAuth Phase 2)

### Где менять
- Topology / deploy notes under `docs/architecture/07-railway-family-host/` (or deploy evidence) — path TBD P3; not invent
- Railway MCP/CLI deploy using HOST-02 artifacts — no invent project id until create

### Out of scope
- Per-family multi-service fleet; MCP ChatGPT Skill; journals→Supabase; live DualAuth; invent AC.

### Проверка
`cd capybara && npm test`
