## Task workspace — `task-scr-capybara-t04-bootstrap-replay-fail-closed`

- Story: [`../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md)
- Prerequisite: soft t03 POST path · host replay codes Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:47:41Z  
**Wave:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-09 · `task-scr-capybara-t04-bootstrap-replay-fail-closed`  
**Scaffolded:** 2026-11-26T10:44:52Z  
---

## Task: implement — Bootstrap replay / missing-proof fail-closed

### Цель
Surface bootstrap replay / missing-proof fail-closed. `EAUTH_BOOTSTRAP_REPLAY` / missing proof honesty. No second bootstrap invent.

### Code Facts
- Host returns replay / fail-closed codes on bootstrap
- Sign page must surface them (not silent success invent)

### AC/DoD
- [x] No second bootstrap invent; replay errors surfaced

### Где менять
- Sign page error rendering for bootstrap response codes

### Out of scope
- Invent silent retry success · invent new bootstrap semantics

### Проверка
Replay / missing proof visible fail-closed on page.
