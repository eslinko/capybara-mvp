-- JCUT-04 / AC-J07 — journal tables RLS; deny anon/authenticated; host service_role Soft
-- Soft≠Live: migration Present in Git ≠ invent Live Pass / REQ-14 Done / Live RLS apply Done.
-- Arch-14/03 Q7: ENABLE RLS; no permissive anon/authenticated policies; service_role host bypass.
-- Exact CREATE POLICY for JWT claims not invented here (OOS).

-- t01: ENABLE RLS on three journal tables Soft
alter table public.activity_journal_entries enable row level security;
alter table public.advance_journal_entries enable row level security;
alter table public.debt_journal_entries enable row level security;

-- t02: default deny open-table posture Soft (RLS on + no grant to anon/authenticated)
-- No CREATE POLICY for anon/authenticated → fail-closed under RLS Soft.
revoke all on table public.activity_journal_entries from anon, authenticated;
revoke all on table public.advance_journal_entries from anon, authenticated;
revoke all on table public.debt_journal_entries from anon, authenticated;

-- t03: host continues via service_role Soft (bypass RLS; same Auth secret key path)
grant all on table public.activity_journal_entries to service_role;
grant all on table public.advance_journal_entries to service_role;
grant all on table public.debt_journal_entries to service_role;
