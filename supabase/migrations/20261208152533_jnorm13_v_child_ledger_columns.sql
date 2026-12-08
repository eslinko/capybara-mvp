-- Soft≠Live JNORM-13 — G-PROC-01 · column-only child ledger view (draft → repo migration Soft).
-- Soft≠Live ≠ invent Live Pass · ≠ invent REQ-16 Done · ≠ invent DROP column payload Soft.
-- Live apply view + optional DROP — OP-gated (see JNORM-13-LIVE-VIEW-DROP-OPERATOR-CHECKLIST.md).

create or replace view public.v_child_ledger_columns as
select
  'activity'::text as journal,
  a.id,
  a.mode,
  lower(m.address) as address,
  m.role,
  a.family_id,
  a.user_id,
  a.entry_type,
  a.recorded_at,
  a.amount_raw,
  a.amount_human,
  a.from_addr,
  a.to_addr,
  a.tx_hash,
  a.block,
  a.submission_id as subject_id,
  null::text as remainder_before,
  null::text as remainder_after,
  null::text as comment,
  null::text as operation_id,
  null::text as scope_chain_id,
  null::text as scope_token,
  null::text as scope_pool,
  a.attrs
from public.activity_journal_entries a
inner join public.memberships m
  on m.user_id = a.user_id
 and m.role = 'child'
where a.mode = 'gfl_reality'

union all

select
  'debt'::text,
  d.id,
  d.mode,
  lower(m.address),
  m.role,
  d.family_id,
  d.user_id,
  d.entry_type,
  d.recorded_at,
  d.amount_raw,
  null::text,
  null::text,
  null::text,
  d.tx_hash,
  null::text,
  d.debt_id,
  d.remainder_before,
  d.remainder_after,
  d.comment,
  d.operation_id,
  d.scope_chain_id,
  d.scope_token,
  d.scope_pool,
  d.attrs
from public.debt_journal_entries d
inner join public.memberships m
  on m.user_id = d.user_id
 and m.role = 'child'
where d.mode = 'gfl_reality'

union all

select
  'advance'::text,
  v.id,
  v.mode,
  lower(m.address),
  m.role,
  v.family_id,
  v.user_id,
  v.entry_type,
  v.recorded_at,
  v.amount_raw,
  null::text,
  null::text,
  null::text,
  v.tx_hash,
  null::text,
  v.advance_id,
  v.remainder_before,
  v.remainder_after,
  v.comment,
  v.operation_id,
  v.scope_chain_id,
  v.scope_token,
  v.scope_pool,
  v.attrs
from public.advance_journal_entries v
inner join public.memberships m
  on m.user_id = v.user_id
 and m.role = 'child'
where v.mode = 'gfl_reality';

comment on view public.v_child_ledger_columns is
  'JNORM-13 Soft≠Live: column-only child gfl_reality ledger projection · no payload column · Live apply OP-gated Soft';