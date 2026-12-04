## Task workspace — `task-scr-capybara-t01-proof-writer-after-verify`

- Story: [`../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`](../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md)
- Prerequisite: soft PGDUR-01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:33:58Z  
**Wave:** `pkg-000100-20261127-capy-pgdur-03-verified-proof-persist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-03 · `task-scr-capybara-t01-proof-writer-after-verify`  
**Scaffolded:** 2026-11-27T18:28:13Z  
---

## Task: implement — Proof writer after verify

### Цель
After successful `verifyAddressProof` / host `/auth/verify`, insert row into `verified_address_proofs` (`address`, `challengeId`, `verifiedAt` + server id).

### Code Facts
- `packages/core/src/auth/PostgresVerifiedAddressProofStore.js` Present (P3)
- `host/authHttp.js` `/auth/verify` persists via `verifiedProofStore.addVerifiedProof`
- Table `verified_address_proofs` Present (PGDUR-01)

### AC/DoD
- [x] AC-P03: verified proofs persist in Postgres (`verified_address_proofs`) after successful verify

### Где менять
- `capybara/packages/core/src/auth/` · `host/authHttp.js`

### Out of scope
- Durable pending challenges · invent columns beyond AddressProof + server id · invent signatures · membership adapters body (PGDUR-02)

### Проверка
Successful verify → row insert · Soft≠Live · acceptance-verification PASS
