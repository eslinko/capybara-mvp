# STORY-SCR-CAPY-JNORM-06 — CLI/MCP Supabase key parity

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🟢 Done Soft≠Live Soft
- **Done Soft≠Live Soft:** `2026-12-07T11:01:45Z` Soft (epic Soft gate Soft PASS Soft · Soft Soft run-summary Soft Soft Present Soft Soft)
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) — durable journal compose
- **Architecture (Nested tech):** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)
- **Gap:** [`../../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md`](../../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md) **G-ENV-01 Soft Done Soft≠Live Soft** · **G-COMPOSE-01 Soft Done Soft≠Live Soft**
- **Depends:** soft JCUT-02 compose / host Auth env
- **Blocks:** soft JNORM-07 (compose must open before bind smoke)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-06T12:40:50Z`
- **Pipeline Soft≠Live Soft:** Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Soft Soft Pass Soft Soft Soft≠Live Soft Soft

## Scope
- Align CLI [`resolveJournalStoreFromEnv`](../../../../packages/core/src/journals/composeJournalStore.js) with host [`withSupabaseKeyAlias`](../../../../host/authHttp.js): effective key = `SUPABASE_SECRET_KEY` if set, else `SUPABASE_SERVICE_ROLE_KEY`.
- MCP/host already alias via Auth runtime — keep that contract; do not require Railway to add a second secret name as the “fix”.
- Soft unit: URL + only `SERVICE_ROLE` → postgres journal kind when `createClient` resolvable (not FailClosed for key **name** mismatch).

## Out of scope
- Journal bind / memberships wire (→ JNORM-07)
- Remigrate apply · invent Live Pass · tip/pkg flip · second REQ
- Breaking “only SECRET present” envs

## Verified current state
- Host: `withSupabaseKeyAlias` Present ([`authHttp.js`](../../../../host/authHttp.js)).
- CLI: `resolveJournalStoreFromEnv` reads **only** `SUPABASE_SECRET_KEY` ([`composeJournalStore.js`](../../../../packages/core/src/journals/composeJournalStore.js) L91–94).
- Local Soft: `.env` often has `SERVICE_ROLE` without `SECRET` → CLI FailClosed on key name; Railway/host OK via alias.
- Soft≠Live: env Present ≠ invent Live CLI Pass / REQ-16 Done.

## Acceptance Criteria
- [ ] AC-ENV-01: With only `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (and resolvable `createClient`), `resolveJournalStoreFromEnv(..., { mode: 'gfl_reality' })` is not FailClosed for missing key name
- [ ] AC-ENV-02: Soft unit covers alias Soft≠Live
- [ ] AC-COMPOSE-01: Same key contract documented for CLI and host/MCP (arch-04)
- [ ] Soft≠Live explicit · ≠ invent Live Pass / tip flip

## Technical solution

1. **Alias policy:** Reuse host semantics in CLI compose (secret first; if empty, service-role). Prefer shared helper or identical branch — no second divergent policy.
2. **Router path:** [`CapybaraRouter.js`](../../../../packages/core/src/CapybaraRouter.js) already calls `resolveJournalStoreFromEnv` — parity flows to CLI Actions once compose fixed.
3. **Docs:** arch-04 Env/FailClosed one-liner + ops checklist “until code fix” retire after implement.

## Точки в коде
- [`packages/core/src/journals/composeJournalStore.js`](../../../../packages/core/src/journals/composeJournalStore.js) `resolveJournalStoreFromEnv`
- [`host/authHttp.js`](../../../../host/authHttp.js) `withSupabaseKeyAlias`
- Soft unit JCUT-02 / compose tests under `capybara/tests/unit/`

## Dependencies
soft JCUT-02 · blocks soft JNORM-07

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | compose-env-key-alias | Alias in `resolveJournalStoreFromEnv` (= host policy). **Arch:** [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md) |
| t02 | soft-unit-service-role-only | Soft unit: env only `SERVICE_ROLE` + URL → not FailClosed for key name Soft≠Live |
| t03 | docs-ops-key-parity-oneliner | Docs/ops: CLI and host one key contract Soft≠Live |

## Validation Gate
- Soft unit AC-ENV-02 Present Soft after implement wave
- Soft≠Live · tip no flip · ≠ invent Live Pass / REQ-16 Done
- Await OP P1.3 for code; remigrate after compose+bind code Soft≠Live
