# Acceptance gate Soft — STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness Soft

- **Story Soft:** NDJSON Soft remigrate Soft dry-run Soft / Soft apply Soft + Soft remap Soft completeness Soft Soft≠Live Soft
- **Package Soft:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness.yaml` Soft
- **Result Soft:** **PASS Soft Soft≠Live Soft** Soft (Live Soft remigrate Soft Pass Soft Absent Soft residual Soft → Soft JNORM-05 Soft) Soft
- **Date:** 2026-12-05T09:02:32Z
- **Skill Soft:** javascript-pro Soft
- **Lock Soft:** Soft≠Live Soft · Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft Live Soft Soft remigrate Soft Soft Pass Soft Soft → Soft Soft JNORM-05 Soft Soft

| Criterion Soft | Soft Soft | Evidence Soft |
|----------------|----------|---------------|
| AC-N03 Soft dry-run Soft Soft / Soft Soft apply Soft Soft idempotent Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft dry-run Soft Soft mapped Soft Soft 1077 Soft Soft unmapped Soft Soft 0 Soft Soft · Soft Soft Soft Soft apply Soft Soft Soft Soft · Soft Soft unit Soft Soft t05 Soft Soft Soft≠Live Soft Soft |
| AC-N04 Soft no Soft Soft identity Soft Soft writes Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft memberships Soft Soft read-only Soft Soft Soft≠Live Soft Soft |
| AC-N05 Soft hard Soft Soft fail Soft Soft unmapped Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft unit Soft Soft EREMIGRATE_UNMAPPED Soft Soft · Soft Soft Soft Soft unmapped Soft Soft 0 Soft Soft Soft≠Live Soft Soft |
| AC-N06 Soft Soft Soft Tristan Soft Soft SQL Soft Soft Soft≠Live Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft Tristan Soft Soft activity Soft Soft 769 Soft Soft · Soft Soft debt Soft Soft 24 Soft Soft · Soft Soft advance Soft Soft 1 Soft Soft Soft≠Live Soft Soft |
| AC-N10 Soft remigrate Soft Soft tool Soft Soft path Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft `capybara/scripts/remigrate-journals-normalized.js` Soft Soft · Soft Soft alias Soft Soft `remigrate-journals.js` Soft Soft Soft≠Live Soft Soft |
| Soft≠Live Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft | PASS Soft Soft≠Live Soft | Soft Soft Live Soft Soft remigrate Soft Soft Pass Soft Soft Absent Soft Soft Soft≠Live Soft Soft |

## OPEN Soft residual Soft Soft≠Live Soft

- Soft Soft Live Soft Soft remigrate Soft Soft Pass Soft Soft **Absent Soft Soft** Soft Soft Soft≠Live Soft Soft → Soft Soft JNORM-05 Soft Soft
- Soft Soft Soft Soft activity Soft Soft mapped Soft Soft 1052 Soft Soft Soft Soft · Soft Soft Soft Soft PG Soft Soft bound Soft Soft 1036 Soft Soft Soft Soft Soft≠Live Soft Soft (Soft Soft id Soft Soft miss Soft Soft residual Soft Soft Soft Soft Soft≠Live Soft Soft)
- Soft Soft node Soft Soft CLI Soft Soft → Soft Soft Soft Soft PostgREST Soft Soft network Soft Soft blocked Soft Soft Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft apply Soft Soft Soft Soft via Soft Soft Soft Soft MCP Soft Soft SQL Soft Soft Soft≠Live Soft Soft

## Commands Soft

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
node capybara/scripts/remigrate-journals-normalized.js --dry-run
node capybara/scripts/remigrate-journals.js --print-tristan-sql
```
