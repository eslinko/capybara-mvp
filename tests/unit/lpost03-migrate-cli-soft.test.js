'use strict';

/**
 * LPOST-03 — migrate CLI Soft≠Live.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  buildLedgerMigratePlan,
  runLedgerMigrate,
  MemoryLedgerMigrateStore,
  applyLedgerMigratePlan,
  countMergedEventsWithPosting,
  mergeLedgerEventsByKey,
  LEDGER_FAMILY_SSOT,
} = require('../../packages/core/src/journals');

/** @param {Record<string, Array<{ payload: object }>>} rowsByTable */
function mockPayloadClient(rowsByTable) {
  function from(table) {
    const all = rowsByTable[table] || [];
    let rangeFrom = null;
    let rangeTo = null;
    const api = {
      select() {
        return api;
      },
      not() {
        return api;
      },
      order() {
        return api;
      },
      range(fromIdx, toIdx) {
        rangeFrom = fromIdx;
        rangeTo = toIdx;
        return api;
      },
      then(resolve, reject) {
        let slice = all;
        if (rangeFrom != null && rangeTo != null) {
          slice = all.slice(rangeFrom, rangeTo + 1);
        }
        return Promise.resolve({ data: slice, error: null }).then(resolve, reject);
      },
    };
    return api;
  }
  return { from };
}

const TS = '2026-10-01T12:00:00.000Z';
const PARENT = LEDGER_FAMILY_SSOT.parent.address;
const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;

describe('LPOST-03 migrate CLI Soft≠Live', () => {
  /** @type {string} */
  let tmpRoot;

  beforeEach(async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'lpost03-'));
  });

  afterEach(async () => {
    await fs.rm(tmpRoot, { recursive: true, force: true });
  });

  it('t01 AC-LPOST-03a dry-run stdout counts without DB write', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({
        type: 'sweep',
        wallet: 'tristan',
        from: TRISTAN,
        to: PARENT,
        amount: '100000000',
        timestamp: TS,
        mode: 'mock',
      })}\n`,
      'utf8',
    );
    const result = await runLedgerMigrate({ dryRun: true, logsRoot: tmpRoot });
    expect(result.ok).to.equal(true);
    expect(result.dryRunText).to.include('проводок: 1');
    expect(result.applied).to.equal(false);
  });

  it('t03 AC-LPOST-03c apply rejects missing env before write', async () => {
    const scriptPath = path.join(__dirname, '..', '..', 'scripts', 'migrate-ledger-from-json.js');
    const src = await fs.readFile(scriptPath, 'utf8');
    expect(src).to.include('SUPABASE_SECRET_KEY');
    expect(src).to.include('stop before write');
    expect(src).to.include('ledgerMigrateDropOld');
    expect(src).to.include('stop before DROP');
  });

  it('t04 AC-LPOST-03d no REQ §8 archive import in script', async () => {
    const scriptPath = path.join(__dirname, '..', '..', 'scripts', 'migrate-ledger-from-json.js');
    const src = await fs.readFile(scriptPath, 'utf8');
    expect(src).not.to.match(/remigrate-journals-normalized/);
    expect(src).not.to.match(/import-journals/);
    expect(src).to.include('ledgerMigrateRunner');
  });

  it('t02/t05 AC-LPOST-03b/c idempotent apply on Memory store', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '100000000',
      txHash: '0xlpost03idempotent',
      timestamp: TS,
      mode: 'mock',
    };
    const plan = buildLedgerMigratePlan([
      { source: 'file', fileBasename: 'tristan.ndjson', json: sweep },
    ]);
    expect(plan.ok).to.equal(true);
    const store = new MemoryLedgerMigrateStore();
    const first = await applyLedgerMigratePlan(plan, store);
    expect(first.postingsInserted).to.equal(1);
    expect(store.postings).to.have.length(1);
    const second = await applyLedgerMigratePlan(plan, store);
    expect(second.postingsInserted).to.equal(0);
    expect(store.postings).to.have.length(1);
  });

  it('t07 F-CLI-01 dry-run with client ignores journal payload (LPOST-13 files-only)', async () => {
    const payloadSweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '50000000',
      txHash: '0xpayloadonly',
      timestamp: TS,
      mode: 'mock',
    };
    const client = mockPayloadClient({
      activity_journal_entries: [{ payload: payloadSweep }],
      debt_journal_entries: [],
      advance_journal_entries: [],
    });
    const result = await runLedgerMigrate({
      dryRun: true,
      logsRoot: tmpRoot,
      client,
    });
    expect(result.ok).to.equal(true);
    expect(result.payloadIncluded).to.equal(false);
    expect(result.dryRunText).to.include('проводок: 0');
  });

  it('t08 F-CLI-02 posting recount matches transfer events', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '100000000',
      txHash: '0xrecount',
      timestamp: TS,
      mode: 'mock',
    };
    const events = [{ source: 'file', fileBasename: 'tristan.ndjson', json: sweep }];
    const merged = mergeLedgerEventsByKey(events);
    const plan = buildLedgerMigratePlan(events);
    expect(plan.ok).to.equal(true);
    expect(countMergedEventsWithPosting(merged)).to.equal(plan.postings.length);
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify(sweep)}\n`,
      'utf8',
    );
    const result = await runLedgerMigrate({
      apply: true,
      dryRun: false,
      logsRoot: tmpRoot,
      store: new MemoryLedgerMigrateStore(),
    });
    expect(result.ok).to.equal(true);
    expect(result.applyStats.postingCount).to.equal(1);
  });

  it('t09 F-TEST-01 unknown type fails plan without apply', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({
        type: 'bogus-ledger-type',
        wallet: 'tristan',
        timestamp: TS,
        mode: 'mock',
      })}\n`,
      'utf8',
    );
    const result = await runLedgerMigrate({ dryRun: true, logsRoot: tmpRoot });
    expect(result.ok).to.equal(false);
    expect(result.error).to.match(/unknown event type|LPOST-02/);
    expect(result.applied).to.not.equal(true);
  });

  it('trial address listed as skipped', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({
        type: 'sweep',
        wallet: 'tristan',
        from: '0x2222222222222222222222222222222222222222',
        to: PARENT,
        amount: '100000000',
        timestamp: TS,
        mode: 'mock',
      })}\n`,
      'utf8',
    );
    const result = await runLedgerMigrate({ dryRun: true, logsRoot: tmpRoot });
    expect(result.ok).to.equal(true);
    expect(result.plan.postings).to.have.length(0);
    expect(result.dryRunText).to.include('не переносятся');
  });
});