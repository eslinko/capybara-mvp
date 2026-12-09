'use strict';

/**
 * JNORM-14 — PG payload columns backfill Soft≠Live.
 * Soft unit ≠ invent Live PG backfill Pass / REQ-16 Done Soft≠Live.
 */

const { expect } = require('chai');
const {
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_ATTRS_KEYS_BY_TYPE,
  buildBackfillPatch,
  rowNeedsBackfill,
  rowOrphanEmpty,
  attrsMissKeysForRow,
  runPgPayloadColumnsBackfill,
} = require('../../packages/core/src/journals');

const bind = { user_id: 'user-soft', family_id: 'fam-soft' };

/**
 * @param {object[]} rows
 */
function mockStoreForRows(rows) {
  return {
    _client: {
      from: () => ({
        select: () => ({
          range: async () => ({ data: rows, error: null }),
        }),
      }),
    },
    updateNormalizedColumns: async ({ id }) => ({ id }),
  };
}

describe('JNORM-14 pg payload columns backfill Soft≠Live', () => {
  it('AC-BF-05 Soft charge residual → attrs Soft≠Live', () => {
    expect(ACTIVITY_ATTRS_KEYS_BY_TYPE.charge).to.include.members([
      'requested',
      'split',
      'batch_id',
      'launched_by',
    ]);
    const cols = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'charge',
        amount: '50',
        from: 'child',
        to: 'parent',
        txHash: '0xchg',
        requested: '100',
        split: { pct: 50 },
        batch_id: 'b-1',
        launched_by: 'op',
        mock: false,
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.amount_raw).to.equal('50');
    expect(cols.from_addr).to.equal('child');
    expect(cols.attrs).to.deep.include({
      requested: '100',
      split: { pct: 50 },
      batch_id: 'b-1',
      launched_by: 'op',
      mock: false,
    });
  });

  it('AC-BF-05 Soft sweep attrs Present Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'sweep',
        amount: '10',
        launched_by: 'cron',
        mock: true,
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.attrs).to.deep.include({ launched_by: 'cron', mock: true });
  });

  it('AC-BF-05 Soft unknown activity type fallback Soft≠Live', () => {
    const attrs = buildAttrsResidual({
      kind: 'activity',
      payload: { type: 'custom_evt', amount: '1', extra_flag: true },
    });
    expect(attrs).to.deep.include({ extra_flag: true });
    expect(attrs).to.not.have.property('amount');
  });

  it('AC-BF-02/04 Soft empty → filled · filled untouched Soft≠Live', () => {
    const row = {
      id: 'act-1',
      mode: 'gfl_reality',
      user_id: bind.user_id,
      family_id: bind.family_id,
      amount_raw: '99',
      payload: {
        type: 'payment',
        paid_total: '250',
        date: '2026-12-07',
        txHash: '0xpay',
        period: { from: '2026-12-01', to: '2026-12-07' },
      },
    };
    expect(rowNeedsBackfill(row, 'activity')).to.equal(true);
    const patch = buildBackfillPatch(row, 'activity');
    expect(patch).to.have.property('tx_hash', '0xpay');
    expect(patch).to.not.have.property('amount_raw');
    expect(patch).to.have.property('attrs');
  });

  it('AC-BF-01 Soft eligible vs orphan-empty Soft≠Live', () => {
    const eligible = {
      payload: { type: 'day', date: '2026-12-01' },
      entry_type: null,
    };
    const orphan = {
      payload: null,
      entry_type: null,
      attrs: null,
    };
    expect(rowNeedsBackfill(eligible, 'activity')).to.equal(true);
    expect(rowOrphanEmpty(orphan, 'activity')).to.equal(true);
    expect(attrsMissKeysForRow(eligible, 'activity')).to.be.an('array');
  });

  it('AC-BF-03 Soft dry-run runner stats (activity) Soft≠Live', async () => {
    const rows = [
      {
        id: 'a1',
        mode: 'gfl_reality',
        user_id: bind.user_id,
        payload: { type: 'charge', amount: '1', requested: '2' },
        entry_type: null,
      },
    ];
    const result = await runPgPayloadColumnsBackfill({
      store: mockStoreForRows(rows),
      kinds: ['activity'],
      dryRun: true,
      pageSize: 10,
    });
    expect(result.dryRun).to.equal(true);
    expect(result.stats.eligible).to.be.at.least(1);
    expect(result.honesty.livePgBackfillPassAbsent).to.equal(true);
  });

  it('AC-BF-03 Soft dry-run runner stats (debt) Soft≠Live', async () => {
    const rows = [
      {
        id: 'd1',
        mode: 'gfl_reality',
        user_id: bind.user_id,
        payload: {
          type: 'debt_settle',
          debt_id: 'deb-soft-1',
          amount: '25',
          comment: 'soft',
        },
        debt_id: null,
        entry_type: null,
      },
    ];
    const result = await runPgPayloadColumnsBackfill({
      store: mockStoreForRows(rows),
      kinds: ['debt'],
      dryRun: true,
      pageSize: 10,
    });
    expect(result.dryRun).to.equal(true);
    expect(result.stats.eligible).to.be.at.least(1);
    expect(result.stats.patched).to.be.at.least(1);
  });

  it('AC-BF-03 Soft dry-run runner stats (advance) Soft≠Live', async () => {
    const rows = [
      {
        id: 'v1',
        mode: 'gfl_reality',
        user_id: bind.user_id,
        payload: {
          type: 'advance',
          advance_id: 'adv-soft-1',
          amount: '10',
          remainder_after: '0',
        },
        advance_id: null,
        entry_type: null,
      },
    ];
    const result = await runPgPayloadColumnsBackfill({
      store: mockStoreForRows(rows),
      kinds: ['advance'],
      dryRun: true,
      pageSize: 10,
    });
    expect(result.dryRun).to.equal(true);
    expect(result.stats.eligible).to.be.at.least(1);
    expect(result.stats.patched).to.be.at.least(1);
  });
});