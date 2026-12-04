## Task workspace — `task-scr-capybara-t01-mobile-open-in-metamask-browser-procedure`

- Story: [`../STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md`](../STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md)
- Prerequisite: WPROOF-02 mint URL Present · WPROOF-01 same page JS

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000076-20261124-capy-wproof-04-mobile-metamask-browser-url`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog WPROOF-04 · `task-scr-capybara-t01-mobile-open-in-metamask-browser-procedure`  
**Scaffolded:** 2026-11-24T08:32:32Z  
---

## Task: document — Mobile open-in-MetaMask-browser procedure

### Цель
Executable steps for Channel B: mint unique-token HTTPS URL → open in **MetaMask in-app browser** → Connect/Sign same page JS as Channel A (no encoding fork). Do not invent AC.

### Code Facts
- `POST /sign/mint` + `GET /sign/{token}` Present.
- Channel B procedure artifact **Absent**.

### AC/DoD
- [x] Documented + executable MetaMask-browser unique-token flow (AC-W08 B)

### Где менять
- Operator manual / Channel B procedure under `capybara/docs/manuals/` (path TBD implement)

### Out of scope
- ChatGPT-only · MCP Phase 4 · encoding fork · desktop extension (03).

### Проверка
Procedure uses Present mint URL + same page JS; no separate encoding path.
