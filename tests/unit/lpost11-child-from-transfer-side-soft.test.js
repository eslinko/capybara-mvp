'use strict';

/**
 * LPOST-11 — child name from transfer side Soft≠Live · no live PG.
 */

const { expect } = require('chai');
const {
  buildLedgerMigratePlan,
  mergeLedgerEventsByKey,
  LEDGER_FAMILY_SSOT,
  isTrialLedgerAddress,
} = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const TS = '2026-10-02T12:00:00.000Z';
const PARENT = LEDGER_FAMILY_SSOT.parent.address;
const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;
const TRIAL = '0x2222222222222222222222222222222222222222';

describe('LPOST-11 child from transfer side Soft≠Live', () => {
  it('AC-LPOST-11b payload payment merges by child+txHash without wallet', () => {
    const tx = '0xlpost11payloadpay';
    const filePayment = {
      type: 'payment',
      wallet: 'tristan',
      paid_total: '100000000',
      txHash: tx,
      timestamp: TS,
      mode: 'mock',
      days: [{ date: '2026-10-02', expected: '100000000', actual: '0' }],
      period: { from: '2026-10-02', to: '2026-10-02' },
    };
    const payloadPayment = {
      type: 'payment',
      from: PARENT,
      to: TRISTAN,
      txHash: tx,
      paid_total: '100000000',
      timestamp: TS,
      mode: 'mock',
      days: [{ date: '2026-10-02', expected: '100000000', actual: '0' }],
      period: { from: '2026-10-02', to: '2026-10-02' },
    };
    const merged = mergeLedgerEventsByKey([
      { source: 'file', fileBasename: 'tristan.ndjson', json: filePayment },
      { source: 'payload', json: payloadPayment },
    ]);
    expect(merged).to.have.length(1);
    expect(merged[0].source).to.equal('payload');
    const plan = buildLedgerMigratePlan([
      { source: 'file', fileBasename: 'tristan.ndjson', json: filePayment },
      { source: 'payload', json: payloadPayment },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.error).to.equal(undefined);
  });

  it('AC-LPOST-11c payout parent to child via addresses only', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'payload',
        json: {
          type: 'payout',
          from: PARENT,
          to: TRISTAN,
          amount: '1.5',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].purpose).to.equal('activity_payout');
    expect(plan.postings[0].from_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.parent.membershipId,
    );
    expect(plan.postings[0].to_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.children.tristan.membershipId,
    );
  });

  it('AC-LPOST-11c charge child to parent via addresses only', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'payload',
        json: {
          type: 'charge',
          from: TRISTAN,
          to: PARENT,
          amount: '100000000',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].purpose).to.equal('pool_charge');
    expect(plan.postings[0].from_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.children.tristan.membershipId,
    );
    expect(plan.postings[0].to_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.parent.membershipId,
    );
  });

  it('AC-LPOST-11a non-trial sweep resolves child from from address', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'payload',
        json: {
          type: 'sweep',
          from: TRISTAN,
          to: PARENT,
          amount: '50000000',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].purpose).to.equal('sweep');
    expect(plan.postings[0].from_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.children.tristan.membershipId,
    );
    expect(plan.postings[0].to_membership_id).to.equal(
      LEDGER_FAMILY_SSOT.parent.membershipId,
    );
  });

  it('AC-LPOST-11d trial sweep skipped without stopping plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'payload',
        json: {
          type: 'sweep',
          from: TRIAL,
          to: TRIAL,
          amount: '100000000',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(isTrialLedgerAddress(TRIAL)).to.equal(true);
    expect(plan.skipped.some((s) => s.reason === 'trial-address')).to.equal(true);
    expect(plan.postings).to.have.length(0);
  });

  it('AC-LPOST-11e payment key and posting use tx_hash when txHash empty', () => {
    const tx = '0xsnakeonly';
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '50000000',
          tx_hash: tx,
          timestamp: TS,
          mode: 'mock',
          days: [{ date: '2026-10-03', expected: '50000000', actual: '0' }],
          period: { from: '2026-10-03', to: '2026-10-03' },
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings[0].tx_hash).to.equal(tx);
  });

  it('AC-LPOST-11a unknown transfer address stops plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'payload',
        json: {
          type: 'payout',
          from: PARENT,
          to: '0xdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef',
          amount: '1',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/unknown to address/);
  });
});