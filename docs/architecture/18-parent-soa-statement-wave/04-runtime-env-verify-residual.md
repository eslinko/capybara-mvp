# 04 — Runtime, env, verify, residual

**Package:** `18-parent-soa-statement-wave` · parent [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-12T15:46:26Z`

## Runtime topology (DP6 / DP7)

| Process | Start | Path to DB |
|---------|-------|------------|
| Family host + MCP | Existing `npm start` / host (consume REQ-07/13) | Shared services → Supabase via compose |
| CLI | `node cli/capybara.js` (local) | **Same** shared services + `.env` keys; not REST-to-host product channel |

**Packaging:** N/A — no new image deps; `@capybara/core` already in host image (same posture as arch-15).

## Env / fail-closed (DP7)

| Key | Role |
|-----|------|
| `SUPABASE_URL` | Project URL |
| `SUPABASE_SECRET_KEY` | Service key (primary) |
| `SUPABASE_SERVICE_ROLE_KEY` | Alias via `withSupabaseKeyAlias` when SECRET empty |

As-is cite: `host/authHttp.js` keyMap строки 83–84; `packages/core/src/journals/composeJournalStore.js` строки 94–117.

Fail-closed: нет валидного compose → **не** тихо писать/читать NDJSON как SoT.

## Verify surfaces (DP8)

| Surface | What |
|---------|------|
| Soft unit | Mapping store + statement/service contracts |
| Production entry | MCP statement tool (+ optional CLI) → same service |
| Honesty | Soft ≠ Phase 4 Done / REQ-18 Accept / invent Live Pass (AC-S08) |

## Deploy / residual

| Item | Disposition |
|------|-------------|
| MCP-07 / MHARD-04 Live Pass | **OOS** REQ-18 §4 — operator residual |
| REQ-15 confirm/schema Live | Consume; эта волна не заменяет AC-H* Pass |
| Bearer wipe after redeploy | Residual honesty (arch-15) — unchanged |

## Not in this doc

NEW STORY · invent evidence files · durable Bearer invent
