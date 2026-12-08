# Acceptance gate — STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity

- **Story:** CLI/MCP Supabase key parity Soft≠Live
- **Package:** `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity.yaml`
- **Result:** **PASS Soft≠Live** · Soft AC Present Soft · Live Pass Absent Soft≠Live · ≠ invent Live Pass / REQ-16 Done
- **Date:** 2026-12-07T11:01:45Z
- **Prose cleanup:** 2026-12-07T09:44:52Z
- **Skill:** javascript-pro
- **Lock Soft≠Live:** ≠ invent Live Pass / REQ-16 Done / tip invent Live CLI Pass
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`

| Criterion | State | Evidence |
|-----------|-------|----------|
| AC-ENV-01 Soft≠Live | PASS Soft≠Live | `packages/core/src/journals/composeJournalStore.js` + shared `withSupabaseKeyAlias.js` |
| AC-ENV-02 Soft≠Live | PASS Soft≠Live | `tests/unit/jnorm06-cli-mcp-supabase-key-parity.test.js` · `npm test -- --grep JNORM-06` Soft Pass |
| AC-COMPOSE-01 Soft≠Live | PASS Soft≠Live | arch-04 + `JNORM-GFL-REALITY-CLI-OPS-CHECKLIST.md` one key contract |
| Soft≠Live explicit · ≠ invent Live Pass / tip flip | PASS Soft≠Live | Soft≠Live lock; Live Pass Absent |

## OPEN residual Soft≠Live

- Live Pass Absent Soft≠Live
- ≠ invent REQ-16 Done
- ≠ tip invent Live CLI Pass
- Journal bind / memberships → JNORM-07 Soft≠Live

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
npm test -- --grep JNORM-06
```
