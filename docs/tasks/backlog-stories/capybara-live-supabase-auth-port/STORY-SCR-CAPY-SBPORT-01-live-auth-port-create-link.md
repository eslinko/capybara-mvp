# STORY-SCR-CAPY-SBPORT-01 — Live SupabaseAuthPort create/link

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000079 · P3 2026-11-24T14:26:41Z · gate PASS · npm 491)
- **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) §1–2 · AC-S02
- **Architecture:** [`../../architecture/09-live-supabase-auth-port/01-port-contract-and-bind.md`](../../architecture/09-live-supabase-auth-port/01-port-contract-and-bind.md) · [`00-overview.md`](../../architecture/09-live-supabase-auth-port/00-overview.md)
- **Proposal matrix:** C1 · C2 · AC-S02 — [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md)
- **Depends:** — (soft: AUTH-02 Done)
- **Blocks:** SBPORT-02
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-24T13:41:00Z`

## Scope
- Replace residual throw with working live port using `@supabase/supabase-js` Admin Auth.
- `createOrLinkUser(proof)` → `{ userId, address, created }` same contract as memory double.
- Synthetic email `{normalizeAddress(address)}@capybara.local` + metadata.address.
- `admin.createUser`; on duplicate → resolve by email → `created: false`.
- Memory double remains for unit tests.

## Out of scope
- Host wiring selection (SBPORT-02) · Dockerfile dep install alone (SBPORT-03) · HTTP route invent · DDL/journals · rebind · wallet UI

## Verified current state
- Live factory Present: `createLiveSupabaseAuthPort` (`residual: false`) in [`../../../../packages/core/src/auth/supabaseAuthPort.js`](../../../../packages/core/src/auth/supabaseAuthPort.js)
- Memory double Present; legacy residual labeled; [`bindAddressToAuthUser.js`](../../../../packages/core/src/auth/bindAddressToAuthUser.js) Present
- Units: `tests/unit/auth-live-supabase-auth-port.test.js` · npm 491

## Acceptance Criteria
- [x] Live port create/link per arch-01 (AC-S02 contract)
- [x] Residual throw not the production live factory design
- [x] Unit coverage with injected/mocked Admin client or documented double — live project not required in this story alone

## Точки в коде
- Target: `packages/core/src/auth/supabaseAuthPort.js` (live factory beside/replacing residual body)
- Consumer: `packages/core/src/auth/bindAddressToAuthUser.js`

## Dependencies
Soft: AUTH-02. Soft parallel: SBPORT-03 for runtime dep.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Live factory + Admin client | createOrLinkUser via service-role client |
| t02 | Synthetic email + metadata.address | normalizeAddress + `@capybara.local` |
| t03 | Idempotent duplicate→link | create then resolve on exists |
| t04 | Unit with Admin mock/double | memory double stays; live residual labeled if needed |

## Validation Gate
- [ ] AC above + unit green; do **not** claim REQ-09 / Phase 2 Done from this story alone
