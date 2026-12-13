'use strict';

/**
 * SOA-05 — debt/advance read shared services + CLI/MCP facades Soft≠Live.
 */

const { expect } = require('chai');
const sinon = require('sinon');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const {
  composeSharedSoaServicesFromEnv,
  executeDebtAdvanceReadFromEnv,
  DEBT_SUMMARY_CONTRACT,
  DEBT_SHOW_CONTRACT,
  ADVANCE_SUMMARY_CONTRACT,
  ADVANCE_SHOW_CONTRACT,
} = require('../../packages/core/src/soa');
const { executeDebtAdvanceReadTool } = require('../../host/mcp/debtAdvanceReadInvoke');
const { runDebtAdvanceReadCli } = require('../../cli/debtAdvanceReadCli');
const {
  executeFamilyAction,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const { main } = require('../../cli/capybara');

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
    debtId: 'd-soa05',
    type: 'create',
    amount: '100',
    journalStore: store,
  });
}

async function seedAdvance(store) {
  await appendAdvanceEvent({
    child: 'tristan',
    scope: SCOPE,
    advanceId: 'a-soa05',
    type: 'issue',
    amount: '50',
    txHash: 'mock:a-soa05',
    journalStore: store,
  });
}

describe('SOA-05 debt/advance read shared facades Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
    sinon.restore();
  });

  it('compose registers U1 debt/advance read contracts (AC-M03)', () => {
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const keys = svc.mappingStore.listContractKeys();
    expect(keys).to.include('debt.summary');
    expect(keys).to.include('debt.show');
    expect(keys).to.include('advance.summary');
    expect(keys).to.include('advance.show');
    expect(svc.mappingStore.resolve('debt.summary').serviceId).to.equal(
      'debtLedgerRead',
    );
  });

  it('shared executeDebtAdvanceReadFromEnv returns debt summary (AC-M01)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: DEBT_SUMMARY_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_OP: 'summary',
      },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(out.toolId).to.equal('debt.summary');
    expect(out.ledger.op).to.equal('summary');
    expect(out.ledger.debts).to.have.length(1);
    expect(out.ledger.debts[0].debtId).to.equal('d-soa05');
  });

  it('MCP invoke and CLI facade share same entry (AC-M02)', async () => {
    const store = new MemoryJournalStore();
    await seedAdvance(store);
    const router = mockRouter();
    router.journalStore = store;
    const env = {
      CAPY_MODE: 'mock',
      CAPYBARA_WALLET: 'tristan',
      CAPYBARA_ADVANCE_OP: 'summary',
    };
    const mcp = await executeDebtAdvanceReadTool({
      toolId: ADVANCE_SUMMARY_CONTRACT,
      baseEnv: env,
      router,
      journalStore: store,
      decimals: 18,
    });
    const cli = await runDebtAdvanceReadCli(env, {
      router,
      journalStore: store,
    });
    expect(mcp).to.deep.equal(cli);
    expect(mcp.ledger.advances).to.have.length(1);
  });

  it('shared executeDebtAdvanceReadFromEnv returns debt.show (F-COV-02)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: DEBT_SHOW_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_OP: 'show',
        CAPYBARA_DEBT_ID: 'd-soa05',
      },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(out.toolId).to.equal('debt.show');
    expect(out.ledger.op).to.equal('show');
    expect(out.ledger.card.debtId).to.equal('d-soa05');
  });

  it('shared executeDebtAdvanceReadFromEnv returns advance.show (F-COV-02)', async () => {
    const store = new MemoryJournalStore();
    await seedAdvance(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: ADVANCE_SHOW_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_ADVANCE_OP: 'show',
        CAPYBARA_ADVANCE_ID: 'a-soa05',
      },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(out.toolId).to.equal('advance.show');
    expect(out.ledger.op).to.equal('show');
    expect(out.ledger.card.advanceId).to.equal('a-soa05');
  });

  it('actionInvoker debt.summary uses shared read path (not Action ctor hot path)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeFamilyAction({
      toolId: 'debt.summary',
      args: { wallet: 'tristan' },
      router,
      journalStore: store,
      skipConfirmGate: true,
      decimals: 18,
    });
    expect(out.needs_confirm).to.not.equal(true);
    expect(out.result.op).to.equal('summary');
    expect(out.toolId).to.equal('debt.summary');
  });

  it('capybara.js main dispatches action 6 summary via debtAdvanceReadCli (F-COV-02)', async () => {
    const debtAdvanceReadCli = require('../../cli/debtAdvanceReadCli');
    const payload = {
      ok: true,
      soft: true,
      toolId: 'debt.summary',
      ledger: { ok: true, action: 6, op: 'summary', debts: [] },
    };
    const runStub = sinon
      .stub(debtAdvanceReadCli, 'runDebtAdvanceReadCli')
      .resolves(payload);
    const writeStub = sinon.stub(process.stdout, 'write').returns(true);
    const initStub = sinon
      .stub(require('../../packages/core/src/CapybaraRouter').prototype, 'initialize')
      .resolves();

    const prevAction = process.env.CAPYBARA_ACTION;
    const prevWallet = process.env.CAPYBARA_WALLET;
    const prevOp = process.env.CAPYBARA_DEBT_OP;
    process.env.CAPYBARA_ACTION = '6';
    process.env.CAPYBARA_WALLET = 'tristan';
    process.env.CAPYBARA_DEBT_OP = 'summary';

    try {
      await main();
      expect(runStub.calledOnce).to.equal(true);
      expect(initStub.calledOnce).to.equal(true);
      const written = writeStub.getCalls().map((c) => String(c.args[0])).join('');
      expect(JSON.parse(written.trim())).to.deep.equal(payload.ledger);
    } finally {
      runStub.restore();
      writeStub.restore();
      initStub.restore();
      if (prevAction === undefined) delete process.env.CAPYBARA_ACTION;
      else process.env.CAPYBARA_ACTION = prevAction;
      if (prevWallet === undefined) delete process.env.CAPYBARA_WALLET;
      else process.env.CAPYBARA_WALLET = prevWallet;
      if (prevOp === undefined) delete process.env.CAPYBARA_DEBT_OP;
      else process.env.CAPYBARA_DEBT_OP = prevOp;
    }
  });

  it('money-via-SOA: ledger read modules live under packages/core/src/soa/ (AC-M08)', () => {
    expect(require.resolve('../../packages/core/src/soa/debtLedgerReadService.js')).to.be.a(
      'string',
    );
    expect(require.resolve('../../packages/core/src/soa/advanceLedgerReadService.js')).to.be.a(
      'string',
    );
    expect(require.resolve('../../packages/core/src/soa/executeDebtAdvanceReadFromEnv.js')).to.be.a(
      'string',
    );
  });
});