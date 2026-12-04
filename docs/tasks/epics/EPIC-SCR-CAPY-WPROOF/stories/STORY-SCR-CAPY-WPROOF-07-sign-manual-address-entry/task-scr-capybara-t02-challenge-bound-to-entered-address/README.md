## Task workspace — `task-scr-capybara-t02-challenge-bound-to-entered-address`

- Story: [`../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`](../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md)
- Prerequisite: t01 manual address UX (or same wave compose)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:23:34Z  
**Wave:** `pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-07 · `task-scr-capybara-t02-challenge-bound-to-entered-address`  
**Scaffolded:** 2026-11-25T15:16:55Z  
---

## Task: implement — Challenge bound to entered address

### Цель
Proof is for typed address only; MM account mismatch → fail-closed. Arch: `01-personal-sign-and-verify.md`.

### Code Facts
- `POST /sign/{token}/bind-address` rebinds challenge — `host/signHttp.js`
- `SignTokenStore.rebindChallenge` — `host/signTokenStore.js`
- Client mismatch fail-closed — `host/signClient.js` + `/sign/client.js`

### AC/DoD
- [x] AC-G5-02: Resulting proof is for the entered address only; account mismatch → fail-closed
- [x] AC-G5-03: No product/pool private keys on page (REQ-07/10 invariant)

### Где менять
- `capybara/host/signHttp.js` · `signTokenStore.js` · `signClient.js`
- reuse arch-01 `personal_sign` / verify — no crypto fork

### Out of scope
- Custody keys on page · invent parallel verify contract · invent live MetaMask Pass

### Проверка
`tests/unit/host-sign-manual-address.test.js` bind + mismatch + verify typed address.
