## Task workspace — `task-scr-capybara-t04-public-base-url-domain`

- Story: [`../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md)
- Prerequisite: t01 mint

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-02 · `task-scr-capybara-t04-public-base-url-domain`  
**Scaffolded:** 2026-11-24T08:16:57Z  
---

## Task: implement — Public base URL + domain (C8)

### Цель
Require `CAPY_PUBLIC_BASE_URL` (absolute HTTPS origin) for mint; issueChallenge with `domain` = hostname from base URL and `uri` = `{base}/sign` (no token in signed URI). Missing base → mint fail-closed. Do not invent AC.

### Code Facts
- Arch-02 locks `CAPY_PUBLIC_BASE_URL` + mint secret.
- Soft env names from arch — do not invent new names.

### AC/DoD
- [x] Mint fail-closed without `CAPY_PUBLIC_BASE_URL`
- [x] Absolute sign URL returned; domain/uri C8 on issueChallenge

### Где менять
- mint handler in `host/signHttp.js` (or dedicated mint module)

### Out of scope
- Hard Origin header bind residual · invent env names.

### Проверка
`cd capybara && npm test`
