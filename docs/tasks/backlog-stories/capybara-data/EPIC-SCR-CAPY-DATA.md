# EPIC-SCR-CAPY-DATA — MongoDB journal (readonly deploy)

> **Профиль:** data · **Префикс story:** `STORY-SCR-CAPY-MDB-*`  
> **План:** [plan-migration §8](../../analysis/plan-migration-scripts-to-capybara-2026-07-07.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · stories #32–37

## Зачем

Readonly deploy показывает Journal без локальных NDJSON. Dual-write сохраняет CLI workflow оператора; Mongo — source of truth для cloud UI.

## Migration strategy

1. Dual-write: NDJSON append + Mongo insert (MDB-02)
2. Backfill history (MDB-03)
3. Server reads Mongo primary, NDJSON fallback (MDB-04)
4. Sync job local→cloud (MDB-05)
5. Parity validation (MDB-06)

## Collection `ledger_entries` (draft)

```javascript
{ wallet, type, operation, comment, group_id, entrega_id,
  amount, txHash, child, timestamp, mode, mock, raw }
```

Indexes: `{ wallet: 1, operation: 1, timestamp: -1 }`, `{ txHash: 1 }`

Env: `CAPYBARA_MONGODB_URI`

## Stories

| # | Story |
|---|-------|
| 01 | [MDB-01 — mongo schema](STORY-SCR-CAPY-MDB-01-mongo-schema.md) |
| 02 | [MDB-02 — dual-write hook](STORY-SCR-CAPY-MDB-02-dual-write.md) |
| 03 | [MDB-03 — backfill script](STORY-SCR-CAPY-MDB-03-backfill-script.md) |
| 04 | [MDB-04 — mongo primary read](STORY-SCR-CAPY-MDB-04-mongo-primary-read.md) |
| 05 | [MDB-05 — sync job](STORY-SCR-CAPY-MDB-05-sync-job.md) |
| 06 | [MDB-06 — readonly validation](STORY-SCR-CAPY-MDB-06-readonly-validation.md) |

## Epic Goal

- [ ] Readonly instance shows same journal rows as local NDJSON
- [ ] CLI continues writing NDJSON after cutover
- [ ] Dual-write failure does not block NDJSON write

## Зависит от

EPIC-SCR-CAPY-CORE (CAPY-06), EPIC-SCR-CAPY-SRV (SRV-03), EPIC-SCR-CAPYUI (CAPYUI-01 for MDB-06).
