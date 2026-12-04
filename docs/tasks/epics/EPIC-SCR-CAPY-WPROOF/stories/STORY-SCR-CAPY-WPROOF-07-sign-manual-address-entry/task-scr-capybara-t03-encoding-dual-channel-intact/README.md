## Task workspace — `task-scr-capybara-t03-encoding-dual-channel-intact`

- Story: [`../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`](../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md)
- Prerequisite: t01–t02 typed address bind

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:23:34Z  
**Wave:** `pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-07 · `task-scr-capybara-t03-encoding-dual-channel-intact`  
**Scaffolded:** 2026-11-25T15:16:55Z  
---

## Task: implement — Encoding / dual-channel intact

### Цель
No crypto fork; Channel A/B encoding unchanged. Arch: `02-channels-and-sign-token.md` · REQ-10.

### Code Facts
- `/sign/client.js` still `utf8ToHex` + `personal_sign` params `[data, address]`
- Golden vector unchanged — `personalSignEncoding` / fixture

### AC/DoD
- [x] AC-G5-04: Channel A/B encoding unchanged (REQ-10)

### Где менять
- Preserve encoding in `host/signHttp.js` / `personalSignEncoding.js`
- cite arch-02 · do not invent alternate message encoding

### Out of scope
- Crypto fork · Channel A/B procedure rewrite invent · invent live Pass

### Проверка
Golden hex + client.js encoding assertions in `host-sign-manual-address.test.js`.
