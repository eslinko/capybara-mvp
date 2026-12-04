# EPIC-SCR-CAPY-SBPORT — Live Supabase Auth port (Phase 2)

> **Профиль:** live-supabase-auth-port · **Префикс story:** `STORY-SCR-CAPY-SBPORT-01..05`  
> **Backlog source:** [EPIC-SCR-CAPY-SBPORT.md](../../backlog-stories/capybara-live-supabase-auth-port/EPIC-SCR-CAPY-SBPORT.md)  
> **Parent REQ:** [`../../../requirements/09-live-supabase-auth-port.md`](../../../requirements/09-live-supabase-auth-port.md) (**Accepted** `2026-11-25`)  
> **Architecture:** [`../../../architecture/09-live-supabase-auth-port/00-overview.md`](../../../architecture/09-live-supabase-auth-port/00-overview.md)  
> **Proposal:** [`../../../analysis/proposal-sbport-stories-2026-11-24.md`](../../../analysis/proposal-sbport-stories-2026-11-24.md)  
> **Active pkg (SBPORT-04 tip):** `pkg-000082-20261124-capy-sbport-04-live-proof-honesty` · **SBPORT-05:** operator evidence Done `2026-11-25T12:46:15Z`  
> **Scaffolded:** `2026-11-24T13:59:25Z` · **EXTEND SBPORT-02:** `2026-11-24T14:29:45Z` · **EXTEND SBPORT-03:** `2026-11-24T14:38:48Z` · **EXTEND SBPORT-04:** `2026-11-24T14:44:58Z`

## Зачем

Replace residual live Auth port with working `@supabase/supabase-js` Admin create/link after address proof; wire host when env Present (no silent memory); package dep; honesty unit green ≠ REQ-09 Done. Not journals DDL, not rebind, not MCP.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [SBPORT-01 — Live Auth port create/link](stories/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md) | soft AUTH-02 | pipeline | 🟢 Done (pkg-000079 · P3 2026-11-24T14:26:41Z · npm 491) |
| 02 | [SBPORT-02 — Host config→live; no silent memory](stories/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md) | SBPORT-01 (soft 03) | pipeline | 🟢 Done (pkg-000080 · P3 2026-11-24T14:34:56Z · npm 499) |
| 03 | [SBPORT-03 — `@supabase/supabase-js` in core + host image](stories/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md) | soft SBPORT-01 | pipeline | 🟢 Done (pkg-000081 · P3 2026-11-24T14:42:02Z · npm 504) |
| 04 | [SBPORT-04 — Live proof honesty / AC-S05 gate](stories/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md) | SBPORT-02, SBPORT-03 | pipeline | 🟢 Done (pkg-000082 · P3 2026-11-24T14:50:14Z) |
| 05 | [SBPORT-05 — Live bind proof](../../backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-05-live-supabase-bind-proof.md) | SBPORT-01…04 | operator evidence | 🟢 Done (`2026-11-25T12:46:15Z` · Pass evidence) |

## Epic Goal

- [x] Live `SupabaseAuthPort` Admin create/link
- [x] Host config→live; no silent memory
- [x] `@supabase/supabase-js` in core + host image
- [x] Live proof honesty / AC-S05 gate
- [x] Live Supabase Auth bind proof (REQ-09 Accepted)

## Operator locks

Bind key `{normalizeAddress(address)}@capybara.local` + metadata.address · Admin createUser; duplicate → resolve by email · Config Present → live; missing → fail-closed · Env `SUPABASE_URL` · `SUPABASE_SECRET_KEY` (+ service-role alias) · `CAPY_BEARER_SECRET`.

## Out of epic

DDL/journals Phase 3 · rebind · MCP · wallet UI · HTTP route invent · REQ-08 ACL residual · REQ-10 body.

## Порядок

(01 ∥ 03) → 02 → 04 → 05.
