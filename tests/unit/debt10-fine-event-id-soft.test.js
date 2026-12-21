'use strict';

/**
 * DEBT-10 — fine host payload fineId + show card activeFines Soft≠Live.
 */

const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  runDebtLedgerMutateFromCommand,
} = require('../../packages/core/src/soa/debtLedgerOrchestratorFromCommand');
const { runDebtShowRead } = require('../../packages/core/src/soa/debtLedgerReadService');
const { harvestFineId } = require('../../scripts/mhard12-matrix-e2e.js');

const SCOPE = {
  mode: 'mock',
  chainId: '84532',
  token: '0xtoken',
  pool: '0xpool',
};

function mockRouter(store) {
  return {
    config: {
      mode: 'mock',
      chainId: SCOPE.chainId,
      token: { address: SCOPE.token },
      parent: { address: SCOPE.pool },
    },
    capyToken: {
      getDecimals: async () => 18,
    },
    journalStore: store,
  };
}

function debtCommand(overrides = {}) {
  return {
    child: 'tristan',
    op: 'fine',
    debtId: 'debt-d10',
    debtAmount: '10',
    debtReason: 'late',
    debtPercent: '',
    debtAll: '',
    due: '',
    debtDecisions: '',
    sanctionType: '',
    sanctionDates: '',
    fineId: '',
    sanctionId: '',
    operationId: '',
    comment: '',
    ...overrides,
  };
}

async function seedCreate(store) {
  await appendDebtEvent({
    child: 'tristan',
    scope: SCOPE,
    debtId: 'debt-d10',
    type: 'create',
    amount: '80',
    comment: 'loan',
    journalStore: store,
    eventId: 'evt-create-d10',
  });
}

describe('DEBT-10 fine event_id on fine / show Soft≠Live', () => {
  it('fine() host JSON exposes nonempty fineId from writer event_id', async () => {
    const store = new MemoryJournalStore();
    await seedCreate(store);
    const router = mockRouter(store);
    const fineRes = await runDebtLedgerMutateFromCommand({
      command: debtCommand({ op: 'fine' }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'fine',
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(fineRes.op).to.equal('fine');
    expect(fineRes.fineId).to.be.a('string').and.not.equal('');
    const events = await store.listDebtPayloads();
    const fineEvt = events.find((e) => e.type === 'fine');
    expect(fineRes.fineId).to.equal(fineEvt.event_id);
  });

  it('debt.show card lists activeFines with matching fineId without SQL harvest', async () => {
    const store = new MemoryJournalStore();
    await seedCreate(store);
    const router = mockRouter(store);
    const fineRes = await runDebtLedgerMutateFromCommand({
      command: debtCommand({ op: 'fine', debtReason: 'fee' }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'fine',
      confirmFn: async () => 'да',
      isTty: true,
    });
    const showRes = await runDebtShowRead({
      command: { child: 'tristan', op: 'show', debtId: 'debt-d10' },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(showRes.card.sanctions).to.be.an('array');
    const rawFine = '10000000000000000000';
    expect(showRes.card.fines).to.equal(rawFine);
    expect(showRes.card.activeFines).to.have.length(1);
    expect(showRes.card.activeFines[0].fineId).to.equal(fineRes.fineId);
    expect(showRes.card.activeFines[0].amount).to.equal(rawFine);
    expect(showRes.card.activeFines[0].reason).to.equal('fee');
  });

  it('harvestFineId reads fineRes.fineId first (mhard12-matrix-e2e contract)', async () => {
    const store = new MemoryJournalStore();
    await seedCreate(store);
    const router = mockRouter(store);
    const fineRes = await runDebtLedgerMutateFromCommand({
      command: debtCommand({ op: 'fine' }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'fine',
      confirmFn: async () => 'да',
      isTty: true,
    });
    const showRes = await runDebtShowRead({
      command: { child: 'tristan', op: 'show', debtId: 'debt-d10' },
      router,
      journalStore: store,
      decimals: 18,
    });
    const harvested = harvestFineId({ result: fineRes }, { result: showRes });
    expect(harvested).to.equal(fineRes.fineId);
    expect(harvested).to.equal(showRes.card.activeFines[0].fineId);
  });

  it('cancelled fines are omitted from activeFines', async () => {
    const store = new MemoryJournalStore();
    await seedCreate(store);
    const router = mockRouter(store);
    const fineRes = await runDebtLedgerMutateFromCommand({
      command: debtCommand({ op: 'fine' }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'fine',
      confirmFn: async () => 'да',
      isTty: true,
    });
    await runDebtLedgerMutateFromCommand({
      command: debtCommand({
        op: 'cancel-fine',
        fineId: fineRes.fineId,
        debtReason: 'undo',
      }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'cancel-fine',
      confirmFn: async () => 'да',
      isTty: true,
    });
    const showRes = await runDebtShowRead({
      command: { child: 'tristan', op: 'show', debtId: 'debt-d10' },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(showRes.card.activeFines).to.have.length(0);
  });
});