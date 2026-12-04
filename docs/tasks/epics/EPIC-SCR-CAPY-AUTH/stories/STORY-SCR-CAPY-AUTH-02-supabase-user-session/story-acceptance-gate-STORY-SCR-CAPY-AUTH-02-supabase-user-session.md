# Story acceptance gate — STORY-SCR-CAPY-AUTH-02-supabase-user-session

- **Story:** Supabase Auth user + bearer session
- **Package:** `pkg-000055-20261120-capy-auth-02-supabase-user-session.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T08:51:06Z

`packages/core/src/auth/` — requireAuthEnvClasses/loadAuthEnvConfig (fail-closed), SupabaseAuthPort + memory double, live port labeled residual, bindAddressToAuthUser → SupabaseUserLink, BearerSessionStore issue/validate/logout. Consumes AUTH-01 AddressProof. No DualAuthGate. Tests: `tests/unit/auth-supabase-user-session.test.js`. `cd capybara && npm test` → **357 passing**. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Valid proof → Supabase Auth user create/link (AC-A02) — unit with Auth test double / fixture; live residual labeled if mock | PASS |
| Bearer session usable until logout/expiry (AC-A04) | PASS |
| Missing required env class → refuse bind/session (fail-closed) | PASS |
| No login private keys stored in app | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
