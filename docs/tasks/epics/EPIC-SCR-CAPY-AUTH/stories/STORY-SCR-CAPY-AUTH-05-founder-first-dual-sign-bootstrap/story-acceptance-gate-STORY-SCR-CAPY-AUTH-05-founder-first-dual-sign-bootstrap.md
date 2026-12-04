# Story acceptance gate — STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap

- **Story:** Founder-first UX via dual Sign → one bootstrap (G2)
- **Package:** `pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T14:56:09Z

A1 contract Present (`FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md`). Scenario Step 1 + IDENTITY §3.2 aligned. Sign alone ≠ founder. Rejected A2 stated. AC-A05/A06 field separation unchanged. Live MetaMask/remote bootstrap Pass **not** invented. OPEN=0. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G2-01: REQ/scenario lock: Sign alone ≠ founder; bootstrap required for founder membership | PASS | FOUNDER-FIRST §3 · scenario Step 1 · IDENTITY §3.2 |
| AC-G2-02: Operator path documents dual AddressProof → one bootstrap (A1) without changing bootstrap AC-A05/A06 field separation | PASS | FOUNDER-FIRST §1–§2 · IDENTITY §3.2 |
| AC-G2-03: Explicit non-claim: no founder-only bootstrap invent | PASS | FOUNDER-FIRST §4 · rejected A2 |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
test -f capybara/docs/manuals/FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
