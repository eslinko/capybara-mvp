# Package INDEX — capybara-family-invite

**Epic:** [EPIC-SCR-CAPY-INV.md](EPIC-SCR-CAPY-INV.md)  
**Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md)  
**Architecture:** [`../../architecture/05-family-membership-parent-adds-child/00-overview.md`](../../architecture/05-family-membership-parent-adds-child/00-overview.md)  
**Gap (host onboarding):** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md)  
**Materialized:** `2026-11-20T11:15:53Z` · INV-06 Done `2026-11-25T15:39:12Z` (pkg-000089)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| INV-01 | Invite entity + createInvite | 🟢 Done (pkg-000058) | — |
| INV-02 | Bind invitee via dual-auth → membership | 🟢 Done (pkg-000059) | INV-01 |
| INV-03 | Gates and refusals | 🟢 Done (pkg-000060) | INV-01 |
| INV-04 | Host HTTP createInvite | 🟢 Done (pkg-000086 · P3 2026-11-25T15:09:37Z) | INV-01…03 · bootstrapped family |
| INV-05 | Host Sign/verify accepts invite → membership+role | 🟢 Done (pkg-000088 · P3 2026-11-25T15:32:18Z) | INV-04 |
| INV-06 | Co-parent Miguel env + scenario | 🟢 Done (pkg-000089 · P3 2026-11-25T15:39:12Z) | INV-04 · INV-05 |
| INV-07 | API/test family cast completion | 🔵 Todo (REQ-11 · G-POC-05) | WPROOF-09 · INV-04/05 · soft INV-06 |

**Порядок:** 01 → (02 ∥ 03) → 04 → 05 → 06 → **07**.

**Operator lock:** Invite entity `{ from, to, role, familyId }` · role frozen · lookup by `to` · parent gate = `family.members_settings` · host HTTP + verify accept = INV-04/05 Done · INV-06 Done · INV-07 = API/test cast completion (REQ-11 G-POC-05).
