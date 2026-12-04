## Task workspace — `task-scr-capybara-t06-start-honesty-regex`

- Story: [`../STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](../STORY-SCR-CAPY-INV-04-host-http-create-invite.md)
- Prerequisite: INV-04 P3 Done · P4 audit OPEN=`G-INV-04-START-HONESTY-REGEX`
- Gap: `G-INV-04-START-HONESTY-REGEX` (Medium)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capyinv04_audit_followup` (P5 · tip pkg-000086 immutable)  
**Skill declared:** javascript-pro  
**Decision Ref:** audit INV-04 · `G-INV-04-START-HONESTY-REGEX` · `task-scr-capybara-t06-start-honesty-regex`  
**Scaffolded:** 2026-11-25T15:13:21Z  
**Closed:** 2026-11-25T15:14:24Z  
---

## Task: fix — start.js honesty ↔ host-entry regex

### Цель
Restore `host/start.js` honesty so EDGE-05/HOST-01 tests matching `/≠ Phase 2 Done|not claimed/i` pass **and** keep AC-I06 / AC-G3-05 (family onboarding Done non-claim). Re-green full `npm test`. Correct stale npm **513** claim on gate/bullrun/run-summary if still falsified.

### Code Facts
- `host/start.js`: `≠ Phase 2 Done; family onboarding Done not claimed` — matches regex + AC-G3-05
- `npm test` **513** passing (P6 live)

### AC/DoD
- [x] `host/start.js` contains contiguous honesty matching `/≠ Phase 2 Done|not claimed/i`
- [x] AC-G3-05 / AC-I06 non-claims remain (family onboarding Done · Phase 2 Done not claimed)
- [x] `cd capybara && npm test` green
- [x] Gate / bullrun / run-summary npm count honest vs live suite (**513**)

### Где менять
- `host/start.js` (comment honesty)
- docs honesty: gate · bullrun · run-summary npm count

### Out of scope
- Invent Phase 2 Done · invent family onboarding Done · opaque token · INV-05 · live Tristan/Bastian Pass · change active pkg pointer

### Проверка
`cd capybara && npm test` → **513** · host-entry Phase 2 honesty Pass.
