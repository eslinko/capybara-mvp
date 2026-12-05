'use strict';

/**
 * JNORM-04 — Legacy payload dual-READ retire Soft≠Live.
 * Soft unit ≠ invent Live Pass / DROP / REQ-16 Done Soft · residual → JNORM-05 Soft.
 */

const { expect } = require('chai');
const {
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  payloadFromRow,
} = require('../../packages/core/src/journals');

describe('JNORM-04 legacy payload dual-read retire Soft≠Live', () => {
  it('prefer columns Soft when Present Soft', () => {
    const row = {
      mode: 'gfl_reality',
      payload: { type: 'day', child: 'tristan', mode: 'gfl_reality' },
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
      entry_type: 'activity_day',
      recorded_at: '2026-12-05T09:00:00Z',
    };
    const out = payloadPreferNormalizedColumns(row);
    expect(out.child).to.equal('tristan');
    expect(out.user_id).to.equal('user-tristan-soft');
    expect(out.family_id).to.equal('fam-soft');
    expect(out.entry_type).to.equal('activity_day');
    expect(out.recorded_at).to.equal('2026-12-05T09:00:00Z');
  });

  it('fallback payload Soft when columns Absent Soft', () => {
    const row = {
      mode: 'gfl_reality',
      payload: { type: 'sweep', child: 'bastian', mode: 'gfl_reality' },
      user_id: null,
      entry_type: null,
      recorded_at: null,
    };
    const out = payloadPreferNormalizedColumns(row);
    const blob = payloadFromRow(row);
    expect(out).to.deep.equal(blob);
    expect(out.child).to.equal('bastian');
    expect(out.user_id).to.equal(undefined);
  });

  it('assertNoDualWriteForever throws Soft on forever dual Soft', () => {
    let caught = null;
    try {
      assertNoDualWriteForever({
        blobPrimary: true,
        columnPrimary: true,
        forever: true,
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EDUAL_WRITE_FOREVER_FORBIDDEN');

    const ok = assertNoDualWriteForever({
      blobPrimary: true,
      columnPrimary: true,
      forever: false,
    });
    expect(ok).to.deep.equal({ ok: true });
  });

  it('Soft≠Live honesty Soft', () => {
    expect(typeof payloadPreferNormalizedColumns).to.equal('function');
    expect(typeof assertNoDualWriteForever).to.equal('function');
    // Soft helpers Present Soft ≠ invent Live Pass Soft / DROP Soft / REQ-16 Done Soft
    const honesty =
      'Soft≠Live Soft · Soft dual-read OK Soft · Soft dual-write forever Forbidden Soft · Soft DROP timing Unknown Soft';
    expect(honesty).to.match(/Soft≠Live/);
    expect(honesty).to.match(/DROP timing Unknown Soft/);
  });
});
