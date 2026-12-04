# Package INDEX — capybara-dual-auth

**Epic:** [EPIC-SCR-CAPY-AUTH.md](EPIC-SCR-CAPY-AUTH.md)  
**Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md)  
**Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)  
**Gap (founder/pool UX):** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) G2/G7  
**Materialized:** `2026-11-20T08:29:19Z` · A1/B1 drafts `2026-11-25T13:44:45Z`

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| AUTH-01 | Challenge + address proof (SIWE-class) | Done | — |
| AUTH-02 | Supabase Auth user + bearer session | Done | AUTH-01 |
| AUTH-03 | DualAuthGate before RoleGate | Done | AUTH-02 |
| AUTH-04 | Bootstrap pool + founder | Done | AUTH-01, AUTH-02, AUTH-03 |
| AUTH-05 | Founder-first UX via dual Sign → one bootstrap | 🟢 Done Soft≠Live | AUTH-04 |
| AUTH-06 | Pool at bootstrap; no late pool API | 🟢 Done Soft≠Live | AUTH-05 |
| AUTH-07 | Bootstrap require verified proof (anti-forge) | 🟢 Done Soft≠Live (P3 2026-11-27T20:10:56Z) | soft AUTH-04/05 · soft PGDUR-03 |

**Порядок:** 01 → 02 → 03 → 04 → 05 → 06 · **07** Todo Soft≠Live.

**Operator lock (interview + 2026-11-25 + wave `2026-11-27T20:01:22Z`):** modules+tests first · bearer · Supabase Auth bind · **A1** keep single bootstrap · **B1** pool identity at bootstrap only · AUTH-07 verified-store gate · tip no flip Done 01…06.
