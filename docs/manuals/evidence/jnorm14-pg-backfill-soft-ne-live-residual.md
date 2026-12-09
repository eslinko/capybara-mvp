# JNORM-14 residual — PG payload columns backfill Soft≠Live

- **Story:** STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill
- **Soft Present:** `packages/core/src/journals/pgPayloadColumnsBackfillRunner.js` · `scripts/backfill-journal-payload-columns.js` · attrs extend in `remigrateNormalizedRunner.js` · soft unit `jnorm14-pg-payload-columns-backfill.test.js`
- **Live PG `--apply` backfill Pass Absent:** production Supabase mutation ≠ verified in this wave Soft≠Live · OP-gated Soft≠Live
- **Orphan-empty honesty:** rows with `payload` null and inventory still empty are counted in dry-run · cite soft JNORM-12 — backfill ≠ invent `user_id` bind Soft≠Live
- **≠ invent:** Live PG backfill Pass evidence · REQ-16 Done · REQ-16 Accepted alone Soft≠Live

Soft≠Live · dry-run metrics (`orphan_empty` · `attrs_miss_rows`) are Soft honesty only — not Live corpus closure.