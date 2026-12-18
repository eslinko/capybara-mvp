'use strict';

/**
 * SOA-18 — journal SoT demote NDJSON (H3) Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const {
  appendTypedLedgerEntry,
  RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE,
} = require('../../packages/core/src/daily-payments/ndjsonLogWriter');
const {
  RUNTIME_NDJSON_NOT_SOT,
} = require('../../packages/core/src/daily-payments/ndjsonLogReader');
const {
  SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT,
  assertJournalStoreForDurableMoneyWrite,
} = require('../../packages/core/src/soa/soaJournalDurableWrite');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');
const { SweepOrchestrator } = require('../../packages/core/src/soa/sweepOrchestratorService');
const {
  PoolChargeOrchestrator,
} = require('../../packages/core/src/soa/poolChargeOrchestratorService');

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');
const WRITER_SRC = path.join(
  __dirname,
  '../../packages/core/src/daily-payments/ndjsonLogWriter.js',
);

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

function stubRouter(journalStore = null) {
  return {
    logger: { section() {}, info() {}, warn() {} },
    journalStore,
  };
}

const sweepJournalParams = {
  walletKey: 'tristan',
  childAddress: '0xchild',
  parentAddress: '0xparent',
  amountRaw: 1000n,
  txHash: '0xsoa18sweep',
  block: 1,
  capyMode: 'mock',
  isMockMode: true,
};

describe('SOA-18 journal SoT demote NDJSON Soft≠Live', () => {
  it('H3 contract markers exported (AC-H03 baseline)', () => {
    expect(SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT).to.equal(true);
    expect(RUNTIME_NDJSON_NOT_SOT).to.equal(true);
    expect(RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE).to.equal(true);
  });

  it('sweep and charge orch assert journalStore before appendTypedLedgerEntry (t02/t03)', () => {
    const sweep = readSoa('sweepOrchestratorService.js');
    const charge = readSoa('poolChargeOrchestratorService.js');
    expect(sweep).to.include('assertJournalStoreForDurableMoneyWrite');
    expect(charge).to.include('assertJournalStoreForDurableMoneyWrite');
    expect(sweep).to.match(
      /_writeSweepJournal[\s\S]*assertJournalStoreForDurableMoneyWrite[\s\S]*appendTypedLedgerEntry/,
    );
    expect(charge).to.match(
      /_writeChargeJournal[\s\S]*assertJournalStoreForDurableMoneyWrite[\s\S]*appendTypedLedgerEntry/,
    );
  });

  it('appendTypedLedgerEntries JSDoc aligned to H3 journalStore-only (t07 / F-DOC-01)', () => {
    const src = fs.readFileSync(WRITER_SRC, 'utf8');
    const docStart = src.indexOf('/**\n * Append one or more typed ledger rows via');
    expect(docStart).to.be.greaterThan(-1);
    const docEnd = src.indexOf('async function appendTypedLedgerEntries', docStart);
    const docBlock = src.slice(docStart, docEnd);
    expect(docBlock).to.include('SOA-18 H3');
    expect(docBlock).to.not.include('appendFile');
  });

  it('appendTypedLedgerEntry runtime path has no NDJSON appendFile (demoted non-SoT)', () => {
    const src = fs.readFileSync(WRITER_SRC, 'utf8');
    expect(src).to.include('SOA-18 H3');
    expect(src).to.match(
      /async function appendTypedLedgerEntries[\s\S]*throwJournalStoreRequired/,
    );
    const entriesBody = src.slice(
      src.indexOf('async function appendTypedLedgerEntries'),
      src.indexOf('/** Runtime ledger writes require journalStore'),
    );
    expect(entriesBody).to.not.include('appendFile');
  });

  it('assertJournalStoreForDurableMoneyWrite fail-closed without store', () => {
    expect(() =>
      assertJournalStoreForDurableMoneyWrite(null, { context: 'test' }),
    ).to.throw(/journalStore/i);
    expect(() =>
      assertJournalStoreForDurableMoneyWrite(null, { context: 'test' }),
    ).to.throw(/SOA-18 H3/i);
  });

  it('_writeSweepJournal fail-closed without journalStore (t06 / F-COV-01)', async () => {
    const sweep = new SweepOrchestrator(stubRouter(null), {
      walletName: 'tristan',
      journalStore: null,
    });
    try {
      await sweep._writeSweepJournal(sweepJournalParams);
      expect.fail('expected journalStore required');
    } catch (err) {
      expect(err.message).to.match(/journalStore/i);
    }
  });

  it('_writeSweepJournal appends via journalStore when Present (t06 / F-COV-01)', async () => {
    const store = new MemoryJournalStore();
    const sweep = new SweepOrchestrator(stubRouter(store), {
      walletName: 'tristan',
      journalStore: store,
    });
    const before = store._activity.size;
    await sweep._writeSweepJournal(sweepJournalParams);
    expect(store._activity.size).to.equal(before + 1);
  });

  it('_writeChargeJournal fail-closed without journalStore (t06 / F-COV-01)', async () => {
    const charge = new PoolChargeOrchestrator(stubRouter(null), {
      walletName: 'tristan',
      amountHuman: '1',
    });
    try {
      await charge._writeChargeJournal({
        walletKey: 'tristan',
        entry: { type: 'charge', amount: '1' },
        mode: 'mock',
      });
      expect.fail('expected journalStore required');
    } catch (err) {
      expect(err.message).to.match(/journalStore/i);
    }
  });

  it('_writeChargeJournal appends via journalStore when Present (t06 / F-COV-01)', async () => {
    const store = new MemoryJournalStore();
    const charge = new PoolChargeOrchestrator(stubRouter(store), {
      walletName: 'tristan',
      amountHuman: '1',
    });
    const before = store._activity.size;
    await charge._writeChargeJournal({
      walletKey: 'tristan',
      entry: { type: 'charge', amount: '1', txHash: '0xsoa18charge' },
      mode: 'mock',
    });
    expect(store._activity.size).to.equal(before + 1);
  });

  it('appendTypedLedgerEntry writes durable path via journalStore smoke (F-COV-01)', async () => {
    const store = new MemoryJournalStore();
    const before = store._activity.size;
    const result = await appendTypedLedgerEntry({
      wallet: 'tristan',
      entry: { type: 'sweep', amount: '1000', txHash: '0xsoa18' },
      mode: 'mock',
      journalStore: store,
    });
    expect(result).to.match(/^postgres:ledger:/);
    expect(store._activity.size).to.equal(before + 1);
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });
});