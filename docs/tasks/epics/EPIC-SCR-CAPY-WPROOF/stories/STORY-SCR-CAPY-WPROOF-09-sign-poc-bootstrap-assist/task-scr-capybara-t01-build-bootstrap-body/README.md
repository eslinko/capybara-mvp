## Task workspace — `task-scr-capybara-t01-build-bootstrap-body`

- Story: [`../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md)
- Prerequisite: WPROOF-08 Done · AUTH-04 Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:47:41Z  
**Wave:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-09 · `task-scr-capybara-t01-build-bootstrap-body`  
**Scaffolded:** 2026-11-26T10:44:52Z  
---

## Task: implement — Build bootstrap body

### Цель
Build bootstrap body from captured proof (`poolProof`+`parentProof`). Arch-04 · arch-10/04 · same-address reuse allowed (AC-A06).

### Code Facts
- WPROOF-08 retains `__CAPY_LAST_VERIFY__` / `proof` in Sign page JS
- AUTH-04 `POST /auth/bootstrap` expects dual proofs

### AC/DoD
- [x] Same-address path: one proof reused for pool+parent allowed (AUTH-06 / AC-A06)
- [x] AC-P05 (body Present for copy) — soft with t02

### Где менять
- `capybara/host/signHttp.js` Sign page JS after verify success

### Out of scope
- Split-bootstrap invent · late pool API · INV-07

### Проверка
Body shape Present when proof captured.
