-- Soft≠Live JNORM-18 — one shared attr-row table for activity · debt · advance residuals.
-- Soft≠Live · ≠ invent Live DROP `attrs` Done / REQ-16 Done Soft≠Live.

create table if not exists public.journal_entry_attrs (
  id uuid primary key default gen_random_uuid(),
  journal_kind text not null check (journal_kind in ('activity', 'debt', 'advance')),
  entry_id text not null,
  attr_key text not null,
  attr_value jsonb not null,
  created_at timestamptz not null default now(),
  unique (journal_kind, entry_id, attr_key)
);

create index if not exists journal_entry_attrs_kind_entry_idx
  on public.journal_entry_attrs (journal_kind, entry_id);

comment on table public.journal_entry_attrs is
  'JNORM-18 Soft≠Live: residual journal attrs (one row per key; lists/objects stored in attr_value jsonb).';