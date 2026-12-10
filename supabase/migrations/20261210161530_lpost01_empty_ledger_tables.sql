-- Soft≠Live LPOST-01 — empty posting + document tables (REQ-17 §4).
-- Soft≠Live · ≠ invent Live Pass / REQ-17 Done · empty DDL only.

-- 4.1 posting
create table if not exists public.posting (
  id uuid primary key default gen_random_uuid(),
  purpose text not null check (
    purpose in (
      'daily_payout',
      'activity_payout',
      'sweep',
      'pool_charge',
      'debt_repay',
      'advance_issue',
      'advance_settle'
    )
  ),
  from_membership_id text not null references public.memberships (id),
  to_membership_id text not null references public.memberships (id),
  amount_raw bigint not null check (amount_raw > 0),
  amount_human text not null,
  tx_hash text,
  block_no bigint,
  status text not null check (status in ('posted', 'failed')),
  posted_at timestamptz not null,
  mode text not null check (mode in ('mock', 'gfl_reality')),
  comment text,
  batch_id text,
  constraint posting_distinct_memberships check (from_membership_id <> to_membership_id)
);

create index if not exists posting_from_membership_idx on public.posting (from_membership_id);
create index if not exists posting_to_membership_idx on public.posting (to_membership_id);

comment on table public.posting is
  'LPOST-01: one $CAPY transfer; tx_hash gfl_reality posted rule enforced in writers (LPOST-04), not blanket DDL.';

-- 4.2 allowance
create table if not exists public.allowance (
  id uuid primary key default gen_random_uuid(),
  child_membership_id text not null references public.memberships (id),
  mode text not null check (mode in ('mock', 'gfl_reality')),
  period_from date not null,
  period_to date not null,
  rate_raw bigint not null,
  comment text,
  created_at timestamptz not null default now(),
  posting_id uuid references public.posting (id)
);

create index if not exists allowance_child_membership_idx on public.allowance (child_membership_id);

-- 4.3 allowance_line
create table if not exists public.allowance_line (
  allowance_id uuid not null references public.allowance (id) on delete cascade,
  day date not null,
  expected_raw bigint not null,
  actual_raw bigint not null,
  primary key (allowance_id, day)
);

-- 4.4 assessment
create table if not exists public.assessment (
  id uuid primary key default gen_random_uuid(),
  child_membership_id text not null references public.memberships (id),
  system_code text not null check (system_code in ('ru', 'cidead')),
  level text not null,
  metric text not null check (metric in ('percent', 'score_0_10', 'error_count')),
  score text not null,
  subject text,
  activity_type text not null check (activity_type in ('control', 'exam')),
  subtype text not null,
  mode text not null check (mode in ('mock', 'gfl_reality')),
  period_label text,
  comment text,
  created_at timestamptz not null default now(),
  posting_id uuid references public.posting (id),
  advance_id text
);

create index if not exists assessment_child_membership_idx on public.assessment (child_membership_id);

-- 4.5 debt
create table if not exists public.debt (
  id text primary key,
  child_membership_id text not null references public.memberships (id),
  mode text not null check (mode in ('mock', 'gfl_reality')),
  principal_raw bigint not null check (principal_raw > 0),
  comment text,
  due_on date,
  status text not null check (status in ('open', 'closed')),
  opened_at timestamptz not null default now()
);

-- 4.6 debt_event
create table if not exists public.debt_event (
  id uuid primary key default gen_random_uuid(),
  debt_id text not null references public.debt (id) on delete cascade,
  kind text not null check (
    kind in (
      'create',
      'set_due',
      'fine',
      'cancel_fine',
      'forgive',
      'repay_intent',
      'repay_pending',
      'repay_failed',
      'repay',
      'sanction_add',
      'sanction_cancel',
      'closure_resolve'
    )
  ),
  amount_raw bigint,
  posting_id uuid references public.posting (id),
  operation_id text,
  sanction_id text,
  sanction_type text check (sanction_type is null or sanction_type in ('gadget', 'block-new-debts')),
  gadget_minutes integer,
  decision text check (decision is null or decision in ('leave', 'cancel')),
  comment text,
  created_at timestamptz not null default now(),
  constraint debt_event_repay_requires_posting check (
    kind <> 'repay' or posting_id is not null
  ),
  constraint debt_event_non_repay_no_posting check (
    kind = 'repay' or posting_id is null
  )
);

create unique index if not exists debt_event_repay_posting_id_unique
  on public.debt_event (posting_id)
  where kind = 'repay' and posting_id is not null;

create index if not exists debt_event_debt_id_idx on public.debt_event (debt_id);

-- 4.7 debt_sanction_day
create table if not exists public.debt_sanction_day (
  debt_event_id uuid not null references public.debt_event (id) on delete cascade,
  day date not null,
  primary key (debt_event_id, day)
);

-- 4.8 advance
create table if not exists public.advance (
  id text primary key,
  child_membership_id text not null references public.memberships (id),
  mode text not null check (mode in ('mock', 'gfl_reality')),
  principal_raw bigint not null check (principal_raw > 0),
  comment text,
  status text not null check (status in ('open', 'settled', 'forgiven')),
  issue_posting_id uuid not null references public.posting (id),
  settle_posting_id uuid references public.posting (id),
  opened_at timestamptz not null default now(),
  constraint advance_settled_requires_settle_posting check (
    status <> 'settled' or settle_posting_id is not null
  ),
  constraint advance_open_forgiven_no_settle check (
    status not in ('open', 'forgiven') or settle_posting_id is null
  )
);

create unique index if not exists advance_issue_posting_id_unique on public.advance (issue_posting_id);
create unique index if not exists advance_settle_posting_id_unique
  on public.advance (settle_posting_id)
  where settle_posting_id is not null;

-- assessment.advance_id FK added after advance table exists
alter table public.assessment
  add constraint assessment_advance_id_fkey
  foreign key (advance_id) references public.advance (id);