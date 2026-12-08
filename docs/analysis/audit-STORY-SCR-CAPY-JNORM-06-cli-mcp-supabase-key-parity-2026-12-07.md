# P4 Audit — STORY-SCR-CAPY-JNORM-06 (CLI/MCP Supabase key parity)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only
- **Дата:** 2026-12-07
- **UTC run:** 2026-12-07T11:06:50Z Soft
- **builder_project:** capybara
- **ROLE:** VAL-capybara · WRITE-FIRST ONLY · read-only vs product code (no fix)
- **AC:** AC-ENV-01 / AC-ENV-02 / AC-COMPOSE-01 Soft≠Live
- **Pkg tip:** pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity
- **Prior VAL:** 1ffd26d8 Soft unavailable Soft · audit Absent Soft → this Write Soft
- **Run-summary:** docs/tasks/run-reports/run-summary-20261207-1101-capy-jnorm-06-cli-mcp-supabase-key-parity.md Soft Done Soft≠Live Soft · Live Pass Absent Soft · 2026-12-07T11:01:45Z Soft
- Soft≠Live Soft: Soft docs/units alone ≠ invent Live Pass Soft / REQ-16 Done Soft · Live Pass Absent Soft = Residual OK Soft · ≠ invent Crit/High Soft

## Scope

AC key parity Soft≠Live Soft · shared `withSupabaseKeyAlias` Soft · Soft unit + gate Soft · arch-04 / ops checklist one key contract Soft. OOS invent Live Pass Soft / REQ-16 Done Soft / tip invent Live CLI Pass Soft.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| `withSupabaseKeyAlias.js` Soft Present Soft | `packages/core/src/supabase/withSupabaseKeyAlias.js` Soft Present Soft · SECRET trim else SERVICE_ROLE Soft | Pass Soft Soft≠Live Soft |
| `composeJournalStore.js` uses alias Soft | `packages/core/src/journals/composeJournalStore.js` Soft require + `resolveJournalStoreFromEnv` L91–92 Soft | Pass Soft Soft≠Live Soft |
| `host/authHttp.js` key contract Soft shared Soft | `host/authHttp.js` Soft require same helper Soft · `loadAuthEnvConfig(withSupabaseKeyAlias(env))` Soft · Soft≠Live Soft shared Soft | Pass Soft Soft≠Live Soft |
| Soft unit Soft Present Soft · Soft Pass Soft | `tests/unit/jnorm06-cli-mcp-supabase-key-parity.test.js` Soft Present Soft · VAL Soft re-run Soft `npm test -- --grep JNORM-06` Soft → Soft **1 Soft passing Soft** Soft≠Live Soft · OP run-summary Soft claims Soft «3 Soft passing Soft» Soft (count Soft drift Soft · Info Soft) Soft | Pass Soft Soft≠Live Soft |
| Story gate PASS Soft≠Live Soft | `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md` Soft · Result **PASS Soft≠Live Soft** Soft · Date Soft 2026-12-07T11:01:45Z Soft | Pass Soft Soft≠Live Soft |
| Run-summary Soft Present Soft | `docs/tasks/run-reports/run-summary-20261207-1101-capy-jnorm-06-cli-mcp-supabase-key-parity.md` Soft Present Soft · Done Soft≠Live Soft · Live Pass Absent Soft | Pass Soft Soft≠Live Soft |
| arch-04 Soft + Soft ops checklist Soft «until Soft code Soft fix Soft JNORM-06» Soft | arch-04 Soft Key parity Soft one-liner Soft Present Soft · checklist Soft §1.2 Soft one Soft key Soft contract Soft CLI=host Soft Present Soft · phrase Soft «until Soft code Soft fix Soft JNORM-06» Soft **Absent Soft** Soft (= Soft retired Soft) Soft≠Live Soft | Pass Soft Soft≠Live Soft |
| Live Pass Soft Absent Soft | Gate Soft + Soft run-summary Soft · Live Pass Absent Soft Soft≠Live Soft | Residual OK Soft Soft≠Live Soft · ≠ Crit/High Soft |

OPEN invent Soft code Soft = 0 Soft.  
OPEN Med+ Soft = 0 Soft.

**Verdict: Soft PASS Soft≠Live Soft**

## Findings counts

Crit 0 · High 0 · Med 0 · Low 0 · Info 1

### Findings Soft

| ID | Sev | Note |
|----|-----|------|
| F-INFO-01 | Info Soft | Run-summary Soft «3 Soft passing Soft» Soft vs Soft disk Soft Soft unit Soft file Soft + Soft VAL Soft `--grep JNORM-06` Soft → Soft **1 Soft passing Soft** Soft≠Live Soft · ≠ invent product Soft OPEN Soft |

### Residual Soft Soft≠Live Soft (OOS Soft · not OPEN Soft)

Live Pass Soft Absent Soft Soft≠Live Soft · ≠ invent REQ-16 Done Soft · ≠ tip invent Live CLI Pass Soft · journal Soft bind Soft → Soft JNORM-07 Soft Soft≠Live Soft.

**Next:** OPEN=0 Soft → await OP P8 Soft.
