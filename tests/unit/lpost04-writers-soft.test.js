'use strict';

/**
 * LPOST-04 — writers → §4 tables Soft≠Live.
 */

const path = require('path');
const { expect } = require('chai');
const {
  PostgresJournalStore,
  MemoryLedgerMigrateStore,
  applyLedgerMigratePlan,
  buildLedgerMigratePlan,
  LEDGER_FAMILY_SSOT,
  writeActivityJournalPayload,
  writeDebtJournalPayload,
  writeAdvanceJournalPayload,
  resolveJournalStore,
  FailClosedJournalStore,
} = require('../../packages/core/src/journals');
const { appendTypedLedgerEntry } = require('../../packages/core/src/daily-payments/ndjsonLogWriter');

const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;
const PARENT = LEDGER_FAMILY_SSOT.parent.address;

describe('LPOST-04 writers Soft≠Live', () => {
  it('t01 AC-LPOST-04c append path uses writers seam not legacy journal tables', async () => {
    const journalsDir = path.join(__dirname, '../../packages/core/src/journals');
    const writerSrc = await require('fs/promises').readFile(
      path.join(journalsDir, 'ledgerWriterFromJournalPayload.js'),
      'utf8',
    );
    expect(writerSrc).to.not.include('activity_journal_entries');
    expect(writerSrc).to.not.include('debt_journal_entries');
    expect(writerSrc).to.not.include('advance_journal_entries');

    const pgSrc = await require('fs/promises').readFile(
      path.join(journalsDir, 'PostgresJournalStore.js'),
      'utf8',
    );
    expect(pgSrc).to.include('writeActivityJournalPayload');
    expect(pgSrc).to.include('writeDebtJournalPayload');
    expect(pgSrc).to.include('writeAdvanceJournalPayload');
    expect(pgSrc).to.include('RUNTIME_LEDGER_ENTITY_TABLES');
    const archiveSrc = await require('fs/promises').readFile(
      path.join(journalsDir, 'archiveLegacyJournalTableNames.js'),
      'utf8',
    );
    expect(archiveSrc).to.include('activity_journal_entries');
    expect(pgSrc).to.match(/append path.*ledgerWriterFromJournalPayload|writers use §4 tables via ledgerWriterFromJournalPayload/s);
  });

  it('t02 AC-LPOST-04a sweep writes posting via activity payload seam', async () => {
    const store = new MemoryLedgerMigrateStore();
    const client = null;
    const result = await writeActivityJournalPayload(client, {
      mode: 'mock',
      payload: {
        type: 'sweep',
        wallet: 'tristan',
        from: TRISTAN,
        to: PARENT,
        amount: '100000000',
        timestamp: '2026-10-01T12:00:00.000Z',
      },
    });
    expect(result.table).to.equal('posting');
    const plan = buildLedgerMigratePlan([
      {
        json: {
          type: 'sweep',
          wallet: 'tristan',
          from: TRISTAN,
          to: PARENT,
          amount: '100000000',
          timestamp: '2026-10-01T12:00:00.000Z',
          mode: 'mock',
        },
        fileBasename: 'tristan.ndjson',
      },
    ]);
    expect(plan.ok).to.equal(true);
    await applyLedgerMigratePlan(plan, store);
    expect(store.postings.length).to.be.greaterThan(0);
  });

  it('t03 AC-LPOST-04b day payload creates allowance_line without posting', async () => {
    const mem = new MemoryLedgerMigrateStore();
    const plan = buildLedgerMigratePlan([
      {
        json: {
          type: 'day',
          date: '2026-10-01',
          expected: '100000000',
          actual: '100000000',
          match: true,
          owed: '0',
          wallet: 'tristan',
          mode: 'mock',
          timestamp: '2026-10-01T12:00:00.000Z',
        },
        fileBasename: 'tristan.ndjson',
      },
    ]);
    expect(plan.ok).to.equal(true);
    await applyLedgerMigratePlan(plan, mem);
    expect(mem.postings.length).to.equal(0);
    expect(mem.allowanceLines.length).to.be.greaterThan(0);
  });

  it('t05 AC-LPOST-04b debt create writes debt_event without posting', async () => {
    const debtKinds = [];
    const origDebtEv = MemoryLedgerMigrateStore.prototype.insertDebtEvent;
    MemoryLedgerMigrateStore.prototype.insertDebtEvent = async function debtEvSpy(row) {
      debtKinds.push(row.kind);
      return origDebtEv.call(this, row);
    };
    try {
      const result = await writeDebtJournalPayload(null, {
        mode: 'mock',
        id: 'evt-1',
        payload: {
          event_id: 'evt-1',
          debt_id: 'debt-1',
          child: 'tristan',
          type: 'create',
          amounts: { amount: '500', amount_unit: 'token_raw' },
          timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
          scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
        },
      });
      expect(result.table).to.equal('debt_event');
      expect(debtKinds).to.deep.equal(['create']);
    } finally {
      MemoryLedgerMigrateStore.prototype.insertDebtEvent = origDebtEv;
    }
  });

  it('t09 P6 F-WRITER-01 sanction-add maps to sanction_add DDL kind', async () => {
    const debtKinds = [];
    const origDebtEv = MemoryLedgerMigrateStore.prototype.insertDebtEvent;
    MemoryLedgerMigrateStore.prototype.insertDebtEvent = async function debtEvSpy(row) {
      debtKinds.push(row.kind);
      return origDebtEv.call(this, row);
    };
    try {
      await writeDebtJournalPayload(null, {
        mode: 'mock',
        id: 'evt-san',
        payload: {
          event_id: 'evt-san',
          debt_id: 'debt-1',
          child: 'tristan',
          type: 'sanction-add',
          sanction_type: 'block-new-debts',
          timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
          scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
        },
      });
      expect(debtKinds).to.deep.equal(['sanction_add']);
    } finally {
      MemoryLedgerMigrateStore.prototype.insertDebtEvent = origDebtEv;
    }
  });

  it('t09 P6 repay-settled posts debt_repay via migrate plan seam', async () => {
    const purposes = [];
    const origPosting = MemoryLedgerMigrateStore.prototype.insertPosting;
    MemoryLedgerMigrateStore.prototype.insertPosting = async function postingSpy(row) {
      purposes.push(row.purpose);
      return origPosting.call(this, row);
    };
    try {
      const result = await writeDebtJournalPayload(null, {
        mode: 'mock',
        id: 'evt-repay',
        payload: {
          event_id: 'evt-repay',
          debt_id: 'debt-1',
          child: 'tristan',
          type: 'repay-settled',
          amounts: { amount: '100000000', amount_unit: 'token_raw' },
          tx_hash: '0xrepay',
          timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
          from: TRISTAN,
          to: PARENT,
          scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
        },
      });
      expect(result.table).to.equal('debt_event');
      expect(purposes).to.include('debt_repay');
    } finally {
      MemoryLedgerMigrateStore.prototype.insertPosting = origPosting;
    }
  });

  it('t10 P6 AC-LPOST-04a payment paid_total writes daily_payout posting', async () => {
    const store = new MemoryLedgerMigrateStore();
    const result = await writeActivityJournalPayload(null, {
      mode: 'mock',
      payload: {
        type: 'payment',
        wallet: 'tristan',
        paid_total: '100000000',
        txHash: '0xpay1',
        timestamp: '2026-10-01T12:00:00.000Z',
        mode: 'mock',
        days: [{ date: '2026-10-01', expected: '100000000', actual: '0' }],
        period: { from: '2026-10-01', to: '2026-10-01' },
      },
    });
    expect(result.table).to.equal('allowance');
    const plan = buildLedgerMigratePlan([
      {
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '100000000',
          txHash: '0xpay1',
          timestamp: '2026-10-01T12:00:00.000Z',
          mode: 'mock',
          days: [{ date: '2026-10-01', expected: '100000000', actual: '0' }],
          period: { from: '2026-10-01', to: '2026-10-01' },
        },
        fileBasename: 'tristan.ndjson',
      },
    ]);
    expect(plan.ok).to.equal(true);
    await applyLedgerMigratePlan(plan, store);
    expect(store.postings.some((p) => p.purpose === 'daily_payout')).to.equal(true);
  });

  it('t10 P6 AC-LPOST-04a payout writes activity_payout posting', async () => {
    const purposes = [];
    const origPosting = MemoryLedgerMigrateStore.prototype.insertPosting;
    MemoryLedgerMigrateStore.prototype.insertPosting = async function postingSpy(row) {
      purposes.push(row.purpose);
      return origPosting.call(this, row);
    };
    try {
      const result = await writeActivityJournalPayload(null, {
        mode: 'mock',
        payload: {
          type: 'payout',
          wallet: 'tristan',
          amount: '5',
          submission_id: 'sub-1',
          txHash: '0xabc',
          timestamp: '2026-10-01T12:00:00.000Z',
          mode: 'mock',
        },
      });
      expect(result.table).to.equal('posting');
      expect(purposes).to.include('activity_payout');
    } finally {
      MemoryLedgerMigrateStore.prototype.insertPosting = origPosting;
    }
  });

  it('t12 P6 reaudit settle-settled posts advance_settle via advance writer', async () => {
    const ledgerMigrateApply = require('../../packages/core/src/journals/ledgerMigrateApply');
    const shared = new ledgerMigrateApply.MemoryLedgerMigrateStore();
    const RealMem = ledgerMigrateApply.MemoryLedgerMigrateStore;
    ledgerMigrateApply.MemoryLedgerMigrateStore = function sharedMemoryLedgerMigrateStore() {
      return shared;
    };
    const writerPath = require.resolve(
      '../../packages/core/src/journals/ledgerWriterFromJournalPayload',
    );
    delete require.cache[writerPath];
    const { writeAdvanceJournalPayload: writeAdvanceFresh } = require(writerPath);
    const amount = '500000000';
    const scope = { mode: 'mock', chainId: 'c', token: 't', pool: 'p' };
    try {
      await writeAdvanceFresh(null, {
        mode: 'mock',
        id: 'evt-issue',
        payload: {
          event_id: 'evt-issue',
          advance_id: 'adv-settle-1',
          child: 'tristan',
          type: 'issue',
          amounts: { amount, amount_unit: 'token_raw' },
          tx_hash: '0xissue',
          timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
          scope,
        },
      });
      const result = await writeAdvanceFresh(null, {
        mode: 'mock',
        id: 'evt-settle',
        payload: {
          event_id: 'evt-settle',
          advance_id: 'adv-settle-1',
          child: 'tristan',
          type: 'settle-settled',
          amounts: { amount, amount_unit: 'token_raw' },
          tx_hash: '0xsettle',
          timestamps: { recorded_at: '2026-10-02T12:00:00.000Z' },
          scope,
        },
      });
      expect(result.table).to.equal('advance');
      expect(shared.postings.some((p) => p.purpose === 'advance_settle')).to.equal(true);
    } finally {
      ledgerMigrateApply.MemoryLedgerMigrateStore = RealMem;
      delete require.cache[writerPath];
    }
  });

  it('t12 P6 reaudit issue+settle batch yields advance_settle posting', async () => {
    const mem = new MemoryLedgerMigrateStore();
    const amount = '300000000';
    const ts = '2026-10-02T12:00:00.000Z';
    const plan = buildLedgerMigratePlan([
      {
        json: {
          type: 'issue',
          wallet: 'tristan',
          advance_id: 'adv-batch-1',
          amounts: { amount },
          timestamp: ts,
          mode: 'mock',
        },
        fileBasename: 'tristan.ndjson',
      },
      {
        json: {
          type: 'settle',
          wallet: 'tristan',
          advance_id: 'adv-batch-1',
          amounts: { amount },
          txHash: '0xbatchsettle',
          timestamp: ts,
          mode: 'mock',
        },
        fileBasename: 'tristan.ndjson',
      },
    ]);
    expect(plan.ok).to.equal(true);
    await applyLedgerMigratePlan(plan, mem);
    const settle = mem.postings.filter((p) => p.purpose === 'advance_settle');
    expect(settle.length).to.equal(1);
    expect(String(settle[0].amount_raw)).to.equal(amount);
  });

  it('t10 P6 AC-LPOST-04a advance issue posts via advance writer seam', async () => {
    const purposes = [];
    const origPosting = MemoryLedgerMigrateStore.prototype.insertPosting;
    MemoryLedgerMigrateStore.prototype.insertPosting = async function postingSpy(row) {
      purposes.push(row.purpose);
      return origPosting.call(this, row);
    };
    try {
      const result = await writeAdvanceJournalPayload(null, {
        mode: 'mock',
        id: 'evt-adv',
        payload: {
          event_id: 'evt-adv',
          advance_id: 'adv-issue-1',
          child: 'tristan',
          type: 'issue',
          amounts: { amount: '500000000', amount_unit: 'token_raw' },
          tx_hash: '0xadv',
          timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
          scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
        },
      });
      expect(result.table).to.equal('advance');
      expect(purposes).to.include('advance_issue');
    } finally {
      MemoryLedgerMigrateStore.prototype.insertPosting = origPosting;
    }
  });

  it('t06 AC-LPOST-04b advance forgive without posting', async () => {
    const result = await writeAdvanceJournalPayload(null, {
      mode: 'mock',
      id: 'evt-f',
      payload: {
        event_id: 'evt-f',
        advance_id: 'adv-1',
        child: 'tristan',
        type: 'forgive',
        timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
        scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
      },
    });
    expect(result.table).to.equal('advance');
  });

  it('t07 AC-LPOST-04d gfl_reality without client → fail-closed store', () => {
    const { journalStore, journalStoreKind } = resolveJournalStore(null, {
      requireDurableJournal: true,
    });
    expect(journalStoreKind).to.equal('fail-closed-journal');
    expect(journalStore).to.be.instanceOf(FailClosedJournalStore);
  });

  it('t02 ndjsonLogWriter returns postgres:ledger path when journalStore Present', async () => {
    const journalStore = {
      appendActivity: (input) => writeActivityJournalPayload(null, input),
    };
    const path = await appendTypedLedgerEntry({
      wallet: 'tristan',
      mode: 'mock',
      journalStore,
      entry: {
        type: 'charge',
        wallet: 'tristan',
        from: TRISTAN,
        to: PARENT,
        amount: '100000000',
        timestamp: '2026-10-01T12:00:00.000Z',
        mode: 'mock',
      },
      user_id: 'u1',
      family_id: 'f1',
    });
    expect(path).to.include('postgres:ledger');
    expect(path).to.not.include('activity_journal_entries');
  });
});