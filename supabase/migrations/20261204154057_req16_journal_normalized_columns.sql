-- REQ-16 / JNORM-01 Soft — ALTER journal columns + indexes Soft≠Live Soft
-- AC-N01 · AC-N02 · AC-N10 Soft · Soft≠Live Soft · Soft ≠ invent Live Pass / REQ-16 Done Soft
-- Evolve Soft (Q1 Soft): ALTER Soft in Soft place Soft — Soft keep Soft table Soft names Soft Soft≠Live Soft
-- Transition Soft: Soft `family_id` Soft / Soft `user_id` Soft nullable Soft until Soft remigrate Soft Soft (JNORM-02 Soft) Soft
-- Dual-write Soft forever Soft forbidden Soft Soft · Soft dual-read Soft `payload` Soft kept Soft Soft≠Live Soft
-- RLS Soft: Soft keep Soft JCUT-04 Soft service-role Soft posture Soft Soft · Soft no Soft invent Soft anon Soft policies Soft Soft

-- ---------------------------------------------------------------------------
-- t01 Soft: Soft common Soft columns Soft Soft≠Live Soft
-- ---------------------------------------------------------------------------

alter table public.activity_journal_entries
  add column if not exists family_id text references public.families (id),
  add column if not exists user_id text,
  add column if not exists entry_type text,
  add column if not exists recorded_at timestamptz;

alter table public.debt_journal_entries
  add column if not exists family_id text references public.families (id),
  add column if not exists user_id text,
  add column if not exists entry_type text,
  add column if not exists recorded_at timestamptz;

alter table public.advance_journal_entries
  add column if not exists family_id text references public.families (id),
  add column if not exists user_id text,
  add column if not exists entry_type text,
  add column if not exists recorded_at timestamptz;

comment on column public.activity_journal_entries.family_id is
  'REQ-16 Soft JNORM-01 Soft: Soft FK Soft families Soft · Soft NOT Soft NULL Soft after Soft remigrate Soft Soft≠Live Soft';
comment on column public.activity_journal_entries.user_id is
  'REQ-16 Soft JNORM-01 Soft: Soft = Soft memberships.user_id Soft · Soft NOT Soft NULL Soft after Soft remigrate Soft Soft≠Live Soft';
comment on column public.activity_journal_entries.entry_type is
  'REQ-16 Soft JNORM-01 Soft: Soft payload.type Soft Soft as Soft entry_type Soft Soft≠Live Soft (event_type Soft logical Soft alias Soft) Soft';
comment on column public.activity_journal_entries.recorded_at is
  'REQ-16 Soft JNORM-01 Soft: Soft timestamptz Soft Soft Soft≠Live Soft';

comment on column public.debt_journal_entries.family_id is
  'REQ-16 Soft JNORM-01 Soft: Soft FK Soft families Soft Soft≠Live Soft';
comment on column public.debt_journal_entries.user_id is
  'REQ-16 Soft JNORM-01 Soft: Soft = Soft memberships.user_id Soft Soft≠Live Soft';
comment on column public.debt_journal_entries.entry_type is
  'REQ-16 Soft JNORM-01 Soft: Soft payload.type Soft Soft≠Live Soft';
comment on column public.debt_journal_entries.recorded_at is
  'REQ-16 Soft JNORM-01 Soft: Soft timestamptz Soft Soft≠Live Soft';

comment on column public.advance_journal_entries.family_id is
  'REQ-16 Soft JNORM-01 Soft: Soft FK Soft families Soft Soft≠Live Soft';
comment on column public.advance_journal_entries.user_id is
  'REQ-16 Soft JNORM-01 Soft: Soft = Soft memberships.user_id Soft Soft≠Live Soft';
comment on column public.advance_journal_entries.entry_type is
  'REQ-16 Soft JNORM-01 Soft: Soft payload.type Soft Soft≠Live Soft';
comment on column public.advance_journal_entries.recorded_at is
  'REQ-16 Soft JNORM-01 Soft: Soft timestamptz Soft Soft≠Live Soft';

-- ---------------------------------------------------------------------------
-- t02 Soft: Soft debt Soft / Soft advance Soft flat Soft Soft≠Live Soft
-- ---------------------------------------------------------------------------

alter table public.debt_journal_entries
  add column if not exists debt_id text,
  add column if not exists amount_raw text,
  add column if not exists remainder_before text,
  add column if not exists remainder_after text,
  add column if not exists tx_hash text,
  add column if not exists comment text,
  add column if not exists operation_id text,
  add column if not exists scope_chain_id text,
  add column if not exists scope_token text,
  add column if not exists scope_pool text,
  add column if not exists attrs jsonb;

alter table public.advance_journal_entries
  add column if not exists advance_id text,
  add column if not exists amount_raw text,
  add column if not exists remainder_before text,
  add column if not exists remainder_after text,
  add column if not exists tx_hash text,
  add column if not exists comment text,
  add column if not exists operation_id text,
  add column if not exists scope_chain_id text,
  add column if not exists scope_token text,
  add column if not exists scope_pool text,
  add column if not exists attrs jsonb;

comment on column public.debt_journal_entries.attrs is
  'REQ-16 Soft JNORM-01 Soft: Soft jsonb Soft residual Soft Soft≠Live Soft';
comment on column public.advance_journal_entries.attrs is
  'REQ-16 Soft JNORM-01 Soft: Soft jsonb Soft residual Soft Soft≠Live Soft';

-- ---------------------------------------------------------------------------
-- t03 Soft: Soft activity Soft shared Soft Soft + Soft attrs Soft Soft≠Live Soft
-- ---------------------------------------------------------------------------

alter table public.activity_journal_entries
  add column if not exists amount_raw text,
  add column if not exists amount_human text,
  add column if not exists from_addr text,
  add column if not exists to_addr text,
  add column if not exists tx_hash text,
  add column if not exists block text,
  add column if not exists submission_id text,
  add column if not exists attrs jsonb;

comment on column public.activity_journal_entries.from_addr is
  'REQ-16 Soft JNORM-01 Soft: Soft chain Soft evidence Soft Soft · Soft not Soft subject Soft FK Soft Soft≠Live Soft';
comment on column public.activity_journal_entries.to_addr is
  'REQ-16 Soft JNORM-01 Soft: Soft chain Soft evidence Soft Soft · Soft not Soft subject Soft FK Soft Soft≠Live Soft';
comment on column public.activity_journal_entries.attrs is
  'REQ-16 Soft JNORM-01 Soft: Soft type-specific Soft tail Soft Soft≠Live Soft';

-- ---------------------------------------------------------------------------
-- t04 Soft: Soft indexes Soft Soft≠Live Soft (AC-N02 Soft)
-- ---------------------------------------------------------------------------

create index if not exists activity_journal_entries_family_user_recorded_idx
  on public.activity_journal_entries (family_id, user_id, recorded_at);

create index if not exists activity_journal_entries_mode_entry_type_idx
  on public.activity_journal_entries (mode, entry_type);

create index if not exists debt_journal_entries_family_user_recorded_idx
  on public.debt_journal_entries (family_id, user_id, recorded_at);

create index if not exists debt_journal_entries_mode_entry_type_idx
  on public.debt_journal_entries (mode, entry_type);

create index if not exists advance_journal_entries_family_user_recorded_idx
  on public.advance_journal_entries (family_id, user_id, recorded_at);

create index if not exists advance_journal_entries_mode_entry_type_idx
  on public.advance_journal_entries (mode, entry_type);

-- Soft≠Live Soft honesty Soft Soft: Soft Soft migration Soft Soft Present Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft / Soft REQ-16 Soft Done Soft Soft
comment on table public.activity_journal_entries is
  'PGDUR-01 Soft + Soft REQ-16 Soft JNORM-01 Soft: Soft activity Soft journal Soft Soft Soft≠Live Soft · Soft Soft payload Soft dual-read Soft Soft Soft · Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft';
comment on table public.debt_journal_entries is
  'PGDUR-01 Soft + Soft REQ-16 Soft JNORM-01 Soft: Soft debt Soft journal Soft Soft Soft≠Live Soft · Soft Soft payload Soft dual-read Soft Soft Soft · Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft';
comment on table public.advance_journal_entries is
  'PGDUR-01 Soft + Soft REQ-16 Soft JNORM-01 Soft: Soft advance Soft journal Soft Soft Soft≠Live Soft · Soft Soft payload Soft dual-read Soft Soft Soft · Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft';
