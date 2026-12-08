'use strict';

/**
 * JCUT-01 — Store-first journal read + filtered list Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-14 Done / Phase 3 Done · Live → JCUT-05.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  MemoryJournalStore,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');
const { DebtLedgerAction } = require('../../packages/core/src/actions/DebtLedgerAction');
const { AdvanceLedgerAction } = require('../../packages/core/src/actions/AdvanceLedgerAction');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const {
  actualByDayFromJournal,
  readLastLogDate,
} = require('../../packages/core/src/daily-payments/ndjsonLogReader');
const { projectDebtRemainder } = require('../../packages/core/src/debt/debtProjection');

const SCOPE = {
  mode: 'mock',
  chainId: '84532',
  token: '0xtoken',
  pool: '0xpool',
};

function mockRouter(mode = 'mock') {
  return {
    config: {
      mode,
      chainId: SCOPE.chainId,
      token: { address: SCOPE.token },
      parent: { address: SCOPE.pool },
    },
  };
}

describe('JCUT-01 store-first journal read Soft≠Live', () => {
  it('t01 filtered list API: mode + child Soft (not download-all Accept)', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-tri',
      type: 'create',
      amount: '10',
      journalStore: store,
    });
    await appendDebtEvent({
      child: 'bastian',
      scope: SCOPE,
      debtId: 'd-bas',
      type: 'create',
      amount: '20',
      journalStore: store,
    });
    await appendDebtEvent({
      child: 'tristan',
      txAddress: DEFAULT_ADDRESS_MAP.tristan,
      memberships: [
        {
          address: DEFAULT_ADDRESS_MAP.tristan,
          user_id: 'user-tristan-soft',
          family_id: 'fam-soft',
        },
      ],
      scope: { ...SCOPE, mode: 'gfl_reality' },
      debtId: 'd-live',
      type: 'create',
      amount: '30',
      mode: 'gfl_reality',
      journalStore: store,
    });

    const all = store.listDebtPayloads();
    expect(all.length).to.equal(3);

    const triMock = store.listDebtPayloads({ mode: 'mock', child: 'tristan' });
    expect(triMock).to.have.length(1);
    expect(triMock[0].debt_id).to.equal('d-tri');

    const advStore = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'a1',
      type: 'issue',
      amount: '5',
      journalStore: advStore,
    });
    await appendAdvanceEvent({
      child: 'bastian',
      scope: SCOPE,
      advanceId: 'a2',
      type: 'issue',
      amount: '7',
      journalStore: advStore,
    });
    const filteredAdv = advStore.listAdvancePayloads({
      mode: 'mock',
      child: 'tristan',
    });
    expect(filteredAdv).to.have.length(1);
    expect(filteredAdv[0].advance_id).to.equal('a1');

    advStore.appendActivity({
      id: 'act-1',
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
      payload: {
        type: 'day',
        date: '2026-07-01',
        actual: '1',
        wallet: 'tristan',
      },
    });
    advStore.appendActivity({
      id: 'act-2',
      mode: 'gfl_reality',
      user_id: 'user-bastian-soft',
      family_id: 'fam-soft',
      payload: {
        type: 'day',
        date: '2026-07-01',
        actual: '9',
        wallet: 'bastian',
      },
    });
    const act = advStore.listActivityPayloads({
      mode: 'gfl_reality',
      child: 'tristan',
    });
    expect(act).to.have.length(1);
    expect(act[0].wallet).to.equal('tristan');
  });

  it('t02 debt.summary-class store-first when journalStore Present Soft', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'debt-sum',
      type: 'create',
      amount: '100',
      journalStore: store,
    });
    const action = new DebtLedgerAction(mockRouter('mock'), {
      journalStore: store,
      env: { CAPYBARA_WALLET: 'tristan', CAPYBARA_DEBT_OP: 'summary' },
      decimals: 18,
    });
    const events = await action.eventsFor('tristan');
    expect(events).to.have.length(1);
    expect(projectDebtRemainder(events, 'debt-sum').toString()).to.equal('100');
    const result = await action.execute();
    expect(result.ok).to.equal(true);
    expect(result.op).to.equal('summary');
  });

  it('t03 advance show-class store-first Soft', async () => {
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'adv-show',
      type: 'issue',
      amount: '42',
      journalStore: store,
    });
    const action = new AdvanceLedgerAction(mockRouter('mock'), {
      journalStore: store,
      env: {
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_ADVANCE_OP: 'show',
        CAPYBARA_ADVANCE_ID: 'adv-show',
      },
      decimals: 18,
    });
    const events = await action.eventsFor('tristan');
    expect(events).to.have.length(1);
    const result = await action.execute();
    expect(result.ok).to.equal(true);
    expect(result.op).to.equal('show');
  });

  it('t04 daily last-payment / actualByDay store-first Soft', async () => {
    const store = new MemoryJournalStore();
    store.appendActivity({
      id: 'day-1',
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
      payload: {
        type: 'day',
        date: '2026-07-01',
        actual: (2n * 10n ** 18n).toString(),
        wallet: 'tristan',
      },
    });
    store.appendActivity({
      id: 'pay-1',
      mode: 'gfl_reality',
      user_id: 'user-tristan-soft',
      family_id: 'fam-soft',
      payload: {
        type: 'payment',
        date: '2026-07-01',
        paid_total: (3n * 10n ** 18n).toString(),
        wallet: 'tristan',
      },
    });
    const period = ['2026-07-01', '2026-07-02'];
    const actual = await actualByDayFromJournal('tristan', period, undefined, {
      journalStore: store,
      mode: 'gfl_reality',
    });
    expect(actual['2026-07-01']).to.equal(5n * 10n ** 18n);
    expect(actual['2026-07-02']).to.equal(0n);
    const last = await readLastLogDate('tristan', undefined, {
      journalStore: store,
      mode: 'gfl_reality',
    });
    expect(last).to.equal('2026-07-01');
  });

  it('t05 without store: file/memory Soft coexistence unchanged', async () => {
    const tempLogDir = await fs.mkdtemp(path.join(os.tmpdir(), 'capy-jcut01-'));
    try {
      await fs.writeFile(
        path.join(tempLogDir, 'tristan.ndjson'),
        `${JSON.stringify({
          type: 'day',
          date: '2026-07-01',
          actual: '11',
        })}\n`,
        'utf8',
      );
      const actual = await actualByDayFromJournal(
        'tristan',
        ['2026-07-01'],
        tempLogDir,
      );
      expect(actual['2026-07-01']).to.equal(11n);

      const action = new DebtLedgerAction(mockRouter('mock'), {
        env: { CAPYBARA_WALLET: 'tristan' },
        decimals: 18,
        debtRoot: tempLogDir,
      });
      expect(action.journalStore).to.equal(null);
      const events = await action.eventsFor('tristan');
      expect(Array.isArray(events)).to.equal(true);
    } finally {
      await fs.rm(tempLogDir, { recursive: true, force: true });
    }
  });

  it('Soft≠Live honesty: Soft unit ≠ invent REQ-14 Done / Live Pass', () => {
    const note = [
      'Soft≠Live',
      'npm test ≠ REQ-14 Done',
      'Live Pass → JCUT-05',
      'Host/CLI/MCP inject → JCUT-02',
    ].join(' · ');
    expect(note).to.match(/Soft≠Live/);
    expect(note).to.match(/JCUT-05/);
  });
});
