# Target technical architecture — Journal normalized columns + user_id bind + remigration

**UTC:** `2026-12-04T15:22:45Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `16-journal-normalized-columns-user-bind-remigration`  
**Mode:** system package (this overview + siblings)  
**Packaging pack:** applied for remigrate — Git ownership ≠ image packaging (NDJSON stays on operator disk; remigrate laptop CLI; host image does not ship logs)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) | Functional REQ (FR-N01…N06 · AC-N01…N10) |
| Story scope | **none** (0 STORY files in this Architect run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md) |
| Parent arch | [`../12-postgres-family-identity-and-journals/00-overview.md`](../12-postgres-family-identity-and-journals/00-overview.md) · [`../14-live-journals-supabase-cutover/00-overview.md`](../14-live-journals-supabase-cutover/00-overview.md) |
| Domain / manuals | [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) · [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) · [`../../manuals/USER-MANUAL.md`](../../manuals/USER-MANUAL.md) |
| Soft analysis | [`../../analysis/sql-tristan-ledger-queries-2026-12-04.md`](../../analysis/sql-tristan-ledger-queries-2026-12-04.md) · [`../../analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md`](../../analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md) |

**Split:** REQ-16 stays product-facing (normalize columns, bind `user_id`, remigrate, FailClosed). This package is **how** ALTER, remap, actions/MCP write-path, and laptop remigrate fit together — not NEW STORY/pkg/code/DDL bodies.

**Level:** Mixed functional+tech · packaging theme for remigrate (not host image).

## Target technical architecture of the focus

Evolve the three journal tables **in place** (`ALTER` + backfill) from `id + mode + payload jsonb` to **columnar event rows** with required `family_id` + `user_id` (from existing `memberships`). Remigrate **primary** from operator-local **`gfl_reality` NDJSON** for Tristan/Bastian only. Live/CLI/MCP keep USER-MANUAL **name** selector (`tristan`|`bastian`); writers resolve name → address → membership → columns. Completeness is proven **before** apply (0 unmapped); otherwise **hard fail**. Dual-read of legacy `payload` allowed during transition; dual-write forever forbidden.

```mermaid
flowchart LR
  ndjson["NDJSON_gfl_reality_tristan_bastian"]
  remigrate["laptop_remigrate_CLI"]
  pg[(journal_tables_columns)]
  mcp["MCP_wallet_name"]
  cli["CLI_CAPYBARA_WALLET"]
  actions["Actions_2_4_6_7"]
  store["PostgresJournalStore_columns"]
  mem["memberships_user_id"]
  ndjson --> remigrate
  remigrate -->|"name_to_address_to_user_id"| mem
  remigrate --> pg
  mcp --> actions
  cli --> actions
  actions -->|"lookup_membership"| mem
  actions --> store
  store --> pg
```

## Operator locks (interview)

| ID | Lock | Decision |
|----|------|----------|
| Q1 | Schema evolve | **ALTER in place** (recommendation accepted) |
| Q2 | Unmapped | Arch-stage completeness; remigrate **hard fail** if unmapped>0 — quarantine **not** happy path (recommendation overridden) |
| Q3 | Subject without payload child/wallet | **File / wallet-key context**; operator map Tristan/Bastian addresses |
| Q4 | Corpus | **gfl_reality** child journals only; **no mock**; token_* / `scripts/logs` OOS |
| Q5 | Backfill source | **NDJSON primary** (PG blob secondary/verify) |
| Q6 | External child selector | **Name** `tristan`\|`bastian` (USER-MANUAL/MCP); internal address→`user_id` |
| Q7 | Remigrate runtime | **Operator laptop CLI** (not Railway image) |

### Address remap input (not FK SoT)

| Wallet key | Address |
|------------|---------|
| `tristan` | `0x9dD219AF48085f2455E1403efA91755798DF34E3` |
| `bastian` | `0x749ebB1791e33b1BBbEcAb8A7aF4Eb7C4f080867` |

Evidence: operator + `capybara/.env` `TRISTAN_ADDRESS` / `BASTIAN_ADDRESS`. Durable journal subject = `memberships.user_id`.

## Ownership / contracts

| Artifact class | Ownership |
|----------------|-----------|
| Schema evolve migration | Git `capybara/supabase/migrations/*_req16_…` — **Absent** until implement (name ≠ create) |
| Journal rows (normalized) | Supabase Postgres |
| Remigrate tool | Git named path under `capybara/scripts/` or journals package — **Absent** until implement |
| NDJSON corpus | Operator disk `capybara/logs/capybara/` · gitignored · not image |
| Identity | Existing `families` / `memberships` — remigrate **read-only** |
| Service credentials | Local `.env` for remigrate; Railway for host store |

## Siblings

| Doc | Concern |
|-----|---------|
| [`01-components-actions-mcp-store.md`](./01-components-actions-mcp-store.md) | Actions / MCP / writers / store bind |
| [`02-schema-alter-and-column-contracts.md`](./02-schema-alter-and-column-contracts.md) | ALTER · columns · dual-read |
| [`03-remap-remigrate-completeness.md`](./03-remap-remigrate-completeness.md) | Corpus · remap · hard fail |
| [`04-runtime-packaging-verify-coexistence.md`](./04-runtime-packaging-verify-coexistence.md) | Packaging · verify · coexistence |
| [`05-dual-read-retire-end-condition.md`](./05-dual-read-retire-end-condition.md) | Dual-read retire gate Soft |
| [`06-verify-surface-matrix-soft-ne-live.md`](./06-verify-surface-matrix-soft-ne-live.md) | Soft≠Live verify matrix Soft |

Wire residual (CLI key parity + bind from tx address): backlog JNORM-06 / JNORM-07 — see [`01`](./01-components-actions-mcp-store.md) · [`04`](./04-runtime-packaging-verify-coexistence.md). Soft≠Live.

## Coexistence with as-is

- Blob DDL Present ([`…75331_pgdur01_proof_and_journals.sql`](../../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql)).  
- Store append `{id,mode,payload}` only ([`PostgresJournalStore.js`](../../../packages/core/src/journals/PostgresJournalStore.js)).  
- `gfl_reality` CLI requires durable store ([`composeJournalStore.js`](../../../packages/core/src/journals/composeJournalStore.js)) — FailClosed without Supabase client (matches operator terminal).  
- Filter still JS `payload.child ?? payload.wallet` ([`journalListFilter.js`](../../../packages/core/src/journals/journalListFilter.js)).  
- Parent arch-14: import/inject; this package **adds** normalize + `user_id` bind + NDJSON remigrate completeness.

## Open Unknowns

1. Bastian Soft `user_id` in Live `memberships` — **Present Soft** (`2026-12-05` Live verify Soft; see ops checklist). Soft≠Live.  
2. Exact `recorded_at` for `day` rows (date-only → timestamptz) — implement detail.  
3. When to DROP/deprecate `payload` after dual-read — later gate.  
4. Fresh per-type Soft counts for pre-apply matrix — remigrate dry-run (after CLI compose+bind Soft).  
5. CLI/MCP Supabase key parity + journal bind from tx address — backlog JNORM-06 / JNORM-07 Soft≠Live.

## Explicit not in this doc

- NEW STORY / pkg / P3 / task lists  
- SQL migration bodies / remigrate script bodies  
- Changing MCP arg from name to address (locked name externally)  
- Invent Live Pass / REQ-14/15 Done  
