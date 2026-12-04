## Task workspace — `task-scr-capybara-t02-copy-bootstrap-json`

- Story: [`../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md)
- Prerequisite: soft t01 body builder · WPROOF-08 copy pattern

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:47:41Z  
**Wave:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-09 · `task-scr-capybara-t02-copy-bootstrap-json`  
**Scaffolded:** 2026-11-26T10:44:52Z  
---

## Task: implement — Copy bootstrap JSON

### Цель
Copy bootstrap JSON button (API/test handoff). **REQ-11 AC-P05** · **G-POC-04**.

### Code Facts
- Copy proof/Bearer/verify Present (WPROOF-08)
- Bootstrap body copy **Absent**

### AC/DoD
- [x] AC-P05: Copy bootstrap JSON body from captured proof(s)

### Где менять
- `#btn-copy-bootstrap` + clipboard in `host/signHttp.js`

### Out of scope
- INV-07 · Connector · invent CSS brand

### Проверка
Operator copies bootstrap JSON without DevTools.
