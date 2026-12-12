# 03 — Tail removal and coexistence

**Package:** `18-parent-soa-statement-wave` · parent [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-12T15:46:26Z`

## Product source

REQ-18 §2 SoT / хвосты / archive carve-out · AC-S05

## Order (DP5)

1. **Compose + statement** — общий DI/БД + statement service/tool (родитель рано видит отчёт).  
2. **Redirect write SoT** — runtime write/read journal только через новый склад (posting/documents), не NDJSON и не legacy table names.  
3. **Strip tails** — убрать из runtime path и USER-MANUAL опору на:
   - `activity_journal_entries` / `advance_journal_entries` / `debt_journal_entries`
   - NDJSON SoT под `capybara/logs/capybara/`

## As-is (cite)

| Seam | Path |
|------|------|
| LEGACY map | `packages/core/src/journals/PostgresJournalStore.js` строки 10–14 (`LEGACY_JOURNAL_TABLES`) |
| NDJSON writer | `packages/core/src/daily-payments/ndjsonLogWriter.js` `appendTypedLedgerEntries` |
| DEFAULT_LOG_DIR | `packages/core/src/daily-payments/ndjsonLogReader.js` строка 8 |
| Migrate logs root | `packages/core/src/journals/ledgerMigrateRunner.js` строка 18 |
| Live DB | Три старые journal-таблицы **сняты** (REQ-18 §0); повторный DROP — OOS |

## Archive carve-out (DP9)

- Исторические LPOST SQL на диске — допустимы.  
- `migrate-ledger-from-json` / чтение `*.ndjson` — только archive, **вне** runtime host/MCP/CLI path.  
- Не invent удаление всей истории миграций.

## Honesty

Dual-path во время strangler допустим и должен быть явным. Soft unit green ≠ Live Pass (AC-S08).

## Not in this doc

NEW STORY · invent Live Pass · re-DROP
