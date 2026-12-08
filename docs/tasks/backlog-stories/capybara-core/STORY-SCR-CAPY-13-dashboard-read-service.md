# STORY-SCR-CAPY-13 — Dashboard / family snapshot read (Postgres + RPC)

## Meta
- **Key:** `STORY-SCR-CAPY-13-dashboard-read-service`
- **Epic:** `EPIC-SCR-CAPY-CORE` (legacy epic name retained Soft≠Live · execution = Target Path Phase 4/5 Soft≠Live)
- **Status:** 🔵 Todo Soft≠Live
- **Parent REQ soft:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) · soft [`16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) · soft [`13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md)
- **Depends:** soft JCUT-01 (store-first) · soft JNORM-11 (columns-primary list Soft≠Live) · soft MCP-09 (balance SSOT Soft≠Live)
- **Blocks:** operator family snapshot Soft≠Live · soft MCP compose honesty Soft≠Live
- **Execution skill:** `javascript-pro`
- **Retarget:** `2026-12-08` — Express/Mongo/SPA dashboard cancelled Soft≠Live · retarget PostgresJournalStore + RPC Soft≠Live

## Зачем
Один read-only snapshot: балансы детей/пула (RPC) + recent journal activity из Postgres store — без private keys в readonly Soft≠Live. Потребители: host/MCP/Skill Soft≠Live (не Express `/api/dashboard`).

## Scope
- `getDashboardData()` (or equivalent) in `packages/core` Soft≠Live
- Balances: child + pool via RPC/token SSOT (soft MCP-09 Soft≠Live) Soft≠Live
- Recent activity: last N rows via `list*Payloads` Soft≠Live · prefer columns after soft JNORM-11 Soft≠Live
- Readonly: no key-dependent writes Soft≠Live
- Soft unit Soft≠Live

## Out of scope
- Express `GET /api/dashboard` (SRV-05 Cancelled Soft≠Live) · SPA CAPYUI-03 (Cancelled Soft≠Live) · invent Mongo Soft≠Live · invent Live Pass Soft≠Live

## Verified current state
- Journals Postgres primary Soft≠Live (PGDUR/JCUT Soft≠Live)
- Dual-read list still blob-shaped Soft≠Live until JNORM-11 Soft≠Live
- MCP has no dedicated dashboard tool Soft≠Live · compose debt/advance = MCP-10 Soft≠Live

## Acceptance Criteria
- [ ] AC-CAPY13-01: Snapshot returns balances Soft≠Live (RPC) Soft≠Live
- [ ] AC-CAPY13-02: Recent activity from journal store Soft≠Live (not NDJSON-only / not Mongo Soft≠Live)
- [ ] AC-CAPY13-03: Readonly without PRIVATE_KEY Soft≠Live
- [ ] AC-CAPY13-04: Soft unit Soft≠Live · Soft≠Live ≠ invent Live Pass Soft≠Live
- [ ] Soft depends JNORM-11 honesty Soft≠Live when columns-primary Present Soft≠Live

## Validation Gate
- Soft unit Present Soft≠Live · consumers host/MCP documented Soft≠Live · ≠ invent Express Soft≠Live
