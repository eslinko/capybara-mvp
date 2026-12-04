# Auth user retest clean — Pass (clean experiment)

- **Date (UTC):** `2026-11-27T19:31:15Z`
- **Host:** `https://capybara-mvp.up.railway.app`
- **Supabase project:** `bqtehieerguidfyydhxt.supabase.co`
- **Checklist:** [`../AUTH-USER-RETEST-CLEAN.md`](../AUTH-USER-RETEST-CLEAN.md) · scenario Step 0

## Target

| Field | Value |
|-------|--------|
| Address | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` |
| Synthetic email | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef@capybara.local` |
| Auth `id` deleted | `51d5f0be-b546-40ae-aa61-665234e300aa` |

## Actions

1. Confirmed Postgres app tables empty: `families` / `memberships` / `invites` / `verified_address_proofs` / activity journals = **0** rows (no wipe needed).  
2. Deleted Auth user by Admin SQL `delete from auth.users where id = '51d5f0be-…'` (returned deleted row).  
3. Re-check: no `@capybara.local` Auth users for that id/email; no memberships for founder address.

## Honesty

| Claim | State |
|-------|-------|
| Clean Auth for founder synthetic email | **Pass** this session |
| Postgres family rows for experiment | Already empty — Pass |
| Family onboarding Done / REQ-12 Accept | **Not** claimed |
