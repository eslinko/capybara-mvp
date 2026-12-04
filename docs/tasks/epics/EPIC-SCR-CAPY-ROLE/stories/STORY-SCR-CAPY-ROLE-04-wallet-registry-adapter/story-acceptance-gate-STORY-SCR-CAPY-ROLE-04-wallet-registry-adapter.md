# Story acceptance gate — STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter

- **Story:** WalletRegistry / env compatibility adapter
- **Package:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter.yaml`
- **Result:** PASS
- **Date:** 2026-11-19T22:12:08Z

`membership/walletRegistryAdapter.js` seeds default-family Memberships from wallet names + config addresses, builds ActorContext for RoleGate, prefers Membership-backed actor when Present. `WalletRegistry.resolve` unchanged. Deprecation note in `docs/ARCHITECTURE.md` (removal Unknown). Tests: `tests/unit/wallet-registry-membership-adapter.test.js`. `cd capybara && npm test` → **340 passing**. No `.env` keys deleted. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: map parent/tristan/bastian → Membership roles parent/child with config addresses | PASS |
| Unit: RoleGate receives ActorContext from adapter without Membership persistence | PASS |
| Model still allows ≥2 children/parents without requiring those literal names as sole identity (AC-R02) | PASS |

## Commands (live verification 2026-11-19T22:12:08Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
