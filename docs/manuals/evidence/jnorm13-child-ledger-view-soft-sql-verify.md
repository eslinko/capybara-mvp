# JNORM-13 child ledger view — Soft SQL verify note

**Story:** JNORM-13 · **Soft≠Live** · Live SQL Pass **Absent** until OP applies view on Live.

## Soft verify (unit)

- `tests/unit/jnorm13-child-ledger-view-soft-fidelity.test.js` — AC-VIEW-01…03 Soft≠Live
- `packages/core/src/journals/childLedgerColumnsViewSoft.js` — in-memory projection mirroring view join rules

## Live SQL (OP only — name≠create Pass until executed)

Sanity from gap analysis §2 (after Live view apply):

```sql
select journal, entry_type,
       count(*) filter (where amount_raw is null) as amount_null,
       count(*) filter (where recorded_at is null) as recorded_null
from public.v_child_ledger_columns
where journal in ('debt', 'advance')
group by 1, 2;
```

**Honesty:** Soft unit PASS ≠ invent Live Pass · DROP column `payload` **Absent** · REQ-16 Done **not** claimed by JNORM-13 alone.