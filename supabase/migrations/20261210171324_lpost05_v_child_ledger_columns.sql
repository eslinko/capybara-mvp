-- Soft≠Live LPOST-05 — v_child_ledger_columns reads posting (REQ-17 §2).
-- Soft≠Live · ≠ invent Live Pass / REQ-17 Done · jnorm13 history file unchanged.
-- Fresh local apply: jnorm13 view column `id` is text; replace requires drop (42P16).

drop view if exists public.v_child_ledger_columns;

create view public.v_child_ledger_columns as
select
  case
    when p.purpose in ('daily_payout', 'activity_payout', 'sweep', 'pool_charge') then 'activity'::text
    when p.purpose = 'debt_repay' then 'debt'::text
    when p.purpose in ('advance_issue', 'advance_settle') then 'advance'::text
  end as journal,
  p.id::text as id,
  p.mode,
  lower(m.address) as address,
  m.role,
  m.family_id,
  m.user_id,
  p.purpose::text as entry_type,
  p.posted_at as recorded_at,
  p.amount_raw,
  p.amount_human,
  lower(m_from.address) as from_addr,
  lower(m_to.address) as to_addr,
  p.tx_hash,
  p.block_no as block,
  case
    when p.purpose = 'activity_payout' then asm.id::text
    when p.purpose = 'debt_repay' then de.debt_id
    when p.purpose in ('advance_issue', 'advance_settle') then adv.id::text
    else null::text
  end as subject_id,
  null::text as remainder_before,
  null::text as remainder_after,
  case
    when p.purpose = 'daily_payout' then alw.comment
    when p.purpose = 'activity_payout' then asm.comment
    else coalesce(de.comment, adv.comment, p.comment)
  end as comment,
  de.operation_id,
  null::text as scope_chain_id,
  null::text as scope_token,
  null::text as scope_pool,
  null::jsonb as attrs
from public.posting p
inner join public.memberships m
  on m.role = 'child'
 and (p.from_membership_id = m.id or p.to_membership_id = m.id)
inner join public.memberships m_from
  on m_from.id = p.from_membership_id
inner join public.memberships m_to
  on m_to.id = p.to_membership_id
left join public.allowance alw
  on alw.posting_id = p.id
 and p.purpose = 'daily_payout'
left join public.assessment asm
  on asm.posting_id = p.id
 and p.purpose = 'activity_payout'
left join public.debt_event de
  on de.posting_id = p.id
 and de.kind = 'repay'
left join public.advance adv
  on adv.issue_posting_id = p.id
  or adv.settle_posting_id = p.id
where p.mode = 'gfl_reality';

comment on view public.v_child_ledger_columns is
  'LPOST-05 Soft≠Live: child gfl_reality postings + document captions (allowance/assessment) · no legacy journal tables · Live apply OP-gated Soft';