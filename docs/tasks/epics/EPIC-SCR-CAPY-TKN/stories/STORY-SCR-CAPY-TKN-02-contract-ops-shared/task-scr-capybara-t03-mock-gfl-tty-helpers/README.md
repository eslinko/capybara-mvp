## Task workspace — `task-scr-capybara-t03-mock-gfl-tty-helpers`

- Story: [`../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`](../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000019-20261013-capy-tkn-02-contract-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-02 · t03  
**Scaffolded:** 2026-10-13T11:41:27Z  
**Closed:** 2026-10-13T12:19:50Z  
---

## Task: Mock / gfl + TTY helpers

### Цель
`assertGflOrMockSimulate(mode)` and `confirmGflReality(router, summary)`. Mock path returns a structured «would …» result without send. TTY only when `gfl_reality` and interactive. Helpers usable by both actions 51 and 52. Functions documented.

### Code Facts
- `ALLOWED_CAPY_MODES` is `mock` | `gfl_reality` in `capybara/packages/core/src/config/build.js` L19.
- TTY: `capybara/packages/core/src/daily-payments/confirmPayment.js` `confirmPayment` throws `TTY_REQUIRED` when `!isTty` (L39–L54). Callers: `DailyPaymentsAction.js` L9/L244, `ChargeToPoolAction.js` L6/L152.
- Mock without send: `CapyToken.transfer` when `mode !== 'gfl_reality'` logs `[MOCK] would transfer …` (`capybara/packages/core/src/CapyToken.js` L116–L128). No shared would-* object for deploy/mint yet.

### AC/DoD
- [x] Mock vs gfl helpers usable by both actions
- [x] functions documented; TTY only when gfl_reality and interactive
- [x] mock path returns structured «would …» without send

### Где менять
- `capybara/packages/core/src/contract-ops/` (same module as t01)

### Out of scope
- Full deploy/mint execute bodies (TKN-03/04)

### Проверка
`cd capybara && npm test` (full suite at t04).
