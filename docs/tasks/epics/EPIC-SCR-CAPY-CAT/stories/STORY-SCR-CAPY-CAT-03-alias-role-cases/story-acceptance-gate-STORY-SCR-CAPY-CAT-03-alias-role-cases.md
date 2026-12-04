# Story acceptance gate — STORY-SCR-CAPY-CAT-03-alias-role-cases

- **Story:** Alias role cases + coexistence
- **Package:** `pkg-000063-20261120-capy-cat-03-alias-role-cases.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T14:48:07Z

Unit harness: `tests/unit/catalog-alias-role-cases.test.js` via `decideWithCatalogAlias`. Residual AC-C02 honesty documented (no full Done claim). Coexistence: createInvite stays FAMILY_MEMBERS_SETTINGS. `cd capybara && npm test` → **422 passing**. ALLOW_BY_ROLE not expanded. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: child + `family.invite_member` → deny (via alias → members_settings) | PASS |
| Unit: child + `advance.create` (or any `advance.*`) → deny (unmapped) | PASS |
| Unit: child + `debt.repay` → RoleGate allow on coarse `debt` (AC-C03 role surface) | PASS |
| Unit: child + `history.self` → allow on `family.journal` (AC-C04 role surface) | PASS |
| Unit: parent + `pool.payout_out` → maps to coarse payout path allow for parent | PASS |
| Document residual: child deny for `debt.create` / pool-out incomplete under coarse-only | PASS |
| No mandatory rewrite of INV/AUTH coarse call sites | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
