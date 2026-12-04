# CLI coexistence — WalletRegistry adapter

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §1 (CLI inheritance / one contract)  
**Interview:** DP3 accepted (auto UX/arch)

## As-is (verified)

| Fact | Evidence |
|------|----------|
| Fixed wallet names | [`WalletRegistry.js:5-6`](../../../packages/core/src/WalletRegistry.js) `tristan`, `bastian`, `parent` |
| Resolve by name | [`WalletRegistry.js:22+`](../../../packages/core/src/WalletRegistry.js) |
| Env selects wallet | e.g. [`actions/index.js`](../../../packages/core/src/actions/index.js) `CAPYBARA_WALLET` |
| Hardcoded children | e.g. [`AdvanceLedgerAction.js:136-138`](../../../packages/core/src/actions/AdvanceLedgerAction.js) |
| Weak attribution | e.g. [`ActivityPayoutAction.js:370`](../../../packages/core/src/actions/ActivityPayoutAction.js) `validatedBy: 'parent'` |

## Target coexistence (DP3-B)

**Compatibility adapter** (temporary dual path):

1. When Membership store Absent: map env/registry wallet name → **seed Membership** in a single default family (addresses from config).  
2. Build ActorContext from that Membership; RoleGate runs as in production shape.  
3. `WalletRegistry.resolve` remains the address/key resolver for transfers until custody model changes (O-02 / later — not this package).  
4. Prefer Membership-backed actor when Present; adapter is fallback for operator CLI UX continuity.

## Deprecation

- Adapter is explicit technical debt.  
- Removal date **Unknown** (open U3) — requires operator decision after identity runtime (Phase 2) is live.  
- Do not leave “two forever worlds” (CLI ungated vs server gated).

## Attribution migration

Replace literal `'parent'` attribution with ActorContext membership id on new/updated journal writes when RoleGate path is used. Historical NDJSON rows may retain old shape (no silent rewrite required by REQ-03).

## Not in this doc

Rewriting all actions in this wave · deleting `.env` keys · multi-parent seed algorithm field list.
