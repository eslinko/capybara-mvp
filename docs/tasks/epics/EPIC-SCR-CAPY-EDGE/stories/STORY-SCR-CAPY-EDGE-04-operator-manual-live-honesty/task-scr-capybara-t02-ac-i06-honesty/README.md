## Task workspace — `task-scr-capybara-t02-ac-i06-honesty`

- Story: [`../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`](../STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md)
- Prerequisite: t01 manual draft

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-04 · `task-scr-capybara-t02-ac-i06-honesty`  
**Scaffolded:** 2026-11-22T11:41:50Z  
---

## Task: docs — AC-I06 honesty (unit ≠ Done)

### Цель
Manual explicitly states `npm test` / unit harness alone ≠ Phase 2 identity Done (AC-I06).

### Code Facts
- AC-I06 locked in REQ-08 / EDGE-01…03 gates.

### AC/DoD
- [ ] Manual states unit-alone ≠ Done (AC-I06)

### Где менять
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md` honesty section

### Out of scope
- Claiming Phase 2 Done · invent live edge proof.

### Проверка
`rg -n 'AC-I06|Phase 2 Done|npm test' capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
