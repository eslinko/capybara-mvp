# Target technical architecture — Live journals Supabase cutover

**UTC:** `2026-11-28T08:58:34Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `14-live-journals-supabase-cutover`  
**Mode:** system package (this overview + siblings)  
**Packaging pack:** applied — Git ownership ≠ image packaging (NDJSON not in Docker; Postgres primary; no Railway volume)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) | Functional REQ (FR-J01…J05 · AC-J01…J08) |
| Story scope | **none** (0 STORY files in this Architect run; REQ-14 backlog Absent) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md) |
| Parent arch | [`../12-postgres-family-identity-and-journals/00-overview.md`](../12-postgres-family-identity-and-journals/00-overview.md) · [`04-migration-coexistence-residual.md`](../12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md) |
| Sibling REQ | [`12`](../../requirements/12-postgres-family-identity-and-journals.md) · [`01`](../../requirements/01-child-debt-accounting.md) · [`02`](../../requirements/02-activity-payout-advance.md) · [`13`](../../requirements/13-mcp-family-tools-and-skill.md) · [`15`](../../requirements/15-mcp-live-hardening.md) (OOS MCP wire) |
| Soft residual manuals | [`../../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md`](../../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md) |

**Split:** REQ-14 stays product-facing (import + inject + no file SoT). This package is **how** read/write unify on Postgres, how operator import runs, packaging/RLS/verify — not NEW STORY/pkg/code/DDL bodies.

**Level:** Mixed functional+tech · deployability-gap · packaging theme pack mandatory.

## Target technical architecture of the focus

Make **Supabase Postgres** the sole durable journal SoT for activity / debt / advance after one-time idempotent import of operator-local NDJSON. Host, CLI, and MCP compose the same `PostgresJournalStore` (same `@supabase/supabase-js` service client as Auth). **Store-first readers** reconstruct summary / last-payment; production without store is FailClosed. Railway does **not** mount `logs/`; image does not ship NDJSON.

```mermaid
flowchart LR
  localNDJSON["operator_local_NDJSON"]
  importOp["scripts_import_journals"]
  pg[(Supabase_journal_tables)]
  compose["host_cli_MCP_compose"]
  store["PostgresJournalStore"]
  actions["Debt_Daily_Advance_Actions"]
  localNDJSON --> importOp
  importOp --> pg
  compose --> store
  store --> pg
  actions -->|"store_first_read_write"| store
```

## Operator locks (interview · all recommendations accepted)

| ID | Lock |
|----|------|
| Q1 | Store-first readers (not file materialize, not separate projection service) |
| Q2 | Import = local operator script (not MCP, not ad-hoc SQL as Accept path) |
| Q3 | Idempotent id = `event_id` when Present; else stable hash of key fields by `type` (+ wallet + mode); fallback full canonical JSON hash |
| Q4 | One host compose with Auth `createClient` → also `journalStore` |
| Q5 | Full wallet typed ledger → `activity_journal_entries`; debt/advance dirs → own tables |
| Q6 | FailClosed journal R/W without store on production path |
| Q7 | RLS on; deny anon/authenticated; host service_role (no invent per-family JWT here) |
| Q8 | Import runs from operator workstation → Live Supabase (no volume / no bake) |
| Q9 | Soft unit ≠ Done; Live evidence required |
| Q10 | Local NDJSON archive residual after cutover; no dual-write; delete not mandatory |
| U1 | Hash = key fields by `type` (B) |
| U2 | Filtered list API in store/Postgres (B) |
| U3 | Target path `capybara/scripts/import-journals.js` (name ≠ create until implement) |
| U4 | Evidence `docs/manuals/evidence/live-journals-supabase-cutover-result.md` (name ≠ create until Pass) |

## Ownership / contracts

| Artifact class | Ownership |
|----------------|-----------|
| Schema / migrations | Git (`capybara/supabase/migrations/`) — Present Soft PGDUR-01 |
| Journal rows | Supabase Postgres primary |
| Historical NDJSON | Operator disk archive; gitignored; not image |
| Import tool | Git target path U3 — Absent until implement |
| Service credentials | Railway / local `.env` server-side only |

## Siblings

| Doc | Concern |
|-----|---------|
| [`01-components-inject-and-read-path.md`](./01-components-inject-and-read-path.md) | Compose inject · store-first read · FailClosed |
| [`02-import-contracts-and-idempotency.md`](./02-import-contracts-and-idempotency.md) | Sources · ids · dry-run/apply |
| [`03-runtime-packaging-rls-verify-residual.md`](./03-runtime-packaging-rls-verify-residual.md) | Packaging · RLS · verify · archive |

## Coexistence with as-is

- Soft writers + `PostgresJournalStore` Present (PGDUR-04 Soft≠Live).  
- Live inject **Absent**; Action reads still file-only (`DebtLedgerAction.eventsFor` → `readDebtEvents`; daily `ndjsonLogReader`).  
- PG journal tables Present, **0 rows** (REQ-14 §0).  
- Parent arch-12 Q6 A: mandatory import OOS of **REQ-12** Accept — this package is the product cutover for **REQ-14**.

## Explicit not in this doc

- NEW STORY / pkg / P3 / task lists  
- Import script body / SQL RLS statements  
- REQ-15 MCP confirm/schema/alias wire  
- Durable Bearer / invent DDL columns beyond Present migrations  
