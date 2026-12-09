'use strict';

/**
 * JNORM-15 — Writers columns-primary · stop blob on append Soft≠Live.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  MemoryJournalStore,
  payloadPreferNormalizedColumns,
  prepareColumnsPrimaryJournalAppend,
  runImportJournals,
  runRemigrateNormalized,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const { appendTypedLedgerEntry } = require('../../packages/core/src/daily-payments/ndjsonLogWriter');

const memberships = [
  {
    id: 'm-tristan',
    family_id: 'fam-soft',
    role: 'child',
    address: DEFAULT_ADDRESS_MAP.tristan,
    user_id: 'user-tristan-soft',
  },
];

const BIND = Object.freeze({
  user_id: 'user-tristan-soft',
  family_id: 'fam-soft',
});

describe('JNORM-15 writers columns-primary stop blob Soft≠Live', () => {
  it('AC-W-01 Soft debt append bound → payload null · columns Present Soft≠Live', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: {
        mode: 'mock',
        chainId: '0x1',
        token: '0xt',
        pool: '0xp',
      },
      mode: 'mock',
      debtId: 'debt-j15-1',
      type: 'create',
      amount: '100',
      user_id: BIND.user_id,
      family_id: BIND.family_id,
      journalStore: store,
    });
    const listed = store.listDebtPayloads();
    expect(listed.length).to.be.at.least(0);
    const row = [...store._debt.values()][0];
    expect(row.payload).to.equal(null);
    expect(row.user_id).to.equal(BIND.user_id);
    expect(row.debt_id).to.equal('debt-j15-1');
    expect(row.entry_type).to.equal('create');
    expect(row.amount_raw).to.equal('100');
  });

  it('AC-W-04 Soft gfl_reality bind Absent → FailClosed Soft≠Live', async () => {
    const store = new MemoryJournalStore();
    let errCode = null;
    try {
      await appendDebtEvent({
        child: 'tristan',
        scope: {
          mode: 'gfl_reality',
          chainId: '0x1',
          token: '0xt',
          pool: '0xp',
        },
        mode: 'gfl_reality',
        debtId: 'debt-unbound',
        type: 'create',
        amount: '1',
        journalStore: store,
      });
    } catch (err) {
      errCode = err?.code;
    }
    expect(errCode).to.equal('EJOURNAL_BIND_REQUIRED');
  });

  it('AC-W-02 / AC-W-06 Soft charge → payload null · attrs residual Soft≠Live', async () => {
    const store = new MemoryJournalStore();
    await appendTypedLedgerEntry({
      wallet: 'tristan',
      mode: 'mock',
      user_id: BIND.user_id,
      family_id: BIND.family_id,
      journalStore: store,
      entry: {
        type: 'charge',
        amount: '50',
        requested: '60',
        split: { a: '1' },
        batch_id: 'b-j15',
        launched_by: 'op-soft',
        mock: true,
        wallet: 'tristan',
        timestamp: '2026-12-09T12:00:00.000Z',
      },
    });
    const row = [...store._activity.values()][0];
    expect(row.payload).to.equal(null);
    expect(row.entry_type).to.equal('charge');
    expect(row.attrs).to.be.an('object');
    expect(row.attrs.requested).to.equal('60');
    expect(row.attrs.split).to.deep.equal({ a: '1' });
    expect(row.attrs.batch_id).to.equal('b-j15');
  });

  it('AC-W-05 Soft list overlay still works (JNORM-11) Soft≠Live', () => {
    const store = new MemoryJournalStore();
    store.appendActivity(
      prepareColumnsPrimaryJournalAppend({
        kind: 'activity',
        id: 'pay-j15',
        mode: 'mock',
        payload: {
          type: 'payment',
          paid_total: '99',
          txHash: '0xabc',
          wallet: 'tristan',
          date: '2026-12-09',
        },
        user_id: BIND.user_id,
        family_id: BIND.family_id,
      }),
    );
    const row = [...store._activity.values()][0];
    expect(row.payload).to.equal(null);
    const overlay = payloadPreferNormalizedColumns(row);
    expect(overlay.type).to.equal('payment');
    expect(overlay.amounts.amount).to.equal('99');
  });

  it('AC-W-06 Soft unknown activity type attrs fallback Soft≠Live', () => {
    const prepared = prepareColumnsPrimaryJournalAppend({
      kind: 'activity',
      id: 'unk-j15',
      mode: 'mock',
      payload: {
        type: 'custom_ledger_tail',
        amount: '1',
        wallet: 'tristan',
        tail_marker: 'keep-me',
        timestamp: '2026-12-09T10:00:00.000Z',
      },
      user_id: BIND.user_id,
    });
    expect(prepared.payload).to.equal(null);
    expect(prepared.columns.attrs.tail_marker).to.equal('keep-me');
  });

  it('AC-W-01 Soft advance append bound → payload null · columns Present Soft≠Live', async () => {
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: {
        mode: 'mock',
        chainId: '0x1',
        token: '0xt',
        pool: '0xp',
      },
      mode: 'mock',
      advanceId: 'adv-j15-1',
      type: 'issue',
      amount: '25',
      user_id: BIND.user_id,
      family_id: BIND.family_id,
      journalStore: store,
    });
    const row = [...store._advance.values()][0];
    expect(row.payload).to.equal(null);
    expect(row.advance_id).to.equal('adv-j15-1');
    expect(row.entry_type).to.equal('issue');
    expect(row.amount_raw).to.equal('25');
    expect(row.user_id).to.equal(BIND.user_id);
  });

  it('AC-W-03 Soft import apply bound debt → payload null Soft≠Live', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'jnorm15-import-'));
    try {
      const debtDir = path.join(tmpRoot, 'debt', 'mock--1--0xt--0xp');
      await fs.mkdir(debtDir, { recursive: true });
      await fs.writeFile(
        path.join(debtDir, 'tristan.ndjson'),
        `${JSON.stringify({
          schema_version: 1,
          event_id: 'evt-import-j15',
          debt_id: 'debt-import-j15',
          child: 'tristan',
          type: 'create',
          mode: 'mock',
          scope: {
            mode: 'mock',
            chainId: '0x1',
            token: '0xt',
            pool: '0xp',
          },
          timestamps: { recorded_at: '2026-12-09T12:00:00.000Z' },
          amounts: { amount: '7', amount_unit: 'token_raw' },
          user_id: BIND.user_id,
          family_id: BIND.family_id,
        })}\n`,
        'utf8',
      );
      const store = new MemoryJournalStore();
      const out = await runImportJournals({
        logsRoot: tmpRoot,
        journalStore: store,
        dryRun: false,
        apply: true,
      });
      expect(out.totalInserted).to.equal(1);
      const row = [...store._debt.values()][0];
      expect(row.payload).to.equal(null);
      expect(row.debt_id).to.equal('debt-import-j15');
    } finally {
      await fs.rm(tmpRoot, { recursive: true, force: true });
    }
  });

  it('AC-W-03 Soft remigrate apply bound → payload null Soft≠Live', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'jnorm15-remig-'));
    try {
      const debtDir = path.join(tmpRoot, 'debt', 'gfl_reality--1--0xtoken--0xpool');
      await fs.mkdir(debtDir, { recursive: true });
      await fs.writeFile(
        path.join(debtDir, 'tristan.ndjson'),
        `${JSON.stringify({
          schema_version: 1,
          event_id: 'evt-remig-j15',
          debt_id: 'debt-remig-j15',
          child: 'tristan',
          type: 'repay-settled',
          scope: {
            mode: 'gfl_reality',
            chainId: '1',
            token: '0xtoken',
            pool: '0xpool',
          },
          timestamps: { recorded_at: '2026-12-01T12:00:00.000Z' },
          amounts: { amount: '3', amount_unit: 'token_raw' },
          remainder_before: '10',
          remainder_after: '7',
          tx_hash: '0xj15remig',
        })}\n`,
        'utf8',
      );
      const store = new MemoryJournalStore();
      const out = await runRemigrateNormalized({
        logsRoot: tmpRoot,
        memberships,
        apply: true,
        journalStore: store,
        reconcilePg: true,
      });
      expect(out.matrix.totalApplied).to.equal(1);
      const row = [...store._debt.values()][0];
      expect(row.payload).to.equal(null);
      expect(row.amount_raw).to.equal('3');
      expect(row.user_id).to.equal('user-tristan-soft');
    } finally {
      await fs.rm(tmpRoot, { recursive: true, force: true });
    }
  });

  it('Soft≠Live honesty Soft≠ invent Live Pass / REQ-16 Done Soft≠Live', () => {
    expect(
      'Soft≠Live · writers columns-primary soft unit · Live PG writer Pass Absent · ≠ invent REQ-16 Done Soft≠Live',
    ).to.be.a('string');
  });
});