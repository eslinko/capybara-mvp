## Task workspace — `task-scr-capybara-t01-desktop-test-procedure`

- Story: [`../STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md`](../STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md)
- Prerequisite: WPROOF-01 page Present · soft WPROOF-02 mint Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000075-20261124-capy-wproof-03-desktop-metamask-extension`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog WPROOF-03 · `task-scr-capybara-t01-desktop-test-procedure`  
**Scaffolded:** 2026-11-24T08:26:05Z  
---

## Task: document — Desktop test procedure

### Цель
Executable steps for Channel A: desktop browser + MetaMask **extension** → open mint/sign URL → Connect → Sign exact message → verify. Prefer Present mint URL (WPROOF-02). No encoding fork. Do not invent AC.

### Code Facts
- Sign page + `/auth/verify` Present (WPROOF-01).
- `POST /sign/mint` Present (WPROOF-02).
- Channel A procedure artifact **Absent**.

### AC/DoD
- [x] Documented + executable desktop extension flow (AC-W08 A)

### Где менять
- Operator manual / channel-A procedure path under `capybara/docs/` (chosen at implement; name ≠ invent)

### Out of scope
- Mobile (04) · mint invent · MCP · ChatGPT WebView.

### Проверка
Procedure runnable against host-under-test; no separate encoding vs WPROOF-01 page.
