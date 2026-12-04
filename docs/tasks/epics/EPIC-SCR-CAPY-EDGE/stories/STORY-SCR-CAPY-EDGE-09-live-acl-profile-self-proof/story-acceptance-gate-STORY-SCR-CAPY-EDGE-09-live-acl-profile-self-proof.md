# Story acceptance gate — STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof

- **Story:** Live ACL `profile.self` proof (G9)
- **Package:** `pkg-000091-20261125-capy-edge-09-live-acl-profile-self-proof.yaml`
- **Result:** **PASS** · disposition **Residual continued** (founder/cast)
- **Date:** 2026-11-25T15:52:36Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED

Live unauth deny **Pass** recorded (Railway 401 DualAuth). Founder allow + optional cast **Residual** — Bearer/cast not exercised this P3 · do not invent Pass. AC-I06 honesty Present. REQ-08 Accepted / Phase 2 Done **not** claimed.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G9-01: Live unauth `profile.self` → deny (record evidence) | **PASS** | [`docs/manuals/evidence/live-acl-profile-self-unauth-deny-result.md`](../../../../../manuals/evidence/live-acl-profile-self-unauth-deny-result.md) · HTTP 401 `EAUTH_DUAL_DENY` |
| AC-G9-02: Live authed founder (post-bootstrap) → allow subject to role ACL (record evidence) | **Residual** | [`docs/manuals/evidence/live-acl-profile-self-residual.md`](../../../../../manuals/evidence/live-acl-profile-self-residual.md) — Bearer not exercised |
| AC-G9-03: Optional when cast Present: child deny/allow per catalog honesty | **Residual / skip** | Cast live Pass Absent this session — honesty skip |
| AC-G9-04: AC-I06 honesty: npm test ≠ REQ-08 Done / Phase 2 Done invent | **PASS** | [`LIVE-ACL-PROFILE-SELF-PROOF.md`](../../../../../manuals/LIVE-ACL-PROFILE-SELF-PROOF.md) · unit `edge09-live-acl-profile-self-honesty.test.js` |

## OPEN

0 TASKED · Residual labeled: R-G9-FOUNDER-ALLOW · R-G9-CAST (optional).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
