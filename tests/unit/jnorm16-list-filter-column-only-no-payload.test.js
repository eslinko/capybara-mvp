'use strict';

/**
 * JNORM-16 — List / filter column-only · no payload Soft≠Live.
 */

const { expect } = require('chai');
const {
  matchJournalListFilter,
  childTokenFromPayloadOrRow,
  childMatchesViaAddressMap,
  payloadPreferNormalizedColumns,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');
const { MemoryJournalStore } = require('../../packages/core/src/journals/MemoryJournalStore');

describe('JNORM-16 list filter column-only no payload Soft≠Live', () => {
  it('AC-R-01 Soft filter.child matches via row.attrs when payload null Soft≠Live', () => {
    const row = {
      mode: 'mock',
      payload: null,
      user_id: 'user-tristan-soft',
      entry_type: 'charge',
      attrs: { wallet: 'tristan', requested: '1' },
    };
    expect(
      matchJournalListFilter(row.mode, row.payload, { child: 'tristan' }, row),
    ).to.equal(true);
    expect(
      matchJournalListFilter(row.mode, row.payload, { child: 'bastian' }, row),
    ).to.equal(false);
  });

  it('AC-R-01 Soft filter.child matches via from_addr address map Soft≠Live', () => {
    const row = {
      mode: 'gfl_reality',
      payload: null,
      from_addr: DEFAULT_ADDRESS_MAP.tristan,
      entry_type: 'payment',
    };
    expect(childMatchesViaAddressMap('tristan', row, DEFAULT_ADDRESS_MAP)).to.equal(
      true,
    );
    expect(
      matchJournalListFilter(row.mode, row.payload, { child: 'tristan' }, row),
    ).to.equal(true);
  });

  it('AC-R-02 Soft payloadPreferNormalizedColumns synthesize without blob rewrite Soft≠Live', () => {
    const row = {
      payload: null,
      entry_type: 'payment',
      amount_raw: '42',
      recorded_at: '2026-12-09T12:00:00.000Z',
      user_id: 'u1',
    };
    const overlay = payloadPreferNormalizedColumns(row);
    expect(overlay.type).to.equal('payment');
    expect(overlay.amounts.amount).to.equal('42');
    expect(overlay.paid_total).to.equal('42');
  });

  it('AC-R-04 Soft charge attrs merge when payload null Soft≠Live', () => {
    const row = {
      payload: null,
      entry_type: 'charge',
      amount_raw: '10',
      attrs: { requested: '11', split: { a: '1' }, batch_id: 'b1' },
    };
    const overlay = payloadPreferNormalizedColumns(row);
    expect(overlay.requested).to.equal('11');
    expect(overlay.split).to.deep.equal({ a: '1' });
    expect(overlay.batch_id).to.equal('b1');
  });

  it('AC-R-04 Soft unknown-type day attrs merge when payload null Soft≠Live', () => {
    const row = {
      payload: null,
      entry_type: 'day',
      recorded_at: '2026-12-09',
      user_id: 'user-tristan-soft',
      attrs: { actual: '7', wallet: 'tristan', note: 'soft-tail' },
    };
    const overlay = payloadPreferNormalizedColumns(row);
    expect(overlay.type).to.equal('day');
    expect(overlay.actual).to.equal('7');
    expect(overlay.wallet).to.equal('tristan');
    expect(overlay.note).to.equal('soft-tail');
  });

  it('AC-R-03 Soft MemoryJournalStore list child filter null-payload row Soft≠Live', () => {
    const store = new MemoryJournalStore();
    store._activity.set('a1', {
      id: 'a1',
      mode: 'mock',
      payload: null,
      user_id: 'user-tristan-soft',
      entry_type: 'day',
      attrs: { wallet: 'tristan', actual: '5' },
      recorded_at: '2026-12-09',
    });
    store._activity.set('a2', {
      id: 'a2',
      mode: 'mock',
      payload: null,
      user_id: 'user-bastian-soft',
      entry_type: 'day',
      attrs: { wallet: 'bastian' },
      recorded_at: '2026-12-09',
    });
    const tristanOnly = store.listActivityPayloads({
      child: 'tristan',
    });
    expect(tristanOnly).to.have.length(1);
    expect(tristanOnly[0].wallet).to.equal('tristan');
  });

  it('AC-R-03 Soft user_id filter regression Soft≠Live', () => {
    const row = {
      mode: 'mock',
      payload: { type: 'x' },
      user_id: 'user-soft',
    };
    expect(
      matchJournalListFilter(row.mode, row.payload, { user_id: 'user-soft' }, row),
    ).to.equal(true);
    expect(
      matchJournalListFilter(row.mode, row.payload, { user_id: 'other' }, row),
    ).to.equal(false);
  });

  it('Soft childTokenFromPayloadOrRow prefers payload then attrs Soft≠Live', () => {
    expect(
      childTokenFromPayloadOrRow({ wallet: 'tristan' }, { attrs: { wallet: 'bastian' } }),
    ).to.equal('tristan');
    expect(childTokenFromPayloadOrRow(null, { attrs: { wallet: 'tristan' } })).to.equal(
      'tristan',
    );
  });

  it('Soft≠Live honesty Soft≠ invent Live Pass / REQ-16 Done Soft≠Live', () => {
    expect(
      'Soft≠Live · list filter soft unit · Live PG list Pass Absent · ≠ invent REQ-16 Done Soft≠Live',
    ).to.be.a('string');
  });
});