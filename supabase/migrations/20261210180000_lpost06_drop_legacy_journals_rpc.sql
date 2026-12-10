-- Soft≠Live LPOST-06 — service RPC for migrate CLI `--drop-old` (JS gates run first).

create or replace function public.lpost06_drop_legacy_journal_tables()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Неудачная попытка: выплата, снимок дня и зачёт лежали в одном журнале.
  -- v_child_ledger_columns сохраняет имя и этой командой не удаляется.
  drop table if exists public.activity_journal_entries;
  drop table if exists public.debt_journal_entries;
  drop table if exists public.advance_journal_entries;
end;
$$;

revoke all on function public.lpost06_drop_legacy_journal_tables() from public;
grant execute on function public.lpost06_drop_legacy_journal_tables() to service_role;