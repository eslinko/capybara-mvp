## Task workspace — `task-scr-capybara-t04-wire-wproof-capture-artifacts`

- Story: [`../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`](../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md)
- Prerequisite: WPROOF-08/09 Done · t01 soft

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:55:24Z  
**Wave:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-07 · `task-scr-capybara-t04-wire-wproof-capture-artifacts`  
**Scaffolded:** 2026-11-26T10:51:18Z  
---

## Task: implement — Wire WPROOF capture artifacts

### Цель
Wire checklist to WPROOF-08/09 artifacts (`familyId`, Bearer from copy buttons). REQ-11 AC-P07 · soft WPROOF-09.

### Code Facts
- WPROOF-08/09 copy Bearer/`familyId` Present on Sign POC
- Test fixtures allowed as doubles when capture unavailable

### AC/DoD
- [x] Consumes Bearer/`familyId` from POC capture or test fixtures
- [x] Checklist links to capture artifacts (no secrets in git)

### Где менять
- checklist / harness wiring to WPROOF-08/09 capture docs or fixtures

### Out of scope
- Invent new capture UI · Sign redesign · invent live Pass

### Проверка
Checklist/harness consumes POC artifacts or fixtures.

### Evidence
- Checklist §0 maps `#btn-copy-bearer` + bootstrap `familyId` · harness fixture Bearer/`FAMILY_ID` doubles
