'use strict';

/**
 * SOA-06 — debt/advance mutate shared services + CLI/MCP facades Soft≠Live.
 */

const { expect } = require('chai');
const sinon = require('sinon');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const {
  composeSharedSoaServicesFromEnv,
  executeDebtAdvanceMutateFromEnv,
  DEBT_FORGIVE_CONTRACT,
  DEBT_CREATE_CONTRACT,
  ADVANCE_FORGIVE_CONTRACT,
  ADVANCE_ISSUE_CONTRACT,
  DEBT_MUTATE_CONTRACTS,
} = require('../../packages/core/src/soa');
const { main } = require('../../cli/capybara');
const { executeDebtAdvanceMutateTool } = require('../../host/mcp/debtAdvanceMutateInvoke');
const { runDebtAdvanceMutateCli } = require('../../cli/debtAdvanceMutateCli');
const {
  executeFamilyAction,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const { DebtLedgerAction } = require('../../packages/core/src/actions/DebtLedgerAction');

const SCOPE = {
  mode: 'mock',
  chainId: '84532',
  token: '0xtoken',
  pool: '0xpool',
};

function mockRouter() {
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
    journalStore: null,
  };
}

async function seedDebt(store) {
  await appendDebtEvent({
    child: 'tristan',
    scope: SCOPE,
    debtId: 'd-soa06',
    type: 'create',
    amount: '100',
    journalStore: store,
  });
}

async function seedAdvance(store) {
  await appendAdvanceEvent({
    child: 'tristan',
    scope: SCOPE,
    advanceId: 'a-soa06',
    type: 'issue',
    amount: '50',
    txHash: 'mock:a-soa06',
    journalStore: store,
  });
}

describe('SOA-06 debt/advance mutate shared facades Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
    sinon.restore();
  });

  it('compose registers U1 debt/advance mutate contracts (AC-M03)', () => {
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const keys = svc.mappingStore.listContractKeys();
    for (const key of DEBT_MUTATE_CONTRACTS) {
      expect(keys).to.include(key);
    }
    expect(svc.mappingStore.resolve('debt.forgive').serviceId).to.equal(
      'debtLedgerMutate',
    );
  });

  it('shared executeDebtAdvanceMutateFromEnv runs debt forgive (AC-M01)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: DEBT_FORGIVE_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_ID: 'd-soa06',
        CAPYBARA_DEBT_REASON: 'soa06-soft',
        CAPYBARA_DEBT_ALL: 'true',
      },
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('debt.forgive');
    expect(out.ledger).to.be.an('object');
  });

  it('MCP executeDebtAdvanceMutateTool parity (AC-M02)', async () => {
    const store = new MemoryJournalStore();
    await seedAdvance(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateTool({
      toolId: ADVANCE_FORGIVE_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      args: { wallet: 'tristan', advanceId: 'a-soa06', reason: 'soa06' },
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('advance.forgive');
  });

  it('actionInvoker debt.forgive uses shared mutate path (not Action ctor hot path)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const execSpy = sinon.spy(DebtLedgerAction.prototype, 'execute');
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeFamilyAction({
      toolId: 'debt.forgive',
      args: {
        wallet: 'tristan',
        debtId: 'd-soa06',
        reason: 'invoker-soa06',
        all: true,
      },
      router,
      journalStore: store,
      skipConfirmGate: true,
      confirmFn: async () => 'да',
      isTty: true,
      decimals: 18,
    });
    expect(execSpy.called).to.equal(false);
    expect(out.result).to.be.an('object');
  });

  it('CLI runDebtAdvanceMutateCli dispatches shared entry (AC-M02)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const env = {
      CAPY_MODE: 'mock',
      CAPYBARA_WALLET: 'tristan',
      CAPYBARA_DEBT_OP: 'forgive',
      CAPYBARA_DEBT_ID: 'd-soa06',
      CAPYBARA_DEBT_REASON: 'cli-soa06',
      CAPYBARA_DEBT_ALL: 'true',
    };
    const out = await runDebtAdvanceMutateCli(env, {
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('debt.forgive');
  });

  it('shared executeDebtAdvanceMutateFromEnv runs debt.create (F-COV-02)', async () => {
    const store = new MemoryJournalStore();
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: DEBT_CREATE_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_ID: 'd-soa06-create',
        CAPYBARA_DEBT_AMOUNT: '5',
        CAPYBARA_DEBT_REASON: 'soa06-create-soft',
      },
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('debt.create');
    expect(out.ledger.op).to.equal('create');
    expect(out.ledger.debtId).to.equal('d-soa06-create');
  });

  it('shared executeDebtAdvanceMutateFromEnv runs advance.issue (F-COV-02)', async () => {
    const store = new MemoryJournalStore();
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: ADVANCE_ISSUE_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_ADVANCE_ID: 'a-soa06-issue',
        CAPYBARA_ADVANCE_AMOUNT: '3',
        CAPYBARA_ADVANCE_REASON: 'soa06-issue-soft',
      },
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('advance.issue');
    expect(out.ledger.op).to.equal('issue');
    expect(out.ledger.advanceId).to.equal('a-soa06-issue');
  });

  it('capybara.js main dispatches action 6 mutate via debtAdvanceMutateCli (F-COV-03)', async () => {
    const debtAdvanceMutateCli = require('../../cli/debtAdvanceMutateCli');
    const payload = {
      ok: true,
      soft: true,
      toolId: 'debt.forgive',
      ledger: { ok: true, action: 6, op: 'forgive' },
    };
    const runStub = sinon
      .stub(debtAdvanceMutateCli, 'runDebtAdvanceMutateCli')
      .resolves(payload);
    const initStub = sinon
      .stub(require('../../packages/core/src/CapybaraRouter').prototype, 'initialize')
      .resolves();

    const prevAction = process.env.CAPYBARA_ACTION;
    const prevWallet = process.env.CAPYBARA_WALLET;
    const prevOp = process.env.CAPYBARA_DEBT_OP;
    process.env.CAPYBARA_ACTION = '6';
    process.env.CAPYBARA_WALLET = 'tristan';
    process.env.CAPYBARA_DEBT_OP = 'forgive';

    try {
      await main();
      expect(runStub.calledOnce).to.equal(true);
      expect(initStub.calledOnce).to.equal(true);
    } finally {
      runStub.restore();
      initStub.restore();
      if (prevAction === undefined) delete process.env.CAPYBARA_ACTION;
      else process.env.CAPYBARA_ACTION = prevAction;
      if (prevWallet === undefined) delete process.env.CAPYBARA_WALLET;
      else process.env.CAPYBARA_WALLET = prevWallet;
      if (prevOp === undefined) delete process.env.CAPYBARA_DEBT_OP;
      else process.env.CAPYBARA_DEBT_OP = prevOp;
    }
  });
});