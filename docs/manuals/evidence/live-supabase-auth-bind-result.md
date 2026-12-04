# Live Supabase Auth bind — Pass (SBPORT-05 / AC-S05)

- **Date (UTC):** `2026-11-25T12:38:54Z` (Auth user `created_at`) · recorded `2026-11-25T12:46:15Z`
- **Story:** `STORY-SCR-CAPY-SBPORT-05-live-supabase-bind-proof`
- **Host:** `https://capybara-mvp.up.railway.app` (Railway · REQ-07)
- **Deploy note:** SBPORT-01…03 code live; host image **Node 22** (supabase-js WebSocket — Node 20 boot failed)
- **Supabase project:** `bqtehieerguidfyydhxt.supabase.co` (real project)
- **Channel:** A — desktop MetaMask extension · Sign UI `Verified. Address: 0xbd9a51792c36d21dc203320d7055ed8e305e41ef`
- **REQ-10 Sign:** Present (same address as Channel A evidence)
- **`POST /auth/verify` live bind:** **PASS**

## Auth user (Admin API / `auth.users`)

| Field | Value |
|-------|-------|
| `id` (userId) | `a3c92563-d575-4b8c-a89a-0f7b717e5274` |
| `email` | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef@capybara.local` |
| `user_metadata.address` | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` |
| `app_metadata.address` | `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` |
| `email_confirmed_at` | `2026-11-25T12:38:54.030108Z` |
| `created_at` | `2026-11-25T12:38:54.015049Z` |

## Honesty

| Claim | State |
|-------|-------|
| Live bind Pass (Railway + real Supabase + Sign→verify→real `userId`) | **PASS** |
| Memory / unit green alone | ≠ this Pass |
| Prior residual | Superseded — [`live-supabase-auth-bind-residual.md`](live-supabase-auth-bind-residual.md) |
| Phase 2 Done (full identity runtime) | **Not** claimed — REQ-08 live ACL residual remains |

## Checklist (honesty §2)

1. `GET /health` → `{"ok":true}` · `auth_env_ok=true` — Pass  
2. REQ-10 Channel A Sign on same host — Pass  
3. `POST /auth/verify` → bind — Pass  
4. Real Supabase Auth `userId` Present — Pass  
5. This evidence file — Present  
