'use strict';

/**
 * JNORM-13 — child ledger view Soft SQL fidelity Soft≠Live.
 * Soft unit ≠ invent Live Pass / DROP Done / REQ-16 Done.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  projectChildLedgerColumnsSoft,
  softChildLedgerDebtAdvanceFidelity,
  softChildLedgerAttrsSummary,
  childLedgerViewHonestySoft,
} = require('../../packages/core/src/journals/childLedgerColumnsViewSoft');

const migrationPath = path.join(
  __dirname,
  '../../supabase/migrations/20261208152533_jnorm13_v_child_ledger_columns.sql',
);

const childBind = {
  address: '0xChildSoft',
  user_id: 'user-child-soft',
  role: 'child',
  family_id: 'fam-soft',
};

describe('JNORM-13 child ledger view Soft≠Live', () => {
  it('AC-VIEW-01 migration Present · v_child_ledger_columns · no payload column Soft≠Live', () => {
    const sql = fs.readFileSync(migrationPath, 'utf8');
    expect(sql).to.match(/create\s+or\s+replace\s+view\s+public\.v_child_ledger_columns/i);
    expect(sql).to.not.match(/alter\s+table[\s\S]*drop\s+column/i);
    expect(sql).to.not.include('a.payload');
    expect(sql).to.not.include('d.payload');
    expect(sql).to.not.include('v.payload');
  });

  it('AC-VIEW-02 Soft debt/advance fidelity null counts = 0 Soft≠Live', () => {
    const rows = projectChildLedgerColumnsSoft({
      memberships: [childBind],
      debtRows: [
        {
          id: 'd1',
          mode: 'gfl_reality',
          user_id: childBind.user_id,
          entry_type: 'debt-open',
          recorded_at: '2026-12-01T12:00:00.000Z',
          amount_raw: '42',
          tx_hash: '0xdebt',
        },
      ],
      advanceRows: [
        {
          id: 'a1',
          mode: 'gfl_reality',
          user_id: childBind.user_id,
          entry_type: 'advance-open',
          recorded_at: '2026-12-01T13:00:00.000Z',
          amount_raw: '11',
          tx_hash: '0xadv',
        },
      ],
    });
    const fidelity = softChildLedgerDebtAdvanceFidelity(rows);
    expect(fidelity).to.have.length(2);
    for (const bucket of fidelity) {
      expect(bucket.amount_null).to.equal(0);
      expect(bucket.recorded_null).to.equal(0);
    }
  });

  it('AC-VIEW-03 Soft activity attrs Present Soft≠Live', () => {
    const rows = projectChildLedgerColumnsSoft({
      memberships: [childBind],
      activityRows: [
        {
          id: 'act1',
          mode: 'gfl_reality',
          user_id: childBind.user_id,
          entry_type: 'day',
          recorded_at: '2026-12-01T00:00:00.000Z',
          amount_raw: null,
          attrs: { expected: '1', actual: '1' },
        },
      ],
    });
    const attrs = softChildLedgerAttrsSummary(rows);
    expect(attrs.activity_total).to.equal(1);
    expect(attrs.activity_with_attrs).to.equal(1);
    expect(attrs.accept_empty_activity).to.equal(false);
  });

  it('Soft honesty · Live view apply / DROP Absent Soft≠Live', () => {
    const h = childLedgerViewHonestySoft();
    expect(h.live_sql_pass).to.equal('Absent');
    expect(h.live_view_apply).to.equal('Absent');
    expect(h.drop_payload_done).to.equal('Absent');
    expect(h.soft_ne_live).to.equal(true);
  });
});