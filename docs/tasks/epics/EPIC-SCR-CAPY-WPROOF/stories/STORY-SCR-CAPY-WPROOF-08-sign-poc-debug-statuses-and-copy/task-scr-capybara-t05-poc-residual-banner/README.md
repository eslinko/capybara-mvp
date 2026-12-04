## Task workspace — `task-scr-capybara-t05-poc-residual-banner`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: same-host `/sign/{token}` Present (WPROOF-01…07)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t05-poc-residual-banner`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — POC/residual honesty banner

### Цель
POC/residual honesty banner on page. Connector target pointer (docs only). **REQ-11 AC-P08 · AC-P09**.

### Code Facts
- Same-host `/sign/{token}` Present (WPROOF-01…07)
- No separate Sign origin · no product private keys on page (invariant)

### AC/DoD
- [x] AC-P08/P09: POC residual label · same host · no product keys

### Где менять
- Banner + honesty copy on Sign HTML · docs pointer Connector (docs only)

### Out of scope
- Brand · Connector implement · separate Sign origin invent

### Проверка
Banner Present · same host · no product keys.
