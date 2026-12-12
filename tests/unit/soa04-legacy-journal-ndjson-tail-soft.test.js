'use strict';

/**
 * SOA-04 — legacy journal names + NDJSON not runtime SoT Soft≠Live.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const path = require('path');
const {
  ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES,
} = require('../../packages/core/src/journals/archiveLegacyJournalTableNames');
const {
  PostgresJournalStore,
  RUNTIME_LEDGER_ENTITY_TABLES,
} = require('../../packages/core/src/journals/PostgresJournalStore');
const {
  ARCHIVE_NDJSON_LOG_DIR,
  RUNTIME_NDJSON_NOT_SOT,
} = require('../../packages/core/src/daily-payments/ndjsonLogReader');
const {
  appendTypedLedgerEntries,
  RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE,
} = require('../../packages/core/src/daily-payments/ndjsonLogWriter');
const {
  ARCHIVE_LOGS_ROOT,
  runLedgerMigrate,
} = require('../../packages/core/src/journals/ledgerMigrateRunner');

const CORE_ROOT = path.join(__dirname, '../../packages/core/src');

describe('SOA-04 legacy journal / NDJSON tail removal Soft≠Live', () => {
  it('runtime PostgresJournalStore.js has no legacy table name strings', async () => {
    const src = await fs.readFile(
      path.join(CORE_ROOT, 'journals/PostgresJournalStore.js'),
      'utf8',
    );
    expect(src).to.include('allowance_line');
    expect(src).to.not.include('activity_journal_entries');
    expect(RUNTIME_LEDGER_ENTITY_TABLES.activity).to.equal('allowance_line');
  });

  it('archive module exposes canonical legacy journal table names (DP9)', () => {
    expect(ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES.activity).to.equal(
      'activity_journal_entries',
    );
    expect(PostgresJournalStore.LIST_PAGE_SIZE).to.equal(1000);
  });

  it('mock/attrs modules retain legacy name strings (documented residual; not Postgres runtime)', async () => {
    const memorySrc = await fs.readFile(
      path.join(CORE_ROOT, 'journals/MemoryJournalStore.js'),
      'utf8',
    );
    const attrsSrc = await fs.readFile(
      path.join(CORE_ROOT, 'journals/journalEntryAttrs.js'),
      'utf8',
    );
    expect(memorySrc).to.include('activity_journal_entries');
    expect(attrsSrc).to.include('activity_journal_entries');
  });

  it('NDJSON runtime markers: archive dir + writes require journalStore', () => {
    expect(RUNTIME_NDJSON_NOT_SOT).to.equal(true);
    expect(RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE).to.equal(true);
    expect(ARCHIVE_NDJSON_LOG_DIR).to.match(/logs[\\/]capybara$/);
  });

  it('appendTypedLedgerEntries fail-closed without journalStore (AC-S05)', async () => {
    try {
      await appendTypedLedgerEntries({
        wallet: 'tristan',
        entries: [{ type: 'charge', amount: '1' }],
        logDir: ARCHIVE_NDJSON_LOG_DIR,
      });
      expect.fail('expected journalStore required');
    } catch (err) {
      expect(err.message).to.match(/journalStore/i);
    }
  });

  it('ledgerMigrateRunner exposes archive logs root (DP9 carve-out)', () => {
    expect(ARCHIVE_LOGS_ROOT).to.match(/logs[\\/]capybara$/);
    expect(typeof runLedgerMigrate).to.equal('function');
  });

  it('USER-MANUAL documents NDJSON archive ≠ runtime SoT', async () => {
    const manual = await fs.readFile(
      path.join(__dirname, '../../docs/manuals/USER-MANUAL.md'),
      'utf8',
    );
    expect(manual).to.match(/не SoT|≠ SoT/i);
    expect(manual).to.include('activity_journal_entries');
  });
});