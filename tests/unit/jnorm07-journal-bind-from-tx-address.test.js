'use strict';

/**
 * JNORM-07 — journal bind from tx address Soft≠Live.
 */

const { expect } = require('chai');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  MemoryJournalStore,
  DEFAULT_ADDRESS_MAP,
  resolveMembershipBindByAddress,
  resolveJournalBindOrNull,
} = require('../../packages/core/src/journals');

describe('JNORM-07 journal bind from tx address Soft≠Live', () => {
  const memberships = [
    {
      id: 'm-tristan',
      family_id: 'fam-soft',
      role: 'child',
      address: DEFAULT_ADDRESS_MAP.tristan,
      user_id: 'user-tristan-soft',
    },
  ];

  it('t01 resolveMembershipBindByAddress Soft≠Live', () => {
    const bind = resolveMembershipBindByAddress(DEFAULT_ADDRESS_MAP.tristan, {
      memberships,
    });
    expect(bind.mapped).to.equal(true);
    expect(bind.user_id).to.equal('user-tristan-soft');
    expect(bind.family_id).to.equal('fam-soft');

    const miss = resolveMembershipBindByAddress('0xdeadbeef00000000000000000000000000000000', {
      memberships,
    });
    expect(miss.mapped).to.equal(false);
  });

  it('t03 Soft append debt with tx address + fixture Soft≠Live', async () => {
    const journalStore = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      txAddress: DEFAULT_ADDRESS_MAP.tristan,
      memberships,
      scope: {
        mode: 'gfl_reality',
        chainId: '0x89',
        token: '0xtoken',
        pool: '0xpool',
      },
      debtId: 'debt-jnorm07',
      type: 'create',
      amount: '100',
      mode: 'gfl_reality',
      journalStore,
    });
    const rows = journalStore.listDebtPayloads({
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
    });
    expect(rows).to.have.length(1);
    expect(rows[0].child).to.equal('tristan');
  });

  it('t04 FailClosed gfl_reality without bind when tx address unknown Soft≠Live', async () => {
    const journalStore = new MemoryJournalStore();
    let caught = null;
    try {
      await appendDebtEvent({
        child: 'tristan',
        txAddress: '0xdeadbeef00000000000000000000000000000000',
        memberships,
        scope: {
          mode: 'gfl_reality',
          chainId: '0x89',
          token: '0xtoken',
          pool: '0xpool',
        },
        debtId: 'debt-jnorm07-fail',
        type: 'create',
        amount: '100',
        mode: 'gfl_reality',
        journalStore,
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EJOURNAL_BIND_REQUIRED');
  });

  it('t02 bind prefers tx address over alias-only empty memberships Soft≠Live', () => {
    const viaTx = resolveJournalBindOrNull({
      txAddress: DEFAULT_ADDRESS_MAP.tristan,
      memberships,
      walletName: 'unknown-alias',
    });
    expect(viaTx).to.deep.equal({
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
    });
  });
});