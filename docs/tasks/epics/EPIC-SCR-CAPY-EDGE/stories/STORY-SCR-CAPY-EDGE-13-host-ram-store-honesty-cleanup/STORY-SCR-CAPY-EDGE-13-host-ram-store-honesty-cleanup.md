# STORY-SCR-CAPY-EDGE-13 — Host RAM store honesty cleanup

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-27T20:26:10Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) honesty pointer · durability Soft = REQ-12/PGDUR
- **Architecture (Nested tech):** extend [`../../../../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md`](../../../../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md) + manual residual
- **Depends:** soft PGDUR-02
- **Blocks:** honest operator docs / no RAM-as-live-SoT claim
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`
- **Package:** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`
- **Scaffolded:** `2026-11-27T20:22:39Z`
- **Closed (P3):** `2026-11-27T20:26:10Z`
- **Lock:** Soft≠Live · ≠ invent Live Pass · tip no flip EDGE-08 Done · Memory classes inject-only (AC-P08)

## Scope
- `host/start.js` header matches Postgres Soft / FailClosed / memory-inject honesty.
- FailClosed path mounts `FailClosedVerifiedAddressProofStore` (not unlabeled Memory).
- Memory Membership/Invite/VerifiedProof remain inject-only (AC-P08).

## Out of scope
- Delete RAM store classes · rewrite CLI `walletRegistryAdapter` Memory default · invent Live Pass · tip flip EDGE-08 · epic tree scaffold

## Verified current state (Code Facts)
- `FailClosedVerifiedAddressProofStore` Present Soft≠Live
- FailClosed branches use FailClosed proof · inject Memory green
- Live Pass / EDGE-08 tip flip **not** claimed

## Acceptance Criteria
- [x] AC-E13-01: `start.js` comment matches compose (Postgres Soft / FailClosed / Live Residual)
- [x] AC-E13-02: production resolve without inject never claims Memory as primary SoT
- [x] AC-E13-03: FailClosed durable path does not mount unlabeled Memory proof SoT
- [x] AC-E13-04: unit inject Memory still green (AC-P08 class)
- [x] AC-E13-05: Soft≠Live · docs alone ≠ Live Pass

## Точки в коде
- [`../../../../../../host/start.js`](../../../../../../host/start.js) · [`../../../../../../host/authHttp.js`](../../../../../../host/authHttp.js)
- [`../../../../../../packages/core/src/auth/FailClosedVerifiedAddressProofStore.js`](../../../../../../packages/core/src/auth/FailClosedVerifiedAddressProofStore.js)
- [`../../../../../../tests/unit/edge13-host-ram-store-honesty.test.js`](../../../../../../tests/unit/edge13-host-ram-store-honesty.test.js)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-start-js-header-honesty | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-failclosed-proof-store-label | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-unit-inject-memory-green | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-manual-residual-one-liner | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC-E13-01…05 Soft PASS · Soft≠Live
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) **PASS** · Date 2026-11-27T20:26:10Z · npm 611

## Handoff
P3 Execute Done `2026-11-27T20:26:10Z` · tip pkg-000105 · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. VAL does not advance phases.
