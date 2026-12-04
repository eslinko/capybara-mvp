## Task workspace — `task-scr-capybara-t03-soft-live-checklist`

- Story: [`../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`](../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md)
- Prerequisite: INV-04 · INV-05 · t01 · t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:39:12Z  
**Wave:** `pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-06 · `task-scr-capybara-t03-soft-live-checklist`  
**Scaffolded:** 2026-11-25T15:35:43Z  
---

## Task: implement — Soft live checklist

### Цель
Consume INV-04 create + INV-05 accept; verify equal parent caps (REQ-03) · no second bootstrap.

### Code Facts
- Soft checklist Present — `docs/manuals/CO-PARENT-MIGUEL-ENV-SCENARIO.md`
- Unit honesty — `tests/unit/inv06-miguel-env-scenario.test.js`
- Co-parent membership `parent` covered by INV-04/05 harnesses; live Pass Residual

### AC/DoD
- [x] AC-G6-03: After accept, Miguel has parent family capabilities per catalog (equal parent — REQ-03)
- [x] AC-G6-04: Does not invent a second bootstrap for co-parent

### Где менять
- Soft checklist / scenario expected-after + unit honesty assert
- Consume host create+verify — no new bootstrap route

### Out of scope
- Invent second bootstrap · invent live MetaMask / Railway Pass · reimplement INV-04/05 · UI chrome

### Проверка
Checklist: invite parent → accept → parent caps; no second bootstrap claimed. Docs alone ≠ family onboarding Done.
