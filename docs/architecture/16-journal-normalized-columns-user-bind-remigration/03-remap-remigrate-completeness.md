# 03 — Remap, remigrate, completeness

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-04T15:22:45Z`  
**Interview locks:** Q2 · Q3 · Q4 · Q5 · Q7

## Corpus (Q4)

**In scope:**

| Source | Path pattern |
|--------|----------------|
| Activity Tristan/Bastian | `capybara/logs/capybara/{tristan,bastian}.ndjson` · `mode=gfl_reality` events |
| Debt | `capybara/logs/capybara/debt/gfl_reality--*/{tristan,bastian}.ndjson` |
| Advance | `capybara/logs/capybara/advance/gfl_reality--*/{tristan,bastian}.ndjson` |

**Out of scope:** `mock/`, address-named `token_*` files, `scripts/logs/capybara/**`, non-`gfl_reality` modes.

Absent child file (e.g. no bastian debt file) = **0 rows**, not unmapped.

## Subject bind (Q3)

Order for remigrate:

1. Wallet key from **filename** / import context (`tristan`|`bastian`) — covers `day` and other payload rows without `child`/`wallet`.  
2. Else payload `child` / `wallet` if Present.  
3. Else address lookup from `to`/`from` → `memberships.address` (case-insensitive) **as lookup only**.  

Then: membership with **non-null** `user_id` → set `user_id` + `family_id`.  
Multi-family address collision → unmapped → **hard fail** apply.

Operator address map: see [`00-overview.md`](./00-overview.md).

## Completeness gate (Q2)

- **Before** apply: dry-run mapping matrix — every in-scope event resolves; unmapped count must be **0**.  
- Apply: **hard fail** if unmapped > 0.  
- Quarantine table (REQ §6 name) is **not** the happy path; optional emergency artifact only if later operator explicitly opens it.

## Source priority (Q5)

1. **Primary:** NDJSON corpus above.  
2. **Secondary:** existing PG blob rows for count/id reconcile after apply (empty PG OK).

## Runtime (Q7)

Operator **laptop** CLI against local logs + Live/Soft Supabase service credentials. Not a Railway one-shot (NDJSON absent from image — arch-14).

## Named future paths

- Remigrate dry-run/apply tool — **Absent** until implement.  
- Evidence under `docs/manuals/evidence/` — **Absent** until Pass.
