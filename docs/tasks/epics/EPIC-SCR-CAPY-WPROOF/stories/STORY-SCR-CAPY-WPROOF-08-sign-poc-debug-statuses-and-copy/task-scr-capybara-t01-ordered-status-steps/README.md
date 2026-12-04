## Task workspace — `task-scr-capybara-t01-ordered-status-steps`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: WPROOF-07 Done · EDGE verify Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t01-ordered-status-steps`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — Ordered status steps

### Цель
Ordered status steps on Sign page (bind→connect→sign→verify→outcome). **Arch:** `04-poc-debug-surface-and-bootstrap-assist.md` §2 · **G-POC-01**.

### Code Facts
- Single `#status` string updates in `host/signHttp.js` (Connecting… / Sign… / Verifying… / Verified.)
- As-is: not a durable ordered process-status UI

### AC/DoD
- [x] AC-P01: Ordered statuses bind → connect → sign → verify → outcome

### Где менять
- `capybara/host/signHttp.js` Sign page HTML/JS status UI

### Out of scope
- Bootstrap button (WPROOF-09) · invent AC · invent CSS product/brand

### Проверка
Status sequence visible on page (bind→connect→sign→verify→outcome).
