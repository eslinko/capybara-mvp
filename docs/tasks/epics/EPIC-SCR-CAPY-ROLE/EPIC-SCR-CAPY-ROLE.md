# EPIC-SCR-CAPY-ROLE — Family roles & access (Capybara core)

> **Профиль:** family roles · **Префикс story:** `STORY-SCR-CAPY-ROLE-01..04`  
> **Backlog source:** [EPIC-SCR-CAPY-ROLE.md](../../backlog-stories/capybara-family-roles/EPIC-SCR-CAPY-ROLE.md)  
> **Parent REQ:** [`../../../requirements/03-family-roles-and-capability-matrix.md`](../../../requirements/03-family-roles-and-capability-matrix.md)  
> **Architecture:** [`../../../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../../../architecture/03-family-roles-and-capability-matrix/00-overview.md)  
> **Active pkg (wave ROLE-04 Done P3 2026-11-19T22:12:08Z):** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`

## Зачем

In-process Membership / ActorContext / RoleGate / CLI wallet adapter so product roles from REQ-03 enforce at action time beside existing Capybara core — without dual-auth/invite/catalog (REQ-04…06) or Railway.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [ROLE-01 — Membership + ActorContext](stories/STORY-SCR-CAPY-ROLE-01-membership-actor-context/STORY-SCR-CAPY-ROLE-01-membership-actor-context.md) | — | pipeline | 🟢 Done (P3 2026-11-19T21:50:19Z) |
| 02 | [ROLE-02 — Shared RoleGate + resource scope](stories/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md) | ROLE-01 | pipeline | 🟢 Done (P3 2026-11-19T22:01:01Z) |
| 03 | [ROLE-03 — Actor attribution](stories/STORY-SCR-CAPY-ROLE-03-actor-attribution/STORY-SCR-CAPY-ROLE-03-actor-attribution.md) | ROLE-01 · ROLE-02 | pipeline | 🟢 Done (P3 2026-11-19T22:06:25Z) |
| 04 | [ROLE-04 — WalletRegistry / env adapter](stories/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md) | ROLE-01 · ROLE-02 | pipeline | 🟢 Done (P3 2026-11-19T22:12:08Z) |

## Epic Goal

- [x] Membership / ActorContext domain (in-memory / fixture; no invent Supabase)
- [x] Shared RoleGate + resource scope
- [x] Actor attribution (ActivityPayout representative)
- [x] WalletRegistry / env compatibility adapter

## Out of epic

Dual-auth, bootstrap, invite, REQ-06 full catalog, Supabase/MCP/Skill, custody (O-02).

## Порядок

01 → 02 → (03 ∥ 04).
