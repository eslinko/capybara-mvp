'use strict';

/**
 * LPOST-13 — files-only migrate plan Soft≠Live · no live PG/CLI.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  runLedgerMigrate,
  MemoryLedgerMigrateStore,
  mergeLedgerEventsByKey,
  LEDGER_FAMILY_SSOT,
} = require('../../packages/core/src/journals');

const TS = '2026-10-01T12:00:00.000Z';
const PARENT = LEDGER_FAMILY_SSOT.parent.address;
const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;

/** Client that fails if legacy journal tables are queried. */
function payloadTablesMustNotBeReadClient() {
  return {
    from(table) {
      throw new Error(`LPOST-13: legacy payload read forbidden: ${table}`);
    },
  };
}

describe('LPOST-13 files-only migrate plan Soft≠Live', () => {
  /** @type {string} */
  let tmpRoot;

  beforeEach(async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'lpost13-'));
  });

  afterEach(async () => {
    await fs.rm(tmpRoot, { recursive: true, force: true });
  });

  it('AC-LPOST-13a/d client Present — plan from files only, payload tables not read', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '100000000',
      txHash: '0xfileonly',
      timestamp: TS,
      mode: 'mock',
    };
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify(sweep)}\n`,
      'utf8',
    );
    const client = payloadTablesMustNotBeReadClient();
    const result = await runLedgerMigrate({
      dryRun: true,
      logsRoot: tmpRoot,
      client,
    });
    expect(result.ok).to.equal(true);
    expect(result.payloadIncluded).to.equal(false);
    expect(result.dryRunText).to.include('проводок: 1');
  });

  it('F-COV-01 mergeLedgerEventsByKey payload replaces file on same key when both present', () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '100000000',
      txHash: '0xsamekeymerge',
      timestamp: TS,
      mode: 'mock',
    };
    const fileEntry = { source: 'file', fileBasename: 'tristan.ndjson', json: sweep };
    const payloadEntry = {
      source: 'payload',
      json: { ...sweep, amount: '50000000' },
    };
    const merged = mergeLedgerEventsByKey([fileEntry, payloadEntry]);
    expect(merged).to.have.length(1);
    expect(merged[0].source).to.equal('payload');
    expect(merged[0].json.amount).to.equal('50000000');
  });

  it('AC-LPOST-13b merged events have no source payload', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '200000000',
      txHash: '0xnobranch',
      timestamp: TS,
      mode: 'mock',
    };
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify(sweep)}\n`,
      'utf8',
    );
    const result = await runLedgerMigrate({
      dryRun: true,
      logsRoot: tmpRoot,
      client: payloadTablesMustNotBeReadClient(),
    });
    expect(result.ok).to.equal(true);
    for (const entry of result.merged) {
      expect(entry.source).to.equal('file');
    }
  });

  it('AC-LPOST-13c apply still writes via store when client Present', async () => {
    const sweep = {
      type: 'sweep',
      wallet: 'tristan',
      from: TRISTAN,
      to: PARENT,
      amount: '100000000',
      txHash: '0xapply13',
      timestamp: TS,
      mode: 'mock',
    };
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify(sweep)}\n`,
      'utf8',
    );
    const store = new MemoryLedgerMigrateStore();
    const result = await runLedgerMigrate({
      apply: true,
      dryRun: false,
      logsRoot: tmpRoot,
      client: payloadTablesMustNotBeReadClient(),
      store,
    });
    expect(result.ok).to.equal(true);
    expect(result.applied).to.equal(true);
    expect(result.applyStats.postingCount).to.equal(1);
    expect(store.postings).to.have.length(1);
  });
});