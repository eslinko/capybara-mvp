# Story acceptance gate — STORY-SCR-CAPY-ROLE-03-actor-attribution

- **Story:** Actor attribution (ActivityPayout representative)
- **Package:** `pkg-000052-20261119-capy-role-03-actor-attribution.yaml`
- **Result:** PASS
- **Date:** 2026-11-19T22:06:25Z

`membership/attribution.js` + `ActivityPayoutAction` options.actor → `validatedBy` object with membershipId/role/address on gated writes. Thin harness: `action4ActivityPayoutGated`. Tests: `tests/unit/activity-payout-actor-attribution.test.js`. `cd capybara && npm test` → **333 passing**. Full writer sweep / historical NDJSON OOS. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit/integration: ActivityPayout parent mutation record includes distinct actor membership id (AC-R05) | PASS |
| Two different parent memberships produce different actor ids on otherwise equal ops (AC-R05) | PASS |
| No new role-escalation path | PASS |

## Commands (live verification 2026-11-19T22:06:25Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
