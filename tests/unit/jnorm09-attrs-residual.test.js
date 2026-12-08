'use strict';

/**
 * JNORM-09 — attrs residual population Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-16 Done.
 */

const { expect } = require('chai');
const {
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_ATTRS_KEYS_BY_TYPE,
  DEBT_ADVANCE_ATTRS_KEYS,
} = require('../../packages/core/src/journals');

const bind = { user_id: 'user-tristan-soft', family_id: 'fam-soft' };

describe('JNORM-09 attrs residual Soft≠Live', () => {
  it('AC-COL-01 Soft inventory keys Present Soft≠Live · residual → attrs Soft≠Live', () => {
    expect(ACTIVITY_ATTRS_KEYS_BY_TYPE.day).to.include.members([
      'expected',
      'actual',
      'owed',
    ]);
    expect(ACTIVITY_ATTRS_KEYS_BY_TYPE.payment).to.include.members([
      'period',
      'days',
    ]);
    expect(ACTIVITY_ATTRS_KEYS_BY_TYPE.activity_validated).to.include.members([
      'metricDef',
      'value',
      'direction',
    ]);
    expect(DEBT_ADVANCE_ATTRS_KEYS).to.include.members([
      'sanction_id',
      'sanction_type',
      'override',
      'override_reason',
    ]);
  });

  it('AC-ATTR-01/02 Soft day residual → attrs Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'day',
        date: '2026-12-01',
        expected: '100',
        actual: '40',
        match: false,
        owed: '60',
        wallet: 'tristan',
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.attrs).to.deep.include({
      expected: '100',
      actual: '40',
      match: false,
      owed: '60',
      wallet: 'tristan',
    });
    expect(cols.attrs).to.not.have.property('date');
    expect(cols.recorded_at).to.equal('2026-12-01T00:00:00.000Z');
  });

  it('AC-ATTR-01/02 Soft payment period|days → attrs Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'payment',
        paid_total: '250',
        date: '2026-12-07',
        txHash: '0xpay',
        period: { from: '2026-12-01', to: '2026-12-07' },
        days: ['2026-12-01', '2026-12-02'],
        confirmed: true,
        mock: false,
        wallet: 'tristan',
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.amount_raw).to.equal('250');
    expect(cols.tx_hash).to.equal('0xpay');
    expect(cols.attrs).to.deep.include({
      period: { from: '2026-12-01', to: '2026-12-07' },
      days: ['2026-12-01', '2026-12-02'],
      confirmed: true,
      mock: false,
      wallet: 'tristan',
    });
  });

  it('AC-ATTR-01/02 Soft activity_validated metrics → attrs Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'activity_validated',
        submission_id: 'sub-1',
        system: 'gadget',
        level: 'L1',
        subject: 'screen',
        activityType: 'limit',
        metricDef: { unit: 'min', kind: 'duration' },
        value: 30,
        direction: 'debit',
        validatedBy: 'parent',
        period: '2026-12',
        ts: '2026-12-08T10:00:00.000Z',
        mode: 'gfl_reality',
        wallet: 'tristan',
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.submission_id).to.equal('sub-1');
    expect(cols.attrs).to.deep.include({
      system: 'gadget',
      level: 'L1',
      subject: 'screen',
      activityType: 'limit',
      metricDef: { unit: 'min', kind: 'duration' },
      value: 30,
      direction: 'debit',
      validatedBy: 'parent',
      period: '2026-12',
      wallet: 'tristan',
    });
  });

  it('AC-ATTR-01/02 Soft debt sanction-style residual → attrs Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'debt',
      payload: {
        type: 'sanction-applied',
        debt_id: 'debt-1',
        event_id: 'evt-sanc-1',
        child: 'tristan',
        sanction_id: 'sanc-1',
        sanction_type: 'gadget_cut',
        override: true,
        override_reason: 'parent exception Soft',
        violated_rules: ['bedtime'],
        amounts: { amount: '5', amount_unit: 'token_raw' },
        amount_unit: 'token_raw',
        timestamps: { recorded_at: '2026-12-08T11:00:00.000Z' },
        scope: { chainId: '1', token: '0xt', pool: '0xp' },
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.amount_raw).to.equal('5');
    expect(cols.debt_id).to.equal('debt-1');
    expect(cols.attrs).to.deep.include({
      sanction_id: 'sanc-1',
      sanction_type: 'gadget_cut',
      override: true,
      override_reason: 'parent exception Soft',
      violated_rules: ['bedtime'],
      event_id: 'evt-sanc-1',
      child: 'tristan',
      amount_unit: 'token_raw',
    });
    expect(cols.attrs).to.not.have.property('debt_id');
  });

  it('Soft buildAttrsResidual null when no residual Soft≠Live', () => {
    expect(
      buildAttrsResidual({
        kind: 'activity',
        payload: { type: 'payment', paid_total: '1', txHash: '0x' },
      }),
    ).to.equal(null);
  });
});
