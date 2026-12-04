# EPIC-SCR-CAPY-AUTH — Dual auth: wallet → Supabase Auth

> **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md)  
> **Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 0 contract / Phase 2 identity implement  
> **Materialized:** `2026-11-20T08:29:19Z`

## Goal

Auth edge (challenge + SIWE-class verify) → **Supabase Auth** user create/link + **bearer** server session → DualAuthGate before RoleGate → bootstrap pool+founder — as **host-agnostic modules + unit tests** first. Railway production host = Phase 1 (live proof residual, not required for AUTH module Done).

## Stories

AUTH-01…06 Done (G2/A1 · G7/B1) — see package INDEX.

## Operator decisions (locked)

| Topic | Decision |
|-------|----------|
| Delivery shape | Modules + tests first; Railway host separate |
| Session transport | **Bearer** (`Authorization`) |
| User bind | **Supabase Auth** (not custom users table instead of Auth) |
| Founder UX (2026-11-25) | **A1** — dual Sign → one bootstrap (no split bootstrap) |
| Pool (2026-11-25) | **B1** — pool identity at bootstrap only (no late pool API) |

## Out of epic

Invite (REQ-05) · capability catalog expand (REQ-06) · address rebind (AC-A07) · money-sign custody · MCP/Skill · invent Supabase DDL column lists · invent Railway deploy YAML · httpOnly-cookie session path.
