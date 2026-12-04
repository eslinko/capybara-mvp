## Task workspace — `task-scr-capybara-t05-accept-write-fail-parallel`

- Story: [`../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md)
- Prerequisite: t03 result transitions

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-02 · `task-scr-capybara-t05-accept-write-fail-parallel`  
**Scaffolded:** 2026-11-24T08:16:57Z  
---

## Task: test — Accept write-fail / parallel / ok precedence

### Цель
Accept: result-write-fail → login done, HTML closed, POC fail-closed (local timeout **or** 4xx/`expiresAt`, first wins). Parallel tabs: reject + verify success → `ok` precedence. Do not invent AC. No Phase 2 Done claim alone.

### Code Facts
- Arch-00/02/03 gate scenarios for `/result`.

### AC/DoD
- [x] `/result` transitions per arch-00/02 (incl. four gate scenarios from arch-03)
- [x] Unit/accept green; do not claim Phase 2 Done from this story alone

### Где менять
- `capybara/tests/unit/` (sign token mint/result matrix)

### Out of scope
- Channel manuals · invent live PASS.

### Проверка
`cd capybara && npm test`
