'use strict';

/**
 * JNORM-08 — remigrate mapper amounts / timestamps / tx Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-16 Done.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  MemoryJournalStore,
  buildNormalizedColumns,
  runRemigrateNormalized,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');
const {
  resolveRecordedAt,
} = require('../../packages/core/src/journals/remigrateNormalizedRunner');

const bind = { user_id: 'user-tristan-soft', family_id: 'fam-soft' };

const memberships = [
  {
    id: 'm-tristan',
    family_id: 'fam-soft',
    role: 'child',
    address: DEFAULT_ADDRESS_MAP.tristan,
    user_id: 'user-tristan-soft',
  },
  {
    id: 'm-bastian',
    family_id: 'fam-soft',
    role: 'child',
    address: DEFAULT_ADDRESS_MAP.bastian,
    user_id: 'user-bastian-soft',
  },
];

/** Writer-shaped debt payload Soft≠Live (debtWriter.js). */
function writerShapedDebtPayload(overrides = {}) {
  return {
    schema_version: 1,
    event_id: 'evt-debt-soft-1',
    debt_id: 'debt-soft-1',
    child: 'tristan',
    type: 'repay-settled',
    scope: {
      mode: 'gfl_reality',
      chainId: '1',
      token: '0xtoken',
      pool: '0xpool',
    },
    timestamps: { recorded_at: '2026-12-01T12:00:00.000Z' },
    amounts: { amount: '42', amount_unit: 'token_raw' },
    amount_unit: 'token_raw',
    remainder_before: '100',
    remainder_after: '58',
    tx_hash: '0xdeadbeefsoft',
    ...overrides,
  };
}

describe('JNORM-08 remigrate mapper shapes Soft≠Live', () => {
  it('AC-MAP-01 Soft amounts.amount → amount_raw Soft≠Live', () => {
    const cols = buildNormalizedColumns({
      kind: 'debt',
      payload: writerShapedDebtPayload(),
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.amount_raw).to.equal('42');
  });

  it('AC-MAP-01 Soft keeps amount / amount_raw fallbacks Soft≠Live', () => {
    const top = buildNormalizedColumns({
      kind: 'debt',
      payload: { type: 'create', amount: '7' },
      mode: 'gfl_reality',
      bind,
    });
    expect(top.amount_raw).to.equal('7');
    const raw = buildNormalizedColumns({
      kind: 'advance',
      payload: { type: 'issue', amount_raw: '9' },
      mode: 'gfl_reality',
      bind,
    });
    expect(raw.amount_raw).to.equal('9');
  });

  it('AC-MAP-02 Soft timestamps.recorded_at → recorded_at Soft≠Live', () => {
    expect(
      resolveRecordedAt({
        timestamps: { recorded_at: '2026-11-15T08:30:00.000Z' },
      }),
    ).to.equal('2026-11-15T08:30:00.000Z');
    const cols = buildNormalizedColumns({
      kind: 'advance',
      payload: writerShapedDebtPayload({
        type: 'issue',
        advance_id: 'adv-1',
        debt_id: undefined,
      }),
      mode: 'gfl_reality',
      bind,
    });
    expect(cols.recorded_at).to.equal('2026-12-01T12:00:00.000Z');
  });

  it('AC-MAP-03 Soft tx_hash or txHash → column Soft≠Live', () => {
    const snake = buildNormalizedColumns({
      kind: 'debt',
      payload: writerShapedDebtPayload(),
      mode: 'gfl_reality',
      bind,
    });
    expect(snake.tx_hash).to.equal('0xdeadbeefsoft');
    const camel = buildNormalizedColumns({
      kind: 'debt',
      payload: writerShapedDebtPayload({
        tx_hash: undefined,
        txHash: '0xcamelcase',
      }),
      mode: 'gfl_reality',
      bind,
    });
    expect(camel.tx_hash).to.equal('0xcamelcase');
    const activity = buildNormalizedColumns({
      kind: 'activity',
      payload: {
        type: 'payment',
        mode: 'gfl_reality',
        tx_hash: '0xact',
        paid_total: '1',
      },
      mode: 'gfl_reality',
      bind,
    });
    expect(activity.tx_hash).to.equal('0xact');
  });

  it('AC-MAP-04 Soft remigrate apply Soft debt/advance mapped-corpus Soft≠Live', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'jnorm08-'));
    try {
      const debtDir = path.join(
        tmpRoot,
        'debt',
        'gfl_reality--1--0xtoken--0xpool',
      );
      const advDir = path.join(
        tmpRoot,
        'advance',
        'gfl_reality--1--0xtoken--0xpool',
      );
      await fs.mkdir(debtDir, { recursive: true });
      await fs.mkdir(advDir, { recursive: true });
      await fs.writeFile(
        path.join(debtDir, 'tristan.ndjson'),
        `${JSON.stringify(writerShapedDebtPayload())}\n`,
        'utf8',
      );
      await fs.writeFile(
        path.join(advDir, 'tristan.ndjson'),
        `${JSON.stringify(
          writerShapedDebtPayload({
            type: 'issue',
            event_id: 'evt-adv-soft-1',
            advance_id: 'adv-soft-1',
            debt_id: undefined,
            amounts: { amount: '11', amount_unit: 'token_raw' },
            tx_hash: '0xadvsoft',
          }),
        )}\n`,
        'utf8',
      );

      const store = new MemoryJournalStore();
      const out = await runRemigrateNormalized({
        logsRoot: tmpRoot,
        memberships,
        apply: true,
        journalStore: store,
        reconcilePg: true,
      });
      expect(out.Soft_ne_Live).to.equal(true);
      expect(out.live_pass).to.equal(false);
      expect(out.matrix.totalUnmapped).to.equal(0);
      expect(out.matrix.totalApplied).to.equal(2);

      const debtRows = [...store._debt.values()];
      const advRows = [...store._advance.values()];
      expect(debtRows).to.have.length(1);
      expect(advRows).to.have.length(1);
      expect(debtRows[0].amount_raw).to.equal('42');
      expect(debtRows[0].recorded_at).to.equal('2026-12-01T12:00:00.000Z');
      expect(debtRows[0].tx_hash).to.equal('0xdeadbeefsoft');
      expect(advRows[0].amount_raw).to.equal('11');
      expect(advRows[0].recorded_at).to.equal('2026-12-01T12:00:00.000Z');
      expect(advRows[0].tx_hash).to.equal('0xadvsoft');

      // Soft mapped-corpus null counts = 0 Soft≠Live (MemoryJournalStore Soft)
      const softNullCounts = {
        debt_amount_raw_null: debtRows.filter((r) => r.amount_raw == null).length,
        debt_recorded_at_null: debtRows.filter((r) => r.recorded_at == null)
          .length,
        debt_tx_hash_null: debtRows.filter((r) => r.tx_hash == null).length,
        advance_amount_raw_null: advRows.filter((r) => r.amount_raw == null)
          .length,
        advance_recorded_at_null: advRows.filter((r) => r.recorded_at == null)
          .length,
        advance_tx_hash_null: advRows.filter((r) => r.tx_hash == null).length,
      };
      expect(softNullCounts).to.deep.equal({
        debt_amount_raw_null: 0,
        debt_recorded_at_null: 0,
        debt_tx_hash_null: 0,
        advance_amount_raw_null: 0,
        advance_recorded_at_null: 0,
        advance_tx_hash_null: 0,
      });
    } finally {
      await fs.rm(tmpRoot, { recursive: true, force: true });
    }
  });
});
