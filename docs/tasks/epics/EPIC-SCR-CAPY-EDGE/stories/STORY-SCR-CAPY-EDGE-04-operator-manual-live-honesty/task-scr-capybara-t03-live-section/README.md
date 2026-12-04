## Task workspace — `task-scr-capybara-t03-live-section`

- Story: [`../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`](../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-04 · `task-scr-capybara-t03-live-section`  
**Scaffolded:** 2026-11-22T11:41:50Z  
---

## Task: docs — Live Railway verify section / residual

### Цель
Live verify notes: curl/commands against Railway host URL from HOST topology docs; residual honesty if remote auth edge not yet proven. No invent REQ-10 body / no invent live PASS.

### Code Facts
- HOST-03 remote health Present (URL from gate/topology SSOT — cite disk).
- Remote `/auth` / probe live proof: residual unless P3 evidence Present.

### AC/DoD
- [ ] Live section Present with commands + residual honesty
- [ ] No claim Phase 2 Done without live edge proof

### Где менять
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md` live section

### Out of scope
- Deploy new Railway services · REQ-10 POC · invent URLs.

### Проверка
`rg -n 'Railway|curl|residual|redeploy' capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
