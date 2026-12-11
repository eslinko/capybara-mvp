'use strict';

/**
 * LPOST-09 — day line + payment.days date strings Soft≠Live · no live PG.
 */

const { expect } = require('chai');
const { buildLedgerMigratePlan } = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const TS = '2026-10-02T12:00:00.000Z';

describe('LPOST-09 day line and date list Soft≠Live', () => {
  it('AC-LPOST-09a/b happy path: day without time + payment.days date strings', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-02',
          expected: '500',
          actual: '200',
          match: true,
          owed: '300',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '300',
          timestamps: { recorded_at: TS },
          mode: 'mock',
          date: '2026-10-01',
          days: ['2026-10-02'],
          period: { from: '2026-10-02', to: '2026-10-02' },
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.allowances).to.have.length(1);
    expect(plan.allowances[0].created_at).to.equal(new Date(TS).toISOString());
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].posted_at).to.equal(new Date(TS).toISOString());
    expect(plan.postings[0].posted_at).to.not.equal('2026-10-01T00:00:00.000Z');
    expect(plan.allowanceLines).to.have.length(1);
    expect(plan.allowanceLines[0].expected_raw).to.equal('500');
    expect(plan.allowanceLines[0].actual_raw).to.equal('200');
  });

  it('AC-LPOST-09c orphan day with positive debt stops plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-07',
          expected: '500',
          actual: '100',
          match: false,
          owed: '400',
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/orphan day with positive debt/);
  });

  it('AC-LPOST-09b payment missing paired day row stops plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '100',
          timestamp: TS,
          mode: 'mock',
          days: ['2026-10-99'],
          period: { from: '2026-10-99', to: '2026-10-99' },
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/missing matching day row/);
  });

  it('AC-LPOST-09b day debts must match paid_total', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-02',
          expected: '500',
          actual: '200',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '999',
          timestamp: TS,
          mode: 'mock',
          days: ['2026-10-02'],
          period: { from: '2026-10-02', to: '2026-10-02' },
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/day debts do not match paid_total/);
  });

  it('AC-LPOST-09b mixed expected in one payment stops plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-02',
          expected: '500',
          actual: '200',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-03',
          expected: '600',
          actual: '100',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '800',
          timestamp: TS,
          mode: 'mock',
          days: ['2026-10-02', '2026-10-03'],
          period: { from: '2026-10-02', to: '2026-10-03' },
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/mixed expected in one payment/);
  });
});