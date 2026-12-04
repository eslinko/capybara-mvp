# Package INDEX — capybara-live-supabase-auth-port

**Epic:** [EPIC-SCR-CAPY-SBPORT.md](EPIC-SCR-CAPY-SBPORT.md)  
**Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md)  
**Architecture:** [`../../architecture/09-live-supabase-auth-port/00-overview.md`](../../architecture/09-live-supabase-auth-port/00-overview.md)  
**Proposal (approved):** [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md)  
**Materialized:** `2026-11-24T13:41:00Z`

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| SBPORT-01 | Live `SupabaseAuthPort` Admin create/link | 🟢 Done (pkg-000079 · P3 2026-11-24T14:26:41Z · npm 491) | — (soft: AUTH-02 Done) |
| SBPORT-02 | Host config→live; no silent memory | 🟢 Done (pkg-000080 · P3 2026-11-24T14:34:56Z · npm 499) | SBPORT-01 |
| SBPORT-03 | `@supabase/supabase-js` in core + host image | 🟢 Done (pkg-000081 · P3 2026-11-24T14:42:02Z · npm 504) | soft SBPORT-01 |
| SBPORT-04 | Live proof honesty / AC-S05 gate | 🟢 Done (pkg-000082 · P3 2026-11-24T14:50:14Z) | SBPORT-02, SBPORT-03 |
| SBPORT-05 | Live Supabase Auth bind proof (REQ-09 Accepted) | 🟢 Done (operator Pass · 2026-11-25T12:46:15Z) | SBPORT-01…04 |

**Порядок:** (01 ∥ 03) → 02 → 04 → 05 (live bind).

**Operator lock (arch-09):** synthetic email `{normalizeAddress}@capybara.local` · Admin create/link · config Present → live port · no silent memory · env `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ alias) / `CAPY_BEARER_SECRET` · unit ≠ Done.
