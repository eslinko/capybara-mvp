## Task workspace — `task-scr-capybara-t02-userid-address-on-success`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: WPROOF-07 Done · EDGE verify Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t02-userid-address-on-success`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — userId + address on success

### Цель
On verify success surface `userId` + `address` as Auth Present. **G-POC-03** · verify JSON fields Present in host response.

### Code Facts
- Success line discards verify JSON beyond address: `Verified. Address: …` (`host/signHttp.js`)
- Proof/token/userId discarded in page JS (story Verified current state)

### AC/DoD
- [x] AC-P02: Success shows `userId` + `address` (Auth user Present signal)

### Где менять
- Retain verify JSON in page memory · render `userId` + `address` on success
- Do **not** change `/auth/verify` body

### Out of scope
- Invent Auth create · change `/auth/verify` body · invent bootstrap

### Проверка
`userId` + address visible on verify success.
