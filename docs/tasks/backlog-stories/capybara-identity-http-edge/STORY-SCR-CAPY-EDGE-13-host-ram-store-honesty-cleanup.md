# STORY-SCR-CAPY-EDGE-13 — Host RAM store honesty cleanup

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup`
- **Epic:** `EPIC-SCR-CAPY-EDGE` (backlog only — **name≠create** epic tree)
- **Status:** 🟢 Done (P3 2026-11-27T20:26:10Z) · gate PASS · OPEN=0 · Soft≠Live · await OP P4 · source retained
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) honesty pointer · durability Soft = REQ-12/PGDUR
- **Architecture (Nested tech):** extend [`../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md`](../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md) + manual residual
- **Depends:** soft PGDUR-02
- **Blocks:** honest operator docs / no RAM-as-live-SoT claim
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T20:01:22Z`

## Scope
- Fix obsolete production honesty: [`../../../../host/start.js`](../../../../host/start.js) header still claims Membership/Invite in-memory residual — contradict Soft PGDUR-02 compose (Postgres | FailClosed).
- Align FailClosed membership path so `verifiedProofStore` is **not** silent unlabeled Memory-as-durable (FailClosed proof store **or** explicit non-durable label in presence).
- Keep `MembershipStore` / `InviteStore` / `VerifiedAddressProofStore` classes for **inject-only** unit doubles (AC-P08).
- Document partial-inject XOR (membership/invite inject ⇒ memory branch in `resolveMembershipInviteStores`) as **test-only**.

## Out of scope
- Delete RAM store classes · rewrite CLI `walletRegistryAdapter` Memory default · invent Live Pass · tip flip EDGE-08 · epic tree scaffold

## Verified current state (Code Facts)
- Production: [`server.js`](../../../../host/server.js) passes `tryLoadSupabaseCreateClient` → Postgres when config Present; else FailClosed — **not** silent Memory primary.
- Memory `new MembershipStore()` / `InviteStore` / `VerifiedAddressProofStore` in [`authHttp.js`](../../../../host/authHttp.js) `resolveMembershipInviteStores` (~410–417) — inject / fallback branches.
- FailClosed membership still mounts Memory verified proof (~410 + FailClosed branches) — honesty gap.
- [`start.js`](../../../../host/start.js) L9 comment stale vs Soft PGDUR-02.
- Unit inject Memory must remain green (AC-P08).

## Acceptance Criteria
- [x] AC-E13-01: `start.js` comment matches compose (Postgres Soft / FailClosed / Live Residual)
- [x] AC-E13-02: production resolve without inject never claims Memory as primary SoT
- [x] AC-E13-03: FailClosed durable path does not mount unlabeled Memory proof SoT
- [x] AC-E13-04: unit inject Memory still green (AC-P08 class)
- [x] AC-E13-05: Soft≠Live · docs alone ≠ Live Pass

## Nested tech
- Arch-12 `04-migration-coexistence-residual.md` honesty addendum: RAM = inject/test; production = FailClosed | Postgres.
- Patch [`../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`](../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md) one-liner → EDGE-13 / Soft adapters Present · Live Residual continued.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | start.js header honesty | `host/start.js` |
| t02 | FailClosed proof store / label | `resolveMembershipInviteStores` · optional FailClosed proof double |
| t03 | Unit inject Memory green | `tests/unit/` AC-P08 |
| t04 | Manual residual one-liner | MEMBERSHIP residual · REQ-08 pointer |

## Validation Gate (when implemented)
- [x] t01–t04 Done · AC-E13-01…05 Soft PASS
- Soft≠Live · ≠ invent Live Pass · tip no flip EDGE-08 Done

## Handoff
P3 Execute Done `2026-11-27T20:26:10Z` · tip pkg-000105 · gate PASS · npm 611 · Soft≠Live · await OP P4 · source retained.
