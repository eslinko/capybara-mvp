# Tristan ledger SQL pack Soft≠Live

- **Тип:** analysis · готовые SQL · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-04T13:04:44Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** `capybara`
- **Supabase project (ops):** `bqtehieerguidfyydhxt`
- **Schema SSOT:** [`../../supabase/migrations/20261127175330_pgdur01_identity_tables.sql`](../../supabase/migrations/20261127175330_pgdur01_identity_tables.sql) · [`../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`](../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql)
- **Journal filter SSOT:** [`../../packages/core/src/journals/journalListFilter.js`](../../packages/core/src/journals/journalListFilter.js) — `payload.child ?? payload.wallet`
- **Fence:** docs-only · no secrets · ≠ tip/pkg · ≠ invent Live Pass · ≠ execute dumps в этой волне

---

## How to run

1. Supabase Dashboard → project `bqtehieerguidfyydhxt` → **SQL Editor**.
2. Вставь нужный блок целиком.
3. Soft≠Live: результат на диске БД ≠ MCP Pass / product Done.

---

## Constants (verified identity Soft)

| Key | Value |
|-----|--------|
| Address (lower) | `0x9dd219af48085f2455e1403efa91755798df34e3` (= operator `0x9dD219…DF34E3`) |
| Wallet key (journal filter) | `tristan` |
| Role (membership) | `child` |
| `family_id` | `fam-4f20746e4f2cb41c` |
| `user_id` | `cf55d781-8637-40b9-9dda-1f449a042094` |
| Membership id | `m-invitee-1-1795812745973` |

**Sanity counts** (not invent Done): activity `payout` ×13 · `payment` ×13 · debt create ×7 · advance issue ×1.

---

## Ask → SQL map

| # | Ask | SQL target |
|---|-----|------------|
| 0 | Identity | `memberships` by address |
| 1 | Выплаты **Тристану** (детально) | `activity_journal_entries` where `payload.type = 'payout'` |
| 2 | Долги | `debt_journal_entries` child/wallet = `tristan` |
| 3 | Выплаты Тристана (daily action 2) | `activity_journal_entries` where `payload.type = 'payment'` |
| 4 | Авансы | `advance_journal_entries` child = `tristan` |

---

## §0 — Identity

```sql
-- Tristan membership by address Soft≠Live
select
  id,
  family_id,
  role,
  address,
  user_id
from public.memberships
where lower(address) = lower('0x9dd219af48085f2455e1403efa91755798df34e3');
```

Optional family cross-check:

```sql
select f.id, f.label, f.pool_address, f.bootstrapped
from public.families f
where f.id = 'fam-4f20746e4f2cb41c';
```

---

## §1 — Activity `payout` (выплаты Тристану)

Payload shape ([`activityJournal.js` `buildPayoutEntry`](../../packages/core/src/daily-payments/activityJournal.js)): `type`, `submission_id`, `amount`, `from`, `to`, `ts`, `mode`, optional `txHash`. Address on `payout.to`.

```sql
-- Payouts TO Tristan Soft≠Live
select
  id,
  mode,
  payload->>'type'            as type,
  payload->>'submission_id'   as submission_id,
  payload->>'amount'          as amount,
  payload->>'from'            as from_addr,
  payload->>'to'              as to_addr,
  payload->>'txHash'          as tx_hash,
  payload->>'ts'              as ts,
  payload->>'mode'            as payload_mode,
  payload->>'mock'            as mock,
  payload
from public.activity_journal_entries
where payload->>'type' = 'payout'
  and (
    lower(coalesce(payload->>'to', ''))
      = lower('0x9dd219af48085f2455e1403efa91755798df34e3')
    or lower(coalesce(payload->>'wallet', payload->>'child', '')) = 'tristan'
  )
order by coalesce(payload->>'ts', id);
```

Count sanity:

```sql
select count(*) as payout_count
from public.activity_journal_entries
where payload->>'type' = 'payout'
  and (
    lower(coalesce(payload->>'to', ''))
      = lower('0x9dd219af48085f2455e1403efa91755798df34e3')
    or lower(coalesce(payload->>'wallet', payload->>'child', '')) = 'tristan'
  );
-- expect ~13 Soft≠Live (sanity, not Done)
```

---

## §2 — Debt journal (event log ≠ balance table)

Debt writer uses `child` ([`debtWriter.js`](../../packages/core/src/debt/debtWriter.js)). Filter SoT = `child ?? wallet`.

```sql
-- Debt events for Tristan Soft≠Live
select
  id,
  mode,
  payload->>'type'              as event_type,
  payload->>'event_id'          as event_id,
  payload->>'debt_id'           as debt_id,
  payload->>'child'             as child,
  payload->>'wallet'            as wallet,
  payload->'amounts'->>'amount' as amount,
  payload->>'remainder_before'  as remainder_before,
  payload->>'remainder_after'   as remainder_after,
  payload->'timestamps'->>'recorded_at' as recorded_at,
  payload->>'tx_hash'           as tx_hash,
  payload->>'comment'           as comment,
  payload
from public.debt_journal_entries
where lower(coalesce(payload->>'child', payload->>'wallet', '')) = 'tristan'
order by coalesce(payload->'timestamps'->>'recorded_at', id);
```

Distinct debt ids:

```sql
select distinct payload->>'debt_id' as debt_id
from public.debt_journal_entries
where lower(coalesce(payload->>'child', payload->>'wallet', '')) = 'tristan'
  and payload->>'debt_id' is not null
order by 1;
```

Create-only count sanity:

```sql
select count(*) as debt_create_count
from public.debt_journal_entries
where lower(coalesce(payload->>'child', payload->>'wallet', '')) = 'tristan'
  and payload->>'type' = 'create';
-- expect ~7 Soft≠Live (sanity, not Done)
```

---

## §3 — Daily `payment` (action 2 · выплаты Тристана)

Separate from activity `payout` ([`ndjsonLogWriter.js`](../../packages/core/src/daily-payments/ndjsonLogWriter.js) `type: 'payment'` + `wallet`).

```sql
-- Daily payment rows for wallet=tristan Soft≠Live
select
  id,
  mode,
  payload->>'type'         as type,
  payload->>'wallet'       as wallet,
  payload->>'paid_total'   as paid_total,
  payload->>'date'         as date,
  payload->>'txHash'       as tx_hash,
  payload->>'confirmed'    as confirmed,
  payload->>'mock'         as mock,
  payload->>'from'         as from_addr,
  payload->>'to'           as to_addr,
  payload->>'launched_by'  as launched_by,
  payload->'period'        as period,
  payload
from public.activity_journal_entries
where payload->>'type' = 'payment'
  and lower(coalesce(payload->>'wallet', payload->>'child', '')) = 'tristan'
order by coalesce(payload->>'date', id);
```

Count sanity:

```sql
select count(*) as payment_count
from public.activity_journal_entries
where payload->>'type' = 'payment'
  and lower(coalesce(payload->>'wallet', payload->>'child', '')) = 'tristan';
-- expect ~13 Soft≠Live (sanity, not Done)
```

---

## §4 — Advance journal

Advance writer uses `child` ([`advanceWriter.js`](../../packages/core/src/advance/advanceWriter.js)).

```sql
-- Advance events for Tristan Soft≠Live
select
  id,
  mode,
  payload->>'type'              as event_type,
  payload->>'event_id'          as event_id,
  payload->>'advance_id'        as advance_id,
  payload->>'child'             as child,
  payload->'amounts'->>'amount' as amount,
  payload->>'remainder_before'  as remainder_before,
  payload->>'remainder_after'   as remainder_after,
  payload->'timestamps'->>'recorded_at' as recorded_at,
  payload->>'tx_hash'           as tx_hash,
  payload->>'comment'           as comment,
  payload
from public.advance_journal_entries
where lower(coalesce(payload->>'child', payload->>'wallet', '')) = 'tristan'
order by coalesce(payload->'timestamps'->>'recorded_at', id);
```

Issue count sanity:

```sql
select count(*) as advance_issue_count
from public.advance_journal_entries
where lower(coalesce(payload->>'child', payload->>'wallet', '')) = 'tristan'
  and payload->>'type' = 'issue';
-- expect ~1 Soft≠Live (sanity, not Done)
```

---

## Notes

- Journals = event streams (append-only payload rows). **Remainder / balance** считается проекцией в коде (`projectDebtRemainder` / `projectAdvanceRemainder`) — **отдельной SQL-таблицы остатка нет**.
- `payout` ≠ `payment`: on-chain activity payout к ребёнку vs daily reconcile payment-строка по `wallet`.
- Membership role `child` — identity; MCP tools требуют **parent** Bearer (другой актор).
- Soft≠Live: SQL Present ≠ Live Pass / REQ Done / MCP Done.
- Out of scope этой волны: прогон с dump результатов в репо · debt-limits packaging · tip/pkg.
