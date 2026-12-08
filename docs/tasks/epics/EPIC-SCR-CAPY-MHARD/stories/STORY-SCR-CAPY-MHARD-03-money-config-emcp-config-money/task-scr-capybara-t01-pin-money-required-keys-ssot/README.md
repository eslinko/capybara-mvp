## Task workspace — `task-scr-capybara-t01-pin-money-required-keys-ssot`

- Story: [`../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`](../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** 🟢 Done
**Closed:** 2026-11-29T10:22:38Z
**Wave:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-03 · `task-scr-capybara-t01-pin-money-required-keys-ssot`
**Scaffolded:** 2026-11-28T10:40:29Z
---

## Task: implement — Pin money required-key SSOT Soft≠Live (Q6 · AC-H06)

### Цель
Pin Present `REQUIRED_KEYS` / `validateCapybaraEnv` Soft≠Live (Q6 · AC-H06)

### Code Facts
- `REQUIRED_KEYS` Present (`build.js`) Soft≠Live
- `MONEY_KEY_CLASS_BY_KEY` Present Soft≠Live

### AC/DoD
- [x] SSOT money keys (AC-H06)
- [x] Soft≠Live · ≠ invent new money surface

### Где менять
- `packages/core/src/config/build.js`

### Out of scope
- invent new money surface · invent DualAuth · invent Live Pass

### Проверка
SSOT Soft≠Live · npm **683**
