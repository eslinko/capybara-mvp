'use strict';

/**
 * LPOST-06 — `--drop-old` gates + DROP Soft≠Live.
 * Scope: Memory store ≠ Live PG DROP · ≠ invent Live Pass / REQ-17 Done.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const path = require('path');
const {
  LEGACY_JOURNAL_TABLE_NAMES,
  DROP_OLD_COMMENT_PHRASE,
  legacyJournalNamesInSource,
  collectActionWriteSeamLegacyHits,
  collectLegacyJournalStoreWriteHits,
  assertActionWriteSeamClearOfLegacyNames,
  assertChildLedgerViewClearOfLegacyNames,
  buildDropLegacyJournalsSql,
  readRepoEffectiveChildLedgerViewSql,
  MemoryLedgerDropOldStore,
  runLedgerDropOld,
  MemoryLedgerMigrateStore,
  applyLedgerMigratePlan,
  buildLedgerMigratePlan,
  LEDGER_FAMILY_SSOT,
} = require('../../packages/core/src/journals');

describe('LPOST-06 drop-old Soft≠Live', () => {
  it('t01 AC-LPOST-06a current action-write seam has no legacy table names', () => {
    expect(collectActionWriteSeamLegacyHits()).to.deep.equal([]);
    expect(() => assertActionWriteSeamClearOfLegacyNames()).to.not.throw();
    expect(
      legacyJournalNamesInSource('insert into activity_journal_entries'),
    ).to.include('activity_journal_entries');
  });

  it('t01 AC-LPOST-06a refuse helper fires on legacy names in source', () => {
    expect(() =>
      assertChildLedgerViewClearOfLegacyNames(
        'select * from activity_journal_entries',
      ),
    )
      .to.throw()
      .with.property('code', 'ELPOST_DROP_OLD_VIEW_REF');
  });

  it('t02 AC-LPOST-06b refuses while view references legacy journals', () => {
    expect(() =>
      assertChildLedgerViewClearOfLegacyNames(
        'create view v_child_ledger_columns as select * from debt_journal_entries;',
      ),
    )
      .to.throw()
      .with.property('code', 'ELPOST_DROP_OLD_VIEW_REF');
  });

  it('t03 AC-LPOST-06c DROP SQL phrase and memory store mechanics', async () => {
    const store = new MemoryLedgerDropOldStore();
    const sql = buildDropLegacyJournalsSql();
    expect(sql).to.include(DROP_OLD_COMMENT_PHRASE);
    expect(sql).to.include('drop table if exists public.activity_journal_entries');
    expect(sql).not.to.include('drop table if exists public.memberships');
    expect(sql).not.to.match(/drop\s+table[^;]*v_child_ledger_columns/i);
    const dropResult = await store.dropLegacyJournalTables({ sql });
    expect(dropResult.dropped).to.deep.equal(LEGACY_JOURNAL_TABLE_NAMES);
    for (const name of LEGACY_JOURNAL_TABLE_NAMES) {
      expect(store.hasLegacyTable(name)).to.equal(false);
    }
  });

  it('P6 F-GATE-06a runLedgerDropOld refuses while legacy store write paths Present', async () => {
    expect(collectLegacyJournalStoreWriteHits().length).to.be.greaterThan(0);
    const store = new MemoryLedgerDropOldStore();
    try {
      await runLedgerDropOld({ store });
      expect.fail('expected refuse');
    } catch (err) {
      expect(err.code).to.equal('ELPOST_DROP_OLD_STORE_WRITE_REF');
      expect(store.hasLegacyTable('activity_journal_entries')).to.equal(true);
    }
  });

  it('t04 AC-LPOST-06d apply path does not drop legacy tables', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: LEDGER_FAMILY_SSOT.children.tristan.address,
      to: LEDGER_FAMILY_SSOT.parent.address,
      amount: '100000000',
      txHash: '0xlpost06apply',
      timestamp: '2026-10-01T12:00:00.000Z',
      mode: 'mock',
    };
    const plan = buildLedgerMigratePlan([
      { source: 'file', fileBasename: 'tristan.ndjson', json: sweep },
    ]);
    expect(plan.ok).to.equal(true);
    const migrateStore = new MemoryLedgerMigrateStore();
    const dropStore = new MemoryLedgerDropOldStore();
    await applyLedgerMigratePlan(plan, migrateStore);
    expect(dropStore.hasLegacyTable('activity_journal_entries')).to.equal(true);
    expect(migrateStore.postings.length).to.be.greaterThan(0);
    const applySrc = await fs.readFile(
      path.join(
        __dirname,
        '..',
        '..',
        'packages',
        'core',
        'src',
        'journals',
        'ledgerMigrateApply.js',
      ),
      'utf8',
    );
    expect(applySrc).to.include('no DROP legacy');
    expect(applySrc).not.to.include('dropLegacyJournalTables');
  });

  it('t05 CLI wiring declares --drop-old (Soft source scan)', async () => {
    const scriptPath = path.join(
      __dirname,
      '..',
      '..',
      'scripts',
      'migrate-ledger-from-json.js',
    );
    const src = await fs.readFile(scriptPath, 'utf8');
    expect(src).to.include('runLedgerDropOld');
    expect(src).to.include('--drop-old');
    expect(src).to.include('stop before DROP');
    expect(src).not.to.include('--drop-old is out of scope');
  });

  it('Soft≠Live honesty — append seam clear; store write gate blocks drop-old', () => {
    expect(collectActionWriteSeamLegacyHits()).to.deep.equal([]);
    expect(collectLegacyJournalStoreWriteHits().map((h) => h.method)).to.include(
      'upsertNormalized',
    );
  });
});