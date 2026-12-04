# Story acceptance gate — STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters

- **Story:** Membership + Invite Postgres adapters (host fail-closed)
- **Package:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T18:22:09Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **582** passing · PGDUR-02 harness Pass

Postgres Membership/Invite adapters via supabase-js; `createAuthRuntime` fail-closed without silent RAM SoT; memory doubles injectable. Soft≠Live — ≠ invent REQ-12 Done / Live Pass / Phase 3 Done.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P01: production host primary = Postgres families/memberships | **PASS** | `PostgresMembershipStore` · host compose createClient |
| AC-P02: invites durable in `invites` | **PASS** | `PostgresInviteStore` · unit round-trip |
| AC-P06: fail-closed missing/invalid config | **PASS** | `FailClosed*` · resolveMembershipInviteStores |
| AC-P08: memory doubles injectable; ≠ Phase 3 Done | **PASS** | opts inject · harness honesty |
| AC-P07 class: secrets not in health/auth error bodies | **PASS** | sanitizePublicAuthMessage |

## OPEN

0 TASKED · Soft≠Live residual (Live redeploy / REQ-12 Done → PGDUR-05) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
