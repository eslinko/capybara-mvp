## Task workspace — `task-scr-capybara-t03-copy-proof-bearer-verify-json`

- Story: [`../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md`](../STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md)
- Prerequisite: soft t02 retain verify payload · WPROOF-07 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:40:39Z  
**Wave:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-08 · `task-scr-capybara-t03-copy-proof-bearer-verify-json`  
**Scaffolded:** 2026-11-26T10:36:19Z  
---

## Task: implement — Copy proof / Bearer / verify JSON

### Цель
Copy proof · Copy Bearer · Copy full verify JSON (no DevTools). Retain verify payload in page memory. **G-POC-02** · arch-10/04 capture.

### Code Facts
- Proof/token/userId discarded in page JS after verify (story as-is)
- No clipboard actions Present on Sign page

### AC/DoD
- [x] AC-P03: Copy proof · Copy Bearer · Copy verify JSON without DevTools

### Где менять
- `capybara/host/signHttp.js` — clipboard actions · retain payload for tab session

### Out of scope
- DevTools-only invent Pass · custody/product keys on page · invent CSS brand

### Проверка
Operator can copy proof / Bearer / verify JSON without DevTools.
