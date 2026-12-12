# Архив REQ-17

Шесть команд ниже — учебный след неудачной загрузки в три широких журнала. Запускать их и вызывать из переноса `scripts/migrate-ledger-from-json.js` нельзя. Список и запрет — в `docs/requirements/17-ledger-postings-and-documents.md`, раздел 8.

- `import-journals.js`
- `remigrate-journals.js`
- `remigrate-journals-normalized.js`
- `backfill-journal-payload-columns.js`
- `backfill-journal-entry-attrs.js`
- `strip-journal-payload-null.js`

`remigrate-journals.js` подключает соседний `remigrate-journals-normalized.js`. Живой разбор остаётся в `packages/core/src/journals/remigrateNormalizedRunner.js` и сюда не переезжал.

Относительные `require('../packages/...')` написаны для старого каталога `scripts/`. Из `archive/` эти файлы не запускаются.
