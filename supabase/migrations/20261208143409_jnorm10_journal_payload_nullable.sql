-- Soft≠Live JNORM-10 Soft — G-DDL-01 Soft · payload nullable Soft.
-- Soft≠Live ≠ invent DROP column payload Soft · ≠ invent Live Pass Soft · ≠ invent REQ-16 Done Soft.
-- Dual-write forever remains Forbidden Soft (arch-05 Soft≠Live Soft).

alter table if exists public.activity_journal_entries
  alter column payload drop not null;

alter table if exists public.debt_journal_entries
  alter column payload drop not null;

alter table if exists public.advance_journal_entries
  alter column payload drop not null;

comment on column public.activity_journal_entries.payload is
  'JNORM-10 Soft≠Live Soft: jsonb nullable Soft — columns-primary write Soft allowed Soft · ≠ invent DROP Soft';

comment on column public.debt_journal_entries.payload is
  'JNORM-10 Soft≠Live Soft: jsonb nullable Soft — columns-primary write Soft allowed Soft · ≠ invent DROP Soft';

comment on column public.advance_journal_entries.payload is
  'JNORM-10 Soft≠Live Soft: jsonb nullable Soft — columns-primary write Soft allowed Soft · ≠ invent DROP Soft';
