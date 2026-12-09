# JNORM-18 Soft≠Live residual — attrs jsonb → attribute rows

- **Story:** `STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows`
- **Soft≠Live:** Soft migration · soft backfill CLI · soft unit **Present** · ≠ invent Live Pass Soft≠Live

## Present (soft)

- Table migration `journal_entry_attrs` Soft≠Live
- `journalEntryAttrs.js` explode/backfill/read overlay Soft≠Live
- Writers upsert attr rows on append (`PostgresJournalStore._append`) Soft≠Live
- `backfill-journal-entry-attrs.js` dry-run/apply Soft≠Live
- DROP `attrs` draft: `jnorm18-optional-drop-attrs-column-draft.sql` Soft≠Live

## Absent (OP / Live)

- Live PG `--apply` backfill at scale **Absent** Soft≠Live
- Live DDL DROP `attrs` **Absent** Soft≠Live · **≠ invent DROP attrs Done** Soft≠Live
- REQ-16 lifecycle Done **Absent** Soft≠Live

## Operator

- Optional Live steps only via operator checklist · reconcile row counts before DROP Soft≠Live