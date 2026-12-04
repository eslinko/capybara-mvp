# Story acceptance gate — STORY-SCR-CAPY-INV-03-gates-refusals

- **Story:** Gates and refusals
- **Package:** `pkg-000060-20261120-capy-inv-03-gates-refusals.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T11:49:40Z

`packages/core/src/invite/` — refusal matrix + CLI residual note (`cliResidual.js` / index JSDoc). Tests: `tests/unit/invite-gates-refusals.test.js`. `cd capybara && npm test` → **396 passing**. Host-agnostic modules only. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: non-parent → deny createInvite (AC-M01) | PASS |
| Unit: address role conflict → deny (FR-M03) | PASS |
| Unit: open Invite → family capability deny for `to` (AC-M06) | PASS |
| Unit: cannot change Invite.role after create (AC-M07) | PASS |
| Unit/doc: post-bootstrap required for createInvite (AC-M05) aligned with INV-01 | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
