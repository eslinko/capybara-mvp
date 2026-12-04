# Story acceptance gate — STORY-SCR-CAPY-CAT-01-catalog-alias

- **Story:** CatalogAlias + seed map
- **Package:** `pkg-000061-20261120-capy-cat-01-catalog-alias.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T14:20:09Z

`packages/core/src/roleGate/` — catalogAlias.js + catalogAliasSeed.js (AC-C06 export). Tests: `tests/unit/catalog-alias.test.js`. `cd capybara && npm test` → **405 passing**. Deny-always mint/deploy kind reserved (CAT-02 wire). P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: representative §3 ids from seed map resolve to documented coarse (AC-C01 trace) | PASS |
| Unit: unmapped (`family.overview`, `advance.*`) → deny fail-closed | PASS |
| Unit: coarse passthrough (`profile.self`, `debt`, …) unchanged | PASS |
| Unit: `family.invite_member` → `family.members_settings` (no new RoleGate id) | PASS |
| Documented successor path for AC-C06 = alias map (not chat text) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
