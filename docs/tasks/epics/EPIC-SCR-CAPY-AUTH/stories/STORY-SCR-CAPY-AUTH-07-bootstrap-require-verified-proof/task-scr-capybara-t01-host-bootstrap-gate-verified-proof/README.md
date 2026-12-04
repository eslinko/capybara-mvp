## Task workspace — `task-scr-capybara-t01-host-bootstrap-gate-verified-proof`

- Story: [`../STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md`](../STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T20:10:56Z  
**Wave:** `pkg-000103-20261127-capy-auth-07-bootstrap-require-verified-proof`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-07 · `task-scr-capybara-t01-host-bootstrap-gate-verified-proof`  
**Scaffolded:** 2026-11-27T20:07:14Z  
---

## Task: implement — Host bootstrap gate → verifiedProofStore

### Code Facts
- `host/authHttp.js` `resolveBootstrapProof` object-path → `assertVerifiedProofRecorded` Present
- Soft≠Live

### AC/DoD
- [x] AC-A07-01: missing durable verified row → reject (`EAUTH_BOOTSTRAP_*`)
- [x] AC-A07-03: address mismatch vs stored row → reject

### Проверка
Soft≠Live · acceptance-verification PASS
