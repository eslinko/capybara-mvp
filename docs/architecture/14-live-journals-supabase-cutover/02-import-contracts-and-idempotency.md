# 02 — Import contracts and idempotency

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-11-28T08:58:34Z`  
**Interview locks:** Q2 · Q3 · Q5 · Q8 · U1 · U3

## Goal

Idempotent one-time (re-runnable) import of operator-local NDJSON into Present journal tables so Live host/CLI/MCP share history (REQ FR-J01 · AC-J01).

## Sources (Q5)

| Source tree | Target table | Notes |
|-------------|--------------|-------|
| `logs/capybara/{tristan,bastian}.ndjson` (+ address-named siblings if used) | `activity_journal_entries` | **Full** typed wallet ledger: `day`, `payment`, `sweep`, `charge`, `activity_*`, `payout`, … as payload objects |
| `logs/capybara/debt/<scopeKey>/{child}.ndjson` | `debt_journal_entries` | Scope dirs for `gfl_reality` / mock as on disk |
| `logs/capybara/advance/<scopeKey>/{child}.ndjson` | `advance_journal_entries` | Same |

`mode` ∈ {`mock`,`gfl_reality`} preserved per REQ. Membership/invite/proof tables **out of import scope** (already Live rows).

## Targets (schema Present — no invent columns)

From PGDUR-01 migration: each journal table has `id text PK`, `mode`, `payload jsonb`.  
Comment: id = `event_id` from payload when Present, else caller-supplied durable id.

## Idempotent id (Q3 · U1)

| Case | Rule |
|------|------|
| Payload has `event_id` (string) | Use as row `id` |
| Else (typical wallet lines) | Stable hash of **key fields by `type`** + wallet stem + `mode` (U1 **B**) |
| Sparse `type` | Fallback: hash of canonical sorted JSON of the line + wallet + mode (U1 **A** fallback) |

Re-apply with same sources: same `id` → treat as already Present (skip / conflict-as-ok). Do **not** mint random UUID per run (would break AC-J01).

Key-field examples (logical — implement wave fills table; not invent beyond common as-is fields):

- `payment`: type, date, txHash, paid_total  
- `day`: type, date, expected, actual, owed  
- debt/advance events: prefer `event_id`

## Operator surface (Q2 · Q8 · U3)

| Lock | Value |
|------|-------|
| Where | Operator **workstation** → Live Supabase (service-role). Not inside Railway needing volume. |
| What | Dry-run + apply |
| Target path (name ≠ create until implement) | `capybara/scripts/import-journals.js` |
| Not Accept path | MCP bulk import; one-off SQL paste; baking NDJSON into Docker image |

Rejected: MCP tool (secrets/volume UX); ad-hoc SQL as sole Accept.

## Dual-write

**Not** a goal. After cutover, new writes go through store (see [`01`](./01-components-inject-and-read-path.md)). Local files may remain archive (Q10).

## Honesty

Import tooling **Absent** on disk until implement wave. This doc names the target path only (analysis.mdc name ≠ create).
