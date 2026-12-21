'use strict';

/**
 * LPOST-15 — repay-settled amount and kind roundtrip Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  buildLedgerMigratePlan,
  LEDGER_FAMILY_SSOT,
  MemoryLedgerMigrateStore,
  writeDebtJournalPayload,
} = require('../../packages/core/src/journals');
const { PostgresJournalStore } = require('../../packages/core/src/journals/PostgresJournalStore');
const { debtEventRowToJournalPayload } = require('../../packages/core/src/journals/section4JournalRead');
const { projectDebtRemainder } = require('../../packages/core/src/debt/debtProjection');

const TS = '2026-10-01T12:00:00.000Z';
const TRISTAN_MEMBERSHIP = LEDGER_FAMILY_SSOT.children.tristan.membershipId;
const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;
const PARENT = LEDGER_FAMILY_SSOT.parent.address;

function createMockSection4Client(tables) {
  return {
    from(table) {
      const rows = tables[table] || [];
      return {
        select() {
          return this;
        },
        range() {
          return Promise.resolve({ data: rows, error: null });
        },
        eq() {
          return this;
        },
        maybeSingle() {
          return Promise.resolve({ data: null, error: null });
        },
        insert() {
          return { select: () => ({ single: () => Promise.resolve({ data: {}, error: null }) }) };
        },
        upsert() {
          return Promise.resolve({ data: null, error: null });
        },
        update() {
          return {
            eq: () => ({
              select: () => ({ maybeSingle: () => Promise.resolve({ data: {}, error: null }) }),
            }),
          };
        },
        delete() {
          return { eq: () => Promise.resolve({ error: null }) };
        },
      };
    },
  };
}

describe('LPOST-15 repay-settled roundtrip Soft≠Live', () => {
  it('AC-L15-02 debtEventRowToJournalPayload maps kind repay to repay-settled', () => {
    const payload = debtEventRowToJournalPayload(
      {
        kind: 'repay',
        amount_raw: 30000000,
        mode: 'mock',
        debt_id: 'debt-1',
        id: 'evt-repay',
        created_at: TS,
      },
      { child_membership_id: TRISTAN_MEMBERSHIP, mode: 'mock' },
    );
    expect(payload.type).to.equal('repay-settled');
    expect(payload.amounts.amount).to.equal('30000000');
  });

  it('AC-L15-01 plan top-level amount writes repay amount_raw and debt_repay posting', () => {
    const plan = buildLedgerMigratePlan([
      {
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'repay-settled',
          wallet: 'tristan',
          debt_id: 'debt-1',
          amount: '40000000',
          event_id: 'evt-rs-top',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    const repayEv = plan.debtEvents.find((e) => e.kind === 'repay');
    expect(repayEv).to.exist;
    expect(repayEv.amount_raw).to.equal('40000000');
    expect(repayEv.posting_key).to.match(/^posting:debt:/);
    const posting = plan.postings.find((p) => p.purpose === 'debt_repay');
    expect(posting.amount_raw).to.equal('40000000');
  });

  it('AC-L15-04 migrate fixture nested amounts.amount unchanged', () => {
    const plan = buildLedgerMigratePlan([
      {
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'repay-settled',
          wallet: 'tristan',
          debt_id: 'debt-1',
          amounts: { amount: '50000000', amount_unit: 'token_raw' },
          event_id: 'evt-rs-nested',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    const repayEv = plan.debtEvents.find((e) => e.kind === 'repay');
    expect(repayEv.amount_raw).to.equal('50000000');
    expect(plan.postings.find((p) => p.purpose === 'debt_repay').amount_raw).to.equal('50000000');
  });

  it('AC-L15-03 F-COV-01 listDebtPayloads create+repay → projectDebtRemainder', async () => {
    const client = createMockSection4Client({
      debt_event: [
        {
          id: 'e-create',
          debt_id: 'debt-1',
          kind: 'create',
          amount_raw: 100000000,
          mode: 'mock',
          created_at: TS,
          _source_event_id: 'evt-create',
        },
        {
          id: 'e-repay',
          debt_id: 'debt-1',
          kind: 'repay',
          amount_raw: 30000000,
          mode: 'mock',
          posting_id: 'post-repay-1',
          created_at: TS,
          _source_event_id: 'evt-repay',
        },
      ],
      debt: [
        {
          id: 'debt-1',
          child_membership_id: TRISTAN_MEMBERSHIP,
          mode: 'mock',
          principal_raw: 100000000,
          status: 'open',
        },
      ],
    });
    const store = new PostgresJournalStore({ client });
    const events = await store.listDebtPayloads({ mode: 'mock', child: 'tristan' });
    expect(events).to.have.length(2);
    expect(events.some((e) => e.type === 'create')).to.equal(true);
    const repay = events.find((e) => e.type === 'repay-settled');
    expect(repay).to.exist;
    expect(repay.amounts.amount).to.equal('30000000');
    expect(projectDebtRemainder(events, 'debt-1')).to.equal(70000000n);
  });

  it('AC-L15-03 mapper-only roundtrip remainder decreases; no EDEBT_CORRUPT', () => {
    const mappedRepay = debtEventRowToJournalPayload(
      {
        kind: 'repay',
        amount_raw: 30000000,
        mode: 'mock',
        debt_id: 'debt-1',
        id: 'evt-repay',
        created_at: TS,
      },
      { child_membership_id: TRISTAN_MEMBERSHIP, mode: 'mock' },
    );
    const events = [
      {
        type: 'create',
        debt_id: 'debt-1',
        amounts: { amount: '100000000', amount_unit: 'token_raw' },
      },
      mappedRepay,
    ];
    expect(projectDebtRemainder(events, 'debt-1')).to.equal(70000000n);
  });

  it('AC-L15-01 writer top-level amount persists repay event amount_raw', async () => {
    const captured = [];
    const origDebtEv = MemoryLedgerMigrateStore.prototype.insertDebtEvent;
    MemoryLedgerMigrateStore.prototype.insertDebtEvent = async function debtEvSpy(row) {
      captured.push(row);
      return origDebtEv.call(this, row);
    };
    try {
      await writeDebtJournalPayload(null, {
        mode: 'mock',
        id: 'evt-writer-top',
        payload: {
          event_id: 'evt-writer-top',
          debt_id: 'debt-1',
          child: 'tristan',
          type: 'repay-settled',
          amount_raw: '60000000',
          tx_hash: '0xrepay15',
          timestamps: { recorded_at: TS },
          from: TRISTAN,
          to: PARENT,
          scope: { mode: 'mock', chainId: 'c', token: 't', pool: 'p' },
        },
      });
      const repay = captured.find((r) => r.kind === 'repay');
      expect(repay).to.exist;
      expect(String(repay.amount_raw)).to.equal('60000000');
      expect(repay.posting_id).to.be.ok;
    } finally {
      MemoryLedgerMigrateStore.prototype.insertDebtEvent = origDebtEv;
    }
  });

  it('AC-L15-05 lone uncovered LPOST-02 orphan gate Present', () => {
    const planSrc = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/journals/ledgerJsonMigratePlan.js'),
      'utf8',
    );
    expect(planSrc).to.match(/orphan day with positive debt/);
    const plan = buildLedgerMigratePlan([
      {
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
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/orphan day with positive debt/);
  });
});