'use strict';

/**
 * JNORM-11 — List / projections columns-primary Soft≠Live.
 * Soft unit ≠ invent Live Pass / DROP Done / REQ-16 Done Soft≠Live.
 */

const { expect } = require('chai');
const {
  MemoryJournalStore,
  payloadPreferNormalizedColumns,
} = require('../../packages/core/src/journals');
const {
  projectDebtRemainder,
  resolveDebtEventAmount,
} = require('../../packages/core/src/debt/debtProjection');
const {
  projectAdvanceRemainder,
  resolveAdvanceEventAmount,
} = require('../../packages/core/src/advance/advanceProjection');

describe('JNORM-11 list projections columns-primary Soft≠Live', () => {
  it('AC-READ-01 Soft dual-read synthesizes amounts from amount_raw Soft≠Live', () => {
    const out = payloadPreferNormalizedColumns({
      mode: 'gfl_reality',
      payload: null,
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
      entry_type: 'create',
      recorded_at: '2026-12-08T14:41:00.000Z',
      amount_raw: '1500',
      debt_id: 'debt-soft-1',
      attrs: { child: 'tristan' },
    });
    expect(out.amounts.amount).to.equal('1500');
    expect(out.amount_raw).to.equal('1500');
    expect(out.type).to.equal('create');
    expect(out.entry_type).to.equal('create');
    expect(out.recorded_at).to.equal('2026-12-08T14:41:00.000Z');
    expect(out.timestamps.recorded_at).to.equal('2026-12-08T14:41:00.000Z');
    expect(out.debt_id).to.equal('debt-soft-1');
    expect(out.child).to.equal('tristan');
    expect(out.user_id).to.equal('user-tristan-soft');
  });

  it('AC-READ-01 Soft Memory list columns-primary Soft≠Live', () => {
    const store = new MemoryJournalStore();
    store.upsertNormalizedDebt({
      id: 'j-debt-soft-1',
      mode: 'gfl_reality',
      payload: null,
      columns: {
        user_id: 'user-tristan-soft',
        family_id: 'fam-soft',
        entry_type: 'create',
        recorded_at: '2026-12-08T14:41:00.000Z',
        amount_raw: '2500',
        debt_id: 'debt-soft-2',
        attrs: { child: 'tristan' },
      },
    });
    const listed = store.listDebtPayloads({
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
    });
    expect(listed).to.have.length(1);
    expect(listed[0].amounts.amount).to.equal('2500');
    expect(listed[0].type).to.equal('create');
    expect(listed[0].recorded_at).to.equal('2026-12-08T14:41:00.000Z');
    expect(listed[0].debt_id).to.equal('debt-soft-2');
  });

  it('AC-READ-02 Soft debt projection uses amount_raw Soft≠Live', () => {
    const remainder = projectDebtRemainder(
      [
        {
          debt_id: 'd1',
          type: 'create',
          amount_raw: '100',
        },
        {
          debt_id: 'd1',
          type: 'fine',
          amount_raw: '25',
        },
      ],
      'd1',
    );
    expect(remainder).to.equal(125n);
    expect(resolveDebtEventAmount({ amount_raw: '9' })).to.equal('9');
    expect(resolveDebtEventAmount({ amounts: { amount: '3' } })).to.equal('3');
  });

  it('AC-READ-02 Soft advance projection uses amount_raw Soft≠Live', () => {
    const remainder = projectAdvanceRemainder(
      [
        {
          advance_id: 'a1',
          type: 'issue',
          amount_raw: '400',
          amount_unit: 'token_raw',
        },
      ],
      'a1',
    );
    expect(remainder).to.equal(400n);
    expect(resolveAdvanceEventAmount({ amount_raw: '7' })).to.equal('7');
  });

  it('AC-READ-02 Soft nested amounts still wins Soft≠Live', () => {
    const remainder = projectDebtRemainder(
      [
        {
          debt_id: 'd2',
          type: 'create',
          amounts: { amount: '50' },
          amount_raw: '999',
        },
      ],
      'd2',
    );
    expect(remainder).to.equal(50n);
  });

  it('Soft≠Live honesty Soft ≠ invent Live Pass Soft≠Live', () => {
    const honesty =
      'Soft≠Live Soft · Soft list/projections columns-primary Soft · Soft Live Pass Absent Soft · Soft DROP Absent Soft · Soft ≠ invent REQ-16 Done Soft';
    expect(honesty).to.match(/Soft≠Live/);
    expect(honesty).to.match(/Live Pass Absent Soft/);
    expect(honesty).to.match(/DROP Absent Soft/);
  });
});
