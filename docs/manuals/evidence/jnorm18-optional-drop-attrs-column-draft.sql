-- Soft≠Live JNORM-18 — optional DROP COLUMN attrs (OP-gated only).
-- Soft≠Live · ≠ apply in product wave · row counts must match journal_entry_attrs Soft≠Live.
-- See JNORM-13-LIVE-VIEW-DROP-OPERATOR-CHECKLIST.md pattern Soft≠Live.

-- alter table activity_journal_entries drop column if exists attrs;
-- alter table debt_journal_entries drop column if exists attrs;
-- alter table advance_journal_entries drop column if exists attrs;