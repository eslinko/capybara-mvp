# Story acceptance gate — STORY-SCR-CAPY-CAT-02-deny-always-bind

- **Story:** Deny-always mint/deploy + alias bind order
- **Package:** `pkg-000062-20261120-capy-cat-02-deny-always-bind.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T14:32:57Z

`packages/core/src/roleGate/` — TOKEN_* deny-always + `decideWithCatalogAlias` / `runWithCatalogAliasThenRoleGate`. Tests: `tests/unit/catalog-deny-always-bind.test.js`. `cd capybara && npm test` → **412 passing**. ALLOW_BY_ROLE not expanded. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: parent + child + `token.mint` → deny (AC-C05) | PASS |
| Unit: parent + child + `token.deploy` → deny (AC-C05) | PASS |
| Unit: §3 mapped id reaches RoleGate coarse path (not unknown before alias) | PASS |
| Unit: `membership.change_role` still deny | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
