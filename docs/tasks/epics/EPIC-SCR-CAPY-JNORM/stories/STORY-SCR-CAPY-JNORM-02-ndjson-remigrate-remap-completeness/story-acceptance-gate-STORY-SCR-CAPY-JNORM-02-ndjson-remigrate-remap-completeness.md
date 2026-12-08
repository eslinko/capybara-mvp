# Acceptance gate — STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness

- **Story:** NDJSON remigrate dry-run / apply + remap completeness Soft≠Live
- **Package:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness.yaml`
- **Result:** **PASS Soft≠Live ** (Live remigrate Pass Absent residual → JNORM-05)
- **Date:** 2026-12-05T09:02:32Z
- **Skill:** javascript-pro
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-16 Done · Live remigrate Pass → JNORM-05

| Criterion | | Evidence |
|----------------|----------|---------------|
| AC-N03 dry-run / apply idempotent | PASS Soft≠Live | dry-run mapped 1077 unmapped 0 · apply · Soft unit t05 Soft≠Live |
| AC-N04 no identity writes | PASS Soft≠Live | memberships read-only Soft≠Live |
| AC-N05 hard fail unmapped | PASS Soft≠Live | Soft unit EREMIGRATE_UNMAPPED · unmapped 0 Soft≠Live |
| AC-N06 Tristan SQL Soft≠Live | PASS Soft≠Live | Tristan activity 769 · debt 24 · advance 1 Soft≠Live |
| AC-N10 remigrate tool path | PASS Soft≠Live | `capybara/scripts/remigrate-journals-normalized.js` · alias `remigrate-journals.js` Soft≠Live |
| Soft≠Live · ≠ invent Live Pass | PASS Soft≠Live | Live remigrate Pass Absent Soft≠Live |

## OPEN residual Soft≠Live

- Live remigrate Pass **Absent ** Soft≠Live → JNORM-05
- activity mapped 1052 · PG bound 1036 Soft≠Live (id miss residual Soft≠Live)
- node CLI → PostgREST network blocked Soft≠Live · apply via MCP SQL Soft≠Live

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
node capybara/scripts/remigrate-journals-normalized.js --dry-run
node capybara/scripts/remigrate-journals.js --print-tristan-sql
```
