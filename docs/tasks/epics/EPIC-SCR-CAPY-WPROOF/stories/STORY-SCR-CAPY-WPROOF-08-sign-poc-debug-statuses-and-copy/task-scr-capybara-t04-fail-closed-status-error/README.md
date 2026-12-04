## Task workspace — `task-scr-capybara-t04-fail-closed-status-error`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: WPROOF-07 fail-closed paths Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t04-fail-closed-status-error`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — Fail-closed status + error code

### Цель
Fail-closed status + error code (reject / mismatch / verify fail) on page. **REQ-11 AC-P04** · existing fail paths in Sign client.

### Code Facts
- Fail lines already include code + HTTP in places (`Verify failed: …` in `host/signHttp.js`)
- Need consistent status + error code for reject / mismatch / verify fail

### AC/DoD
- [x] AC-P04: Fail paths show status + error code on page

### Где менять
- Sign client fail paths in `host/signHttp.js` (and related client surface if Present)

### Out of scope
- Invent new verify semantics · change `/auth/verify` body

### Проверка
Fail shows status + error code on page.
