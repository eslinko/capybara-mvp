'use strict';

/**
 * LPOST-02 — ledger JSON migrate plan Soft≠Live.
 */

const { expect } = require('chai');
const {
  buildLedgerMigratePlan,
  mergeLedgerEventsByKey,
  humanAmountToRaw,
  isTrialLedgerAddress,
} = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const TS = '2026-10-01T12:00:00.000Z';

describe('LPOST-02 JSON mapper Soft≠Live', () => {
  it('AC-LPOST-02a payload wins over file on same submission key', () => {
    const sub = 'sub-1';
    const file = {
      source: 'file',
      fileBasename: 'tristan.ndjson',
      json: {
        type: 'activity_validated',
        submission_id: sub,
        wallet: 'tristan',
        system: 'ru',
        activityType: 'control',
        subtype: 'controlnaya',
        level: 'grade-6',
        metricDef: { id: 'percent' },
        value: '90',
        timestamp: TS,
        mode: 'mock',
      },
    };
    const payload = {
      source: 'payload',
      json: {
        ...file.json,
        value: '100',
        mode: 'mock',
      },
    };
    const merged = mergeLedgerEventsByKey([file, payload]);
    expect(merged).to.have.length(1);
    expect(merged[0].source).to.equal('payload');
    expect(merged[0].json.value).to.equal('100');
  });

  it('AC-LPOST-02b duplicate payment txHash stops plan', () => {
    const tx = '0xduphash';
    const base = {
      type: 'payment',
      wallet: 'tristan',
      paid_total: '100000000',
      txHash: tx,
      timestamp: TS,
      mode: 'mock',
      days: [{ date: '2026-10-01', expected: '100000000', actual: '0' }],
      period: { from: '2026-10-01', to: '2026-10-01' },
    };
    const plan = buildLedgerMigratePlan([
      { source: 'file', fileBasename: 'tristan.ndjson', json: base },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: { ...base, paid_total: '200000000' },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/duplicate payment txHash/);
  });

  it('AC-LPOST-02b trial addresses skipped not fatal', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'sweep',
          amount: '100000000',
          from: '0x3333333333333333333333333333333333333333',
          to: '0x2222222222222222222222222222222222222222',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(0);
    expect(plan.skipped).to.have.length(1);
    expect(isTrialLedgerAddress('0x2222222222222222222222222222222222222222')).to.equal(true);
  });

  it('AC-LPOST-02c human payout scales and token_minted excluded', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: { type: 'token_minted', wallet: 'tristan', timestamp: TS },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payout',
          wallet: 'tristan',
          amount: '5',
          submission_id: 'sub-payout-1',
          txHash: '0xabc',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].amount_raw).to.equal(String(5n * 100000000n));
    expect(humanAmountToRaw('5').toString()).to.equal('500000000');
  });

  it('AC-LPOST-02d payment allowance debt sum must match paid_total', () => {
    const bad = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '999',
          timestamp: TS,
          mode: 'mock',
          days: [{ date: '2026-10-02', expected: '500', actual: '0' }],
          period: { from: '2026-10-02', to: '2026-10-02' },
        },
      },
    ]);
    expect(bad.ok).to.equal(false);

    const good = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'payment',
          wallet: 'tristan',
          paid_total: '500',
          timestamp: TS,
          mode: 'mock',
          days: [{ date: '2026-10-02', expected: '500', actual: '0' }],
          period: { from: '2026-10-02', to: '2026-10-02' },
        },
      },
    ]);
    expect(good.ok).to.equal(true);
    expect(good.allowances).to.have.length(1);
  });

  it('AC-LPOST-02c assessment without payout builds activity_payout without hash', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'activity_validated',
          submission_id: 'sub-assess-1',
          wallet: 'tristan',
          system: 'ru',
          activityType: 'control',
          subtype: 'controlnaya',
          level: 'grade-6',
          metricDef: { id: 'percent' },
          value: '100',
          amount: '3',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(1);
    expect(plan.postings[0].purpose).to.equal('activity_payout');
    expect(plan.postings[0].tx_hash).to.equal(null);
    expect(plan.assessments[0].posting_key).to.be.a('string');
  });

  it('AC-LPOST-02b advance settle must equal principal', () => {
    const partial = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'issue',
          advance_id: 'adv-1',
          child: 'tristan',
          amounts: { amount: '1000' },
          timestamp: TS,
          mode: 'mock',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'settle',
          advance_id: 'adv-1',
          child: 'tristan',
          amounts: { amount: '500' },
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(partial.ok).to.equal(false);
  });

  it('AC-LPOST-02b unknown type stops plan', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: { type: 'bogus', wallet: 'tristan', timestamp: TS, mode: 'mock' },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/unknown event type/);
  });

  it('AC-LPOST-02d duplicate day across two payments stops plan', () => {
    const day = { date: '2026-10-05', expected: '100000000', actual: '0' };
    const pay = (tx, paid) => ({
      type: 'payment',
      wallet: 'tristan',
      paid_total: paid,
      txHash: tx,
      timestamp: TS,
      mode: 'mock',
      days: [day],
      period: { from: day.date, to: day.date },
    });
    const plan = buildLedgerMigratePlan([
      { source: 'file', fileBasename: 'tristan.ndjson', json: pay('0xpay1', '100000000') },
      { source: 'file', fileBasename: 'tristan.ndjson', json: pay('0xpay2', '100000000') },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/duplicate day across payments/);
  });

  it('AC-LPOST-02d orphan day zero debt builds allowance without posting', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-06',
          expected: '500000000',
          actual: '500000000',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.postings).to.have.length(0);
    expect(plan.allowances).to.have.length(1);
    expect(plan.allowances[0].posting_key).to.equal(null);
  });

  it('AC-LPOST-02d orphan day with debt stops plan', () => {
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
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(false);
    expect(plan.error).to.match(/orphan day with positive debt/);
  });

  it('AC-LPOST-02c set-due updates debt due_on and gadget sanction days', () => {
    const plan = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'create',
          event_id: 'evt-debt-1',
          debt_id: 'debt-1',
          wallet: 'tristan',
          amounts: { amount: '1000' },
          timestamp: TS,
          mode: 'mock',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'set-due',
          event_id: 'evt-due-1',
          debt_id: 'debt-1',
          wallet: 'tristan',
          due: '2026-11-01',
          timestamp: TS,
          mode: 'mock',
        },
      },
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'sanction-add',
          event_id: 'evt-san-1',
          debt_id: 'debt-1',
          wallet: 'tristan',
          sanction_type: 'gadget',
          dates: ['2026-11-02', '2026-11-03'],
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(plan.ok).to.equal(true);
    expect(plan.debts[0].due_on).to.equal('2026-11-01');
    expect(plan.debtSanctionDays).to.have.length(2);
    expect(plan.debtSanctionDays[0].debt_event_id).to.equal('evt-san-1');
  });

  it('module is standalone (no remigrate runner require)', () => {
    const fs = require('fs');
    const path = require('path');
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/journals/ledgerJsonMigratePlan.js'),
      'utf8',
    );
    expect(src).to.not.match(/require\s*\(\s*['"]\.\/remigrateNormalizedRunner/);
  });
});