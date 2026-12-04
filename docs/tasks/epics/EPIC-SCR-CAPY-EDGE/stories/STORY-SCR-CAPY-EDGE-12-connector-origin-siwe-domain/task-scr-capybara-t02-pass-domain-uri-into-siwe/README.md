## Task workspace — `task-scr-capybara-t02-pass-domain-uri-into-siwe`

- Story: [`../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`](../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md)
- Prerequisite: t01 soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:29:40Z  
**Wave:** `pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-12 · `task-scr-capybara-t02-pass-domain-uri-into-siwe`  
**Scaffolded:** 2026-11-27T13:26:28Z  
---

## Task: implement — Pass domain/URI into SIWE builder

### Цель
Pass derived domain/URI into `issueChallenge` / `buildSiweClassMessage`.

### AC/DoD
- [x] AC-EDGE-12-01: domain = Connector signing host
- [x] AC-EDGE-12-02: URI = Connector signing origin (absolute)
- [x] AC-EDGE-12-04 soft: exact UTF-8 message remains signed payload

### Evidence
- `deriveSiweDomainUriFromOrigin` · challenge handler spreads `siweOpts` into `issueChallenge`
- harness: local + HTTPS Connector Origins
