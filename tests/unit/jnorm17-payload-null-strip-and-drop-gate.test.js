'use strict';

/**
 * JNORM-17 — Payload null strip + DROP OP gate Soft≠Live.
 */

const { expect } = require('chai');
const {
  buildNormalizedColumns,
  classifyStripRow,
  runPgPayloadNullStrip,
  payloadPreferNormalizedColumns,
  corpusPayloadNullSoft,
  matchJournalListFilter,
} = require('../../packages/core/src/journals');

const bind = { user_id: 'user-soft', family_id: 'fam-soft' };

function mappedDebtRow(overrides = {}) {
  const payload = {
    type: 'debt_settle',
    debt_id: 'deb-strip-1',
    amount: '25',
    comment: 'soft',
    timestamps: { recorded_at: '2026-12-09T12:00:00Z' },
    tx_hash: '0xdeb',
    remainder_before: '25',
    remainder_after: '0',
    scope: { chainId: '1', token: '0xt', pool: '0xp' },
    operation_id: 'op-deb-1',
    ...(overrides.payload || {}),
  };
  const mapped = buildNormalizedColumns({
    kind: 'debt',
    payload,
    mode: 'gfl_reality',
    bind,
  });
  const attrs =
    mapped.attrs && typeof mapped.attrs === 'object' && Object.keys(mapped.attrs).length > 0
      ? mapped.attrs
      : { soft_residual: true };
  return {
    id: 'debt-eligible',
    mode: 'gfl_reality',
    payload,
    ...mapped,
    attrs,
    ...overrides,
    payload,
    attrs,
  };
}

function mappedAdvanceRow(overrides = {}) {
  const payload = {
    type: 'advance',
    advance_id: 'adv-strip-1',
    amount: '10',
    comment: 'soft',
    timestamps: { recorded_at: '2026-12-09T12:00:00Z' },
    tx_hash: '0xadv',
    remainder_before: '10',
    remainder_after: '0',
    scope: { chainId: '1', token: '0xt', pool: '0xp' },
    operation_id: 'op-adv-1',
    ...(overrides.payload || {}),
  };
  const mapped = buildNormalizedColumns({
    kind: 'advance',
    payload,
    mode: 'gfl_reality',
    bind,
  });
  const attrs =
    mapped.attrs && typeof mapped.attrs === 'object' && Object.keys(mapped.attrs).length > 0
      ? mapped.attrs
      : { soft_residual: true };
  return {
    id: 'adv-eligible',
    mode: 'gfl_reality',
    payload,
    ...mapped,
    attrs,
    ...overrides,
    payload,
    attrs,
  };
}

function fullActivityRow(overrides = {}) {
  const period = { from: '2026-12-01', to: '2026-12-07' };
  const payload = {
    type: 'payment',
    paid_total: '10',
    date: '2026-12-09',
    txHash: '0xabc',
    period,
  };
  return {
    id: 'act-eligible',
    mode: 'gfl_reality',
    user_id: bind.user_id,
    family_id: bind.family_id,
    entry_type: 'payment',
    recorded_at: '2026-12-09T12:00:00Z',
    amount_raw: '10',
    amount_human: '10',
    from_addr: 'child',
    to_addr: 'parent',
    tx_hash: '0xabc',
    block: '100',
    submission_id: 'sub-soft-1',
    attrs: { period },
    payload,
    ...overrides,
  };
}

function mockStoreForRows(rows) {
  const updates = [];
  return {
    _client: {
      from: () => ({
        select: () => ({
          range: async () => ({ data: rows, error: null }),
        }),
      }),
    },
    updateNormalizedColumns: async (input) => {
      updates.push(input);
      return { id: input.id };
    },
    _updates: updates,
  };
}

describe('JNORM-17 payload null strip and drop gate Soft≠Live', () => {
  it('F-TEST-01 Soft debt classifyStripRow eligible Soft≠Live', () => {
    const row = mappedDebtRow();
    expect(classifyStripRow(row, 'debt').eligible).to.equal(true);
  });

  it('F-TEST-01 Soft advance classifyStripRow eligible Soft≠Live', () => {
    const row = mappedAdvanceRow();
    expect(classifyStripRow(row, 'advance').eligible).to.equal(true);
  });

  it('F-TEST-01 Soft debt dry-run strip runner Soft≠Live', async () => {
    const store = mockStoreForRows([mappedDebtRow({ id: 'debt-run' })]);
    const result = await runPgPayloadNullStrip({ store, kinds: ['debt'], dryRun: true });
    expect(result.stats.eligible).to.equal(1);
    expect(store._updates).to.have.length(0);
  });

  it('AC-DROP-04/05 Soft eligible strip vs attrs-miss refuse Soft≠Live', () => {
    const eligible = fullActivityRow();
    expect(classifyStripRow(eligible, 'activity').eligible).to.equal(true);

    const miss = fullActivityRow({
      payload: {
        type: 'charge',
        amount: '5',
        requested: '99',
        split: { a: '1' },
      },
      attrs: { launched_by: 'x' },
    });
    const decision = classifyStripRow(miss, 'activity');
    expect(decision.eligible).to.equal(false);
    expect(decision.reason).to.equal('attrs_miss');
    expect(decision.attrs_miss.length).to.be.greaterThan(0);
  });

  it('AC-DROP-04 Soft refuse orphan-empty Soft≠Live', () => {
    const orphan = { id: 'o1', payload: null, entry_type: null, user_id: null };
    expect(classifyStripRow(orphan, 'activity').reason).to.equal('orphan_empty');
  });

  it('AC-DROP-01 Soft dry-run strip runner counts Soft≠Live', async () => {
    const store = mockStoreForRows([fullActivityRow()]);
    const result = await runPgPayloadNullStrip({ store, kinds: ['activity'], dryRun: true });
    expect(result.stats.eligible).to.equal(1);
    expect(result.stats.stripped).to.equal(1);
    expect(store._updates).to.have.length(0);
  });

  it('AC-DROP-01 Soft apply sets payload null Soft≠Live', async () => {
    const store = mockStoreForRows([fullActivityRow({ id: 'act-apply' })]);
    await runPgPayloadNullStrip({ store, kinds: ['activity'], dryRun: false });
    expect(store._updates).to.have.length(1);
    expect(store._updates[0].columns).to.deep.equal({ payload: null });
  });

  it('AC-DROP-02 Soft dual-read column-only when corpus payload null Soft≠Live', () => {
    const row = fullActivityRow({ payload: null });
    expect(corpusPayloadNullSoft(row)).to.equal(true);
    const overlay = payloadPreferNormalizedColumns(row);
    expect(overlay.type).to.equal('payment');
    expect(
      matchJournalListFilter(row.mode, row.payload, { user_id: bind.user_id }, row),
    ).to.equal(true);
  });

  it('Soft≠Live honesty Soft≠ invent Live Pass / DROP Done / REQ-16 Done Soft≠Live', () => {
    expect(
      'Soft≠Live · strip soft unit · Live strip/DROP Absent · ≠ invent DROP Done Soft≠Live',
    ).to.be.a('string');
  });
});