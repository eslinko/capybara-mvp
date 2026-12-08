# Remigrate journals-normalized — dry-run + apply

**UTC:** `2026-12-08T10:14:26Z`  
**cwd:** `capybara/`  
**Script:** `scripts/remigrate-journals-normalized.js`  
**Supabase project:** `bqtehieerguidfyydhxt`  
**Honesty:** laptop remigrate against Live DB credentials ≠ invent product Live Pass / REQ-16 Done. Residual unbound rows → JNORM-05.

## Preflight

```bash
npm test -- --grep 'JNORM-06|JNORM-07'
```

Result: **5 passing**.

## Dry-run

```bash
node scripts/remigrate-journals-normalized.js --dry-run
```

Gate: `ok: true` · `totalUnmapped === 0`

| kind | read | mapped | unmapped |
|------|------|--------|----------|
| activity | 1084 | 1084 | 0 |
| debt | 24 | 24 | 0 |
| advance | 1 | 1 | 0 |
| **total** | **1109** | **1109** | **0** |

## Apply

```bash
node scripts/remigrate-journals-normalized.js --apply --reconcile-pg
```

Gate: `ok: true` · `totalUnmapped === 0` · `totalApplied === 1109`

| kind | applied | skipped |
|------|---------|---------|
| activity | 1084 | 0 |
| debt | 24 | 0 |
| advance | 1 | 0 |
| **total** | **1109** | **0** |

Reconcile PG row counts after apply: activity `3027` · debt `25` · advance `1`.

## Post-verify (SQL on project `bqtehieerguidfyydhxt`)

| kind | gfl_rows | gfl_null_user_id | gfl_with_user_id | mock_null_user_id |
|------|----------|------------------|------------------|-------------------|
| activity | 1827 | **743** | 1084 | 1200 (mock corpus, out of remigrate scope) |
| debt | 24 | 0 | 24 | 1 (mock) |
| advance | 1 | 0 | 1 | 0 |

Verdict:

- NDJSON remigrate corpus applied successfully: **1109** rows got columnar `user_id`/`family_id` bind.
- Activity `gfl_reality` still has **743** rows with `user_id IS NULL` — rows outside the remigrate NDJSON sources (not a failed apply of the 1109).
- Debt/advance `gfl_reality`: unbound = 0.

## Honesty

Remigrate apply Present. Live Pass evidence / REQ-16 Done Absent → JNORM-05.
