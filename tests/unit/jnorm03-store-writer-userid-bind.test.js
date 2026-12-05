'use strict';

/**
 * JNORM-03 — Store/writer user_id bind + list filter Soft≠Live.
 * Soft unit ≠ invent Live MCP Pass / REQ-16 Done · Live MCP → JNORM-05.
 */

const { expect } = require('chai');
const {
  MemoryJournalStore,
  matchJournalListFilter,
  resolveWalletNameMembershipBind,
  resolveJournalBindOrNull,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');

describe('JNORM-03 store writer userid bind Soft≠Live', () => {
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

  it('t07 Soft FailClosed Soft append gfl_reality without user_id Soft≠Live', async () => {
    const store = new MemoryJournalStore();
    let caught = null;
    try {
      store.appendActivity({
        mode: 'gfl_reality',
        payload: { type: 'sweep', mode: 'gfl_reality', to: '0x1' },
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EJOURNAL_BIND_REQUIRED');
  });

  it('t02 Soft Pass Soft append with user_id Soft≠Live', () => {
    const store = new MemoryJournalStore();
    const row = store.appendActivity({
      mode: 'gfl_reality',
      payload: { type: 'payment', mode: 'gfl_reality', txHash: '0xpay' },
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
    });
    expect(row.user_id).to.equal('user-tristan-soft');
    expect(row.family_id).to.equal('fam-soft');
    expect(row.mode).to.equal('gfl_reality');
  });

  it('t03 Soft list filter by user_id Soft via matchJournalListFilter Soft≠Live', () => {
    const store = new MemoryJournalStore();
    store.appendActivity({
      id: 'a-t',
      mode: 'gfl_reality',
      payload: { type: 'day', mode: 'gfl_reality', child: 'tristan' },
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
    });
    store.appendActivity({
      id: 'a-b',
      mode: 'gfl_reality',
      payload: { type: 'day', mode: 'gfl_reality', child: 'bastian' },
      user_id: 'user-bastian-soft',
      family_id: 'fam-soft',
    });

    const listed = store.listActivityPayloads({
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
    });
    expect(listed).to.have.length(1);
    expect(listed[0].child).to.equal('tristan');

    const rowOk = {
      mode: 'gfl_reality',
      payload: { child: 'tristan' },
      user_id: 'user-tristan-soft',
    };
    expect(
      matchJournalListFilter(rowOk.mode, rowOk.payload, {
        user_id: 'user-tristan-soft',
      }, rowOk),
    ).to.equal(true);
    expect(
      matchJournalListFilter(rowOk.mode, rowOk.payload, {
        user_id: 'user-bastian-soft',
      }, rowOk),
    ).to.equal(false);
  });

  it('t01 Soft membershipBindLookup Soft resolveWalletNameMembershipBind Soft≠Live', () => {
    const bind = resolveWalletNameMembershipBind({
      walletName: 'tristan',
      memberships,
    });
    expect(bind.mapped).to.equal(true);
    expect(bind.user_id).to.equal('user-tristan-soft');
    expect(bind.family_id).to.equal('fam-soft');

    const miss = resolveWalletNameMembershipBind({
      walletName: 'unknown-wallet',
      memberships,
    });
    expect(miss.mapped).to.equal(false);
  });

  it('t01 Soft resolveJournalBindOrNull Soft≠Live', () => {
    const direct = resolveJournalBindOrNull({
      bind: { user_id: 'user-direct', family_id: 'fam-d' },
    });
    expect(direct).to.deep.equal({
      user_id: 'user-direct',
      family_id: 'fam-d',
    });

    const viaName = resolveJournalBindOrNull({
      walletName: 'bastian',
      memberships,
    });
    expect(viaName).to.deep.equal({
      user_id: 'user-bastian-soft',
      family_id: 'fam-soft',
    });

    const absent = resolveJournalBindOrNull({
      walletName: 'tristan',
      memberships: [],
    });
    expect(absent).to.equal(null);
  });
});
