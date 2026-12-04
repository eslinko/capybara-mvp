## Task workspace — `task-scr-capybara-t01-operator-api-checklist`

- Story: [`../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`](../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md)
- Prerequisite: WPROOF-09 Done · INV-04/05 Done · soft INV-06

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:55:24Z  
**Wave:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-07 · `task-scr-capybara-t01-operator-api-checklist`  
**Scaffolded:** 2026-11-26T10:51:18Z  
---

## Task: implement — Operator API checklist

### Цель
Operator API checklist: bootstrap → invite kids → invite Miguel (curl shapes, no secrets in git). Scenario Steps 2–4 · IDENTITY/invite HTTP · G-POC-05.

### Code Facts
- INV-04/05 HTTP Present · scenario Steps 2–4 documented
- WPROOF-08/09 capture path Present for Bearer/`familyId`

### AC/DoD
- [x] AC-P07 (documented API sequence Present) — soft with t02–t04
- [x] Curl shapes without secrets in git

### Где менять
- `capybara/docs/manuals/` checklist (or scenario-adjacent) — no secrets

### Out of scope
- New invite routes · Sign redesign · invent live Pass

### Проверка
Checklist Present · curl shapes for cast invite sequence.

### Evidence
- [`capybara/docs/manuals/FAMILY-CAST-API-TEST-CHECKLIST.md`](../../../../../../manuals/FAMILY-CAST-API-TEST-CHECKLIST.md) §1 curl shapes
- Scenario Steps 2–4 link cast package
