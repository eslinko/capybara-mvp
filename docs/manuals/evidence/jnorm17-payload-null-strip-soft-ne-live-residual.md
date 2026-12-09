# JNORM-17 — Payload null strip · Soft≠Live residual

- **Story:** `STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate`
- **Soft unit:** `npm test -- --grep JNORM-17`
- **CLI (OP DB):** `node scripts/strip-journal-payload-null.js --dry-run` · `--apply`

## Soft facts

- Runner + dry-run/apply **Present** in repo Soft≠Live · **≠** Live production strip Pass Soft≠Live.
- Optional `DROP COLUMN payload` **only** via [`JNORM-13-LIVE-VIEW-DROP-OPERATOR-CHECKLIST.md`](../JNORM-13-LIVE-VIEW-DROP-OPERATOR-CHECKLIST.md) Soft≠Live · draft SQL pointer: [`jnorm17-optional-drop-payload-column-draft.sql`](./jnorm17-optional-drop-payload-column-draft.sql).

## OPEN (OP-gated)

- Live PG `--apply` strip on production **Absent** Soft≠Live.
- Live DDL DROP payload **Absent** Soft≠Live · **≠ invent DROP Done** Soft≠Live.
- **≠ invent REQ-16 Done** · **≠ invent Live Pass** Soft≠Live.

## JNORM-18 note

- attrs-miss gate **FailClosed** until JNORM-18 attr-row SSOT or documented Accept Soft≠Live · operator order **17 before 18**.