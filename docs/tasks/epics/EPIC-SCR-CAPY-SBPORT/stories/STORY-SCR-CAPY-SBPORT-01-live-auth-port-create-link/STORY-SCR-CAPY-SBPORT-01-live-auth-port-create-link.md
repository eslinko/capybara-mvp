# STORY-SCR-CAPY-SBPORT-01 — Live SupabaseAuthPort create/link

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link · P3 2026-11-24T14:26:41Z)
- **Parent REQ:** [`../../../../../requirements/09-live-supabase-auth-port.md`](../../../../../requirements/09-live-supabase-auth-port.md) §1–2 · AC-S02
- **Architecture:** [`../../../../../architecture/09-live-supabase-auth-port/01-port-contract-and-bind.md`](../../../../../architecture/09-live-supabase-auth-port/01-port-contract-and-bind.md) · [`00-overview.md`](../../../../../architecture/09-live-supabase-auth-port/00-overview.md)
- **Depends:** soft AUTH-02 Done
- **Blocks:** SBPORT-02
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`
- **Package:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link`
- **Scaffolded:** `2026-11-24T13:59:25Z`
- **P1.3 picks:** `packages/core/src/auth/supabaseAuthPort.js` · soft `bindAddressToAuthUser.js` · `auth/index.js`

## Scope
- Replace residual throw with working live port using `@supabase/supabase-js` Admin Auth.
- `createOrLinkUser(proof)` → `{ userId, address, created }` same contract as memory double.
- Synthetic email `{normalizeAddress(address)}@capybara.local` + metadata.address.
- `admin.createUser`; on duplicate → resolve by email → `created: false`.
- Memory double remains for unit tests.

## Out of scope
- Host wiring (SBPORT-02) · Dockerfile dep alone (SBPORT-03) · HTTP route invent · DDL/journals · rebind · wallet UI

## Verified current state (post-P3)
- `createLiveSupabaseAuthPort` **Present** (`residual: false`)
- Memory double Present · legacy residual labeled
- `tests/unit/auth-live-supabase-auth-port.test.js` Present · npm test 491

## Acceptance Criteria
- [x] Live port create/link per arch-01 (AC-S02 contract)
- [x] Residual throw not the production live factory design
- [x] Unit coverage with injected/mocked Admin client or documented double — live project not required in this story alone

## Точки в коде
- `packages/core/src/auth/supabaseAuthPort.js`
- Soft: `bindAddressToAuthUser.js` · `auth/index.js`
- Tests: `tests/unit/auth-live-supabase-auth-port.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-live-factory-admin-client | 🟢 Done |
| t02 | task-scr-capybara-t02-synthetic-email-metadata | 🟢 Done |
| t03 | task-scr-capybara-t03-idempotent-duplicate-link | 🟢 Done |
| t04 | task-scr-capybara-t04-unit-admin-mock-double | 🟢 Done |

## Validation Gate
- [x] AC above + unit green; do **not** claim REQ-09 / Phase 2 Done from this story alone
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`](./story-acceptance-gate-STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md) **PASS** · Date 2026-11-24T14:26:41Z
