'use strict';

/**
 * LPOST-14 — daily payout persist plan (action 2 batch) Soft≠Live.
 */

const fs = require('fs/promises');
const path = require('path');
const { expect } = require('chai');
const {
  MemoryLedgerMigrateStore,
  buildLedgerMigratePlan,
  PostgresJournalStore,
} = require('../../packages/core/src/journals');
const {
  writeActivityJournalPayload,
} = require('../../packages/core/src/journals/ledgerWriterFromJournalPayload');
const { appendDailyPaymentsLog } = require('../../packages/core/src/daily-payments/ndjsonLogWriter');

const ROOT = path.join(__dirname, '../..');
const PLAN_SRC = path.join(ROOT, 'packages/core/src/journals/ledgerJsonMigratePlan.js');
const NDJSON_WRITER = path.join(ROOT, 'packages/core/src/daily-payments/ndjsonLogWriter.js');
const TS = '2026-10-08T12:00:00.000Z';
const DATE = '2026-10-08';

function createPostgresJournalStoreWithMigrateStore() {
  const migrateStore = new MemoryLedgerMigrateStore();
  if (typeof migrateStore.from !== 'function') {
    migrateStore.from = () => ({});
  }
  return { journalStore: new PostgresJournalStore({ client: migrateStore }), migrateStore };
}

/** Store with LPOST writer per day only (no appendActivityBatch) — pre-batch runtime seam. */
function createPerDayOnlyLpostJournalStore() {
  const migrateStore = new MemoryLedgerMigrateStore();
  return {
    kind: 'lpost14-per-day-only-test',
    migrateStore,
    appendActivity(input) {
      return writeActivityJournalPayload(migrateStore, input);
    },
  };
}

const coveredDailyPaymentParams = () => ({
  wallet: 'tristan',
  mode: 'mock',
  breakdown: [
    {
      date: DATE,
      expected: 500n,
      actual: 100n,
      match: false,
      owed: 400n,
    },
  ],
  payment: {
    paidTotal: 400n,
    txHash: '0xlpost14-covered',
    confirmed: true,
    mock: true,
    date: DATE,
    period: { from: DATE, to: DATE },
    days: [DATE],
    timestamp: TS,
  },
});

describe('LPOST-14 daily payout persist plan Soft≠Live', () => {
  it('t01 AC-L14-01 covered day+payment persist via appendDailyPaymentsLog batch', async () => {
    const { journalStore, migrateStore } = createPostgresJournalStoreWithMigrateStore();
    const ndjsonSrc = await fs.readFile(NDJSON_WRITER, 'utf8');
    expect(ndjsonSrc).to.match(/appendActivityBatch/);

    await appendDailyPaymentsLog({
      ...coveredDailyPaymentParams(),
      journalStore,
    });

    expect(migrateStore.allowanceLines.length).to.be.greaterThan(0);
    expect(migrateStore.allowances.length).to.equal(1);
    expect(migrateStore.postings.length).to.be.greaterThan(0);
  });

  it('t02 AC-L14-02 lone uncovered day owed>0 still LPOST-02 on persist path', async () => {
    const { journalStore } = createPostgresJournalStoreWithMigrateStore();
    try {
      await appendDailyPaymentsLog({
        wallet: 'tristan',
        mode: 'mock',
        journalStore,
        breakdown: [
          {
            date: '2026-10-07',
            expected: 500n,
            actual: 100n,
            match: false,
            owed: 400n,
          },
        ],
        payment: null,
      });
      expect.fail('expected orphan persist fail');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_PERSIST_FAILED');
      expect(String(err.message)).to.match(/orphan day with positive debt/i);
    }

    try {
      await writeActivityJournalPayload(null, {
        mode: 'mock',
        payload: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-07',
          expected: '500',
          actual: '100',
          timestamp: TS,
          mode: 'mock',
        },
      });
      expect.fail('expected lone writer fail');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_PERSIST_FAILED');
    }
  });

  it('t02 AC-L14-03 migrate/files orphan fixtures still fail', () => {
    const orphanPlan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-07',
          expected: '500',
          actual: '100',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(orphanPlan.ok).to.equal(false);
    expect(orphanPlan.error).to.match(/orphan day with positive debt/);
  });

  it('t03 AC-L14-04 PostgresJournalStore batch ≠ MemoryJournalStore LPOST writer', async () => {
    const pgSrc = await fs.readFile(
      path.join(ROOT, 'packages/core/src/journals/PostgresJournalStore.js'),
      'utf8',
    );
    expect(pgSrc).to.match(/appendActivityBatch/);
    expect(pgSrc).to.match(/writeActivityJournalPayloadBatch/);
    const memSrc = await fs.readFile(
      path.join(ROOT, 'packages/core/src/journals/MemoryJournalStore.js'),
      'utf8',
    );
    expect(memSrc).to.not.include('writeActivityJournalPayloadBatch');
  });

  it('t03b F-COV-01 covered payout fails without appendActivityBatch (per-day LPOST)', async () => {
    const journalStore = createPerDayOnlyLpostJournalStore();
    expect(journalStore.appendActivityBatch).to.equal(undefined);
    try {
      await appendDailyPaymentsLog({
        ...coveredDailyPaymentParams(),
        journalStore,
      });
      expect.fail('expected orphan fail on per-day persist');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_PERSIST_FAILED');
      expect(String(err.message)).to.match(/orphan day with positive debt/i);
    }
  });

  it('t04 AC-L14-05 LPOST-02 gate text Present · no silent disable', async () => {
    const planSrc = await fs.readFile(PLAN_SRC, 'utf8');
    expect(planSrc).to.match(/orphan day with positive debt/);
    expect(planSrc).to.not.match(/silent.*disable.*LPOST-02/i);
    const journalsDir = path.join(ROOT, 'packages/core/src/journals');
    const files = await fs.readdir(journalsDir);
    for (const name of files) {
      if (!name.endsWith('.js')) continue;
      const src = await fs.readFile(path.join(journalsDir, name), 'utf8');
      expect(src).to.not.match(/silent.*disable.*LPOST-02/i);
    }
  });
});