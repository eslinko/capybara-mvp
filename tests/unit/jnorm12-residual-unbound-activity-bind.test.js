'use strict';

/**
 * JNORM-12 — residual unbound activity bind Soft≠Live.
 * Soft unit ≠ invent Live SQL Pass / Live bind Pass / REQ-16 Done Soft≠Live.
 */

const { expect } = require('chai');
const {
  MemoryJournalStore,
  DEFAULT_ADDRESS_MAP,
  classifyResidualActivityInventory,
  bindOrAcceptResidualActivity,
  residualPostCountHonesty,
  CLASS_MOCK_OOS,
  CLASS_BINDABLE,
  CLASS_ACCEPT_UNBOUND,
} = require('../../packages/core/src/journals');

describe('JNORM-12 residual unbound activity bind Soft≠Live', () => {
  const memberships = [
    {
      id: 'm-tristan',
      family_id: 'fam-soft',
      role: 'child',
      address: DEFAULT_ADDRESS_MAP.tristan,
      user_id: 'user-tristan-soft',
    },
  ];

  const softResidualRows = () => [
    {
      id: 'act-bindable-1',
      mode: 'gfl_reality',
      user_id: null,
      entry_type: 'payment',
      from_addr: DEFAULT_ADDRESS_MAP.tristan,
      to_addr: '0xpoolsoft00000000000000000000000000000001',
      payload: { type: 'payment', from: DEFAULT_ADDRESS_MAP.tristan },
    },
    {
      id: 'act-accept-1',
      mode: 'gfl_reality',
      user_id: null,
      entry_type: 'sweep',
      from_addr: '0xdeadbeef00000000000000000000000000000001',
      to_addr: '0xdeadbeef00000000000000000000000000000002',
      payload: { type: 'sweep' },
    },
    {
      id: 'act-mock-1',
      mode: 'mock_corpus',
      user_id: null,
      entry_type: 'payout',
      from_addr: null,
      to_addr: null,
      payload: { type: 'payout', mock: true },
    },
  ];

  it('AC-RES-01 Soft classification counts by class/entry_type/addrs Soft≠Live', () => {
    const inventory = classifyResidualActivityInventory(softResidualRows(), {
      memberships,
    });
    expect(inventory.total).to.equal(3);
    expect(inventory.by_class[CLASS_BINDABLE]).to.equal(1);
    expect(inventory.by_class[CLASS_ACCEPT_UNBOUND]).to.equal(1);
    expect(inventory.by_class[CLASS_MOCK_OOS]).to.equal(1);
    expect(inventory.by_entry_type.payment).to.equal(1);
    expect(inventory.by_entry_type.sweep).to.equal(1);
    expect(inventory.by_entry_type.payout).to.equal(1);
    expect(inventory.by_from_addr[DEFAULT_ADDRESS_MAP.tristan.toLowerCase()]).to.equal(
      1,
    );
  });

  it('AC-RES-02 Soft bind bindable subset Soft≠Live', () => {
    const store = new MemoryJournalStore();
    const result = bindOrAcceptResidualActivity(softResidualRows(), {
      memberships,
      journalStore: store,
    });
    expect(result.bound).to.equal(1);
    expect(result.accepted).to.equal(1);
    expect(result.mock_oos).to.equal(1);
    expect(result.live_sql_pass).to.equal('Absent');
    const listed = store.listActivityPayloads({
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
    });
    expect(listed).to.have.length(1);
    expect(listed[0].type).to.equal('payment');
  });

  it('AC-RES-02 Soft Accept residual honesty Soft≠Live', () => {
    const result = bindOrAcceptResidualActivity(
      [
        {
          id: 'act-accept-only',
          mode: 'gfl_reality',
          user_id: null,
          entry_type: 'charge',
          from_addr: '0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
          to_addr: '0xbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
          payload: { type: 'charge' },
        },
      ],
      { memberships },
    );
    expect(result.bound).to.equal(0);
    expect(result.accepted).to.equal(1);
    expect(result.post_null_user_id).to.equal(1);
    expect(result.honesty).to.include('Accept residual');
    expect(result.honesty).to.include('≠ invent Live Pass');
  });

  it('AC-RES-03 Soft post-count honesty Soft≠Live', () => {
    const applied = bindOrAcceptResidualActivity(softResidualRows(), {
      memberships,
      journalStore: new MemoryJournalStore(),
    });
    const honesty = residualPostCountHonesty({
      baseline_null_user_id: softResidualRows().length,
      post_null_user_id: applied.post_null_user_id,
      bound: applied.bound,
      accepted: applied.accepted,
      mock_oos: applied.mock_oos,
      live_snapshot_null_user_id: 743,
    });
    expect(honesty.baseline_null_user_id).to.equal(3);
    expect(honesty.post_null_user_id).to.equal(2);
    expect(honesty.bound).to.equal(1);
    expect(honesty.live_snapshot_null_user_id).to.equal(743);
    expect(honesty.live_sql_pass).to.equal('Absent');
    expect(honesty.honesty).to.include('Live SQL Pass Absent');
  });

  it('Soft≠Live lock Soft≠Live · Live Pass Absent Soft≠Live', () => {
    const honesty = residualPostCountHonesty({
      baseline_null_user_id: 743,
      post_null_user_id: 743,
      live_snapshot_null_user_id: 743,
    });
    expect(honesty.live_sql_pass).to.equal('Absent');
    expect(honesty.honesty).to.include('≠ invent Live Pass');
  });
});
