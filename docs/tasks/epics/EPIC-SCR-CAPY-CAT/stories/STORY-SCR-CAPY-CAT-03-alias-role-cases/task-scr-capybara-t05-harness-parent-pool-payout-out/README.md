## Task workspace — `task-scr-capybara-t05-harness-parent-pool-payout-out`

- Story: [`../STORY-SCR-CAPY-CAT-03-alias-role-cases.md`](../STORY-SCR-CAPY-CAT-03-alias-role-cases.md)
- Prerequisite: CAT-01 CatalogAlias Present · CAT-02 decideWithCatalogAlias Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000063-20261120-capy-cat-03-alias-role-cases`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog CAT-03 · `task-scr-capybara-t05-harness-parent-pool-payout-out`  
**Scaffolded:** 2026-11-20T14:39:10Z  
---

## Task: implement — Harness parent pool.payout_out

### Цель
- Implemented: CAT-03 P3 2026-11-20T14:48:07Z · npm test 422 · alias role harness + residual

Parent + `pool.payout_out` → `payout.fixed_edu_daily` allow parent.

Target zone: `packages/core/src/roleGate/` + unit harness under `tests/unit/` (name TBD P3). Do **not** invent ALLOW_BY_ROLE expand.

### Code Facts
- decideWithCatalogAlias Present (CAT-02).
- ALLOW_BY_ROLE child false for family.members_settings; child true for debt / payout / journal (residual).
- createInvite: FAMILY_MEMBERS_SETTINGS Present.

### AC/DoD
- [x] parent + pool.payout_out → allow on payout.fixed_edu_daily

### Где менять
- `tests/unit/` (alias role harness + residual note)
- assert-only / comments for coexistence (createInvite) — no mandatory rewrite
- `packages/core/src/roleGate/` only if harness needs export (prefer existing)

### Out of scope
- MCP · Railway · REQ-01 balance · journal content · selective fine ids · UI · full AC-C02 Done claim

### Проверка
`cd capybara && npm test`
