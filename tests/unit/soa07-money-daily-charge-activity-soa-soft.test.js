'use strict';

/**
 * SOA-07 — money daily/charge/activity shared facades Soft≠Live.
 */

const { expect } = require('chai');
const sinon = require('sinon');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const {
  composeSharedSoaServicesFromEnv,
  executeMoneyToolsFromEnv,
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
  MONEY_TOOL_CONTRACTS,
} = require('../../packages/core/src/soa');
const { executeMoneyToolsTool } = require('../../host/mcp/moneyToolsInvoke');
const { runMoneyToolsCli } = require('../../cli/moneyToolsCli');
const { main } = require('../../cli/capybara');
const {
  executeFamilyAction,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const DailyPaymentsAction = require('../../packages/core/src/actions/DailyPaymentsAction');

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
      dailyRates: { tristan: '1', bastian: '1' },
    },
    capyToken: {
      getDecimals: async () => 18,
      getBalance: async () => 1000n,
    },
    walletRegistry: {
      resolve: (key) => ({
        address:
          key === 'tristan'
            ? '0x0000000000000000000000000000000000000001'
            : '0x0000000000000000000000000000000000000002',
      }),
    },
    provider: {},
    rpcManager: {},
    logger: {
      section: () => {},
      info: () => {},
      warn: () => {},
      error: () => {},
    },
    journalStore: null,
  };
}

describe('SOA-07 money daily/charge/activity shared facades Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
    sinon.restore();
  });

  it('compose registers U1 money tool contracts (AC-M03)', () => {
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const keys = svc.mappingStore.listContractKeys();
    for (const key of MONEY_TOOL_CONTRACTS) {
      expect(keys).to.include(key);
    }
    expect(svc.mappingStore.resolve(PAYOUT_DAILY_CONTRACT).serviceId).to.equal(
      'moneyDaily',
    );
  });

  it('shared executeMoneyToolsFromEnv dispatches payout.daily (AC-M01)', async () => {
    const payoutDaily = require('../../packages/core/src/soa/payoutDailyService');
    const stub = sinon.stub(payoutDaily, 'runPayoutDailyOp').resolves({
      ok: true,
      action: 2,
    });
    const router = mockRouter();
    const out = await executeMoneyToolsFromEnv({
      toolId: PAYOUT_DAILY_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(stub.calledOnce).to.equal(true);
    expect(out.toolId).to.equal('payout.daily');
    stub.restore();
  });

  it('MCP executeMoneyToolsTool parity pool.charge (AC-M02)', async () => {
    const poolCharge = require('../../packages/core/src/soa/poolChargeService');
    const stub = sinon.stub(poolCharge, 'runPoolChargeOp').resolves({
      ok: true,
      action: 3,
    });
    const router = mockRouter();
    const out = await executeMoneyToolsTool({
      toolId: POOL_CHARGE_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock' },
      args: { wallet: 'tristan', amount: '1' },
      router,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('pool.charge');
    stub.restore();
  });

  it('dispatchPayoutDaily delegates to Action runCore (F-COV-02 honesty)', async () => {
    const payoutDaily = require('../../packages/core/src/soa/payoutDailyService');
    const router = mockRouter();
    const action = new DailyPaymentsAction(router, {
      walletName: 'tristan',
      journalStore: null,
    });
    const runCoreStub = sinon.stub(action, 'runCore').resolves({ ok: true, action: 2 });
    const out = await payoutDaily.dispatchPayoutDaily(action);
    expect(runCoreStub.calledOnce).to.equal(true);
    expect(out.action).to.equal(2);
    runCoreStub.restore();
  });

  it('actionInvoker payout.daily uses money_tools path (F-COV-03)', async () => {
    const payoutDaily = require('../../packages/core/src/soa/payoutDailyService');
    const stub = sinon.stub(payoutDaily, 'runPayoutDailyOp').resolves({
      ok: true,
      action: 2,
    });
    const execSpy = sinon.spy(DailyPaymentsAction.prototype, 'execute');
    const router = mockRouter();
    const out = await executeFamilyAction({
      toolId: 'payout.daily',
      args: { wallet: 'tristan' },
      router,
      skipConfirmGate: true,
      confirmFn: async () => 'да',
      isTty: true,
      decimals: 18,
    });
    expect(execSpy.called).to.equal(false);
    expect(stub.calledOnce).to.equal(true);
    expect(out.result).to.be.an('object');
    stub.restore();
  });

  it('actionInvoker activity.validate_payout uses money_tools path (not Action ctor hot path)', async () => {
    const activity = require('../../packages/core/src/soa/activityValidatePayoutService');
    const stub = sinon
      .stub(activity, 'runActivityValidatePayoutOp')
      .resolves({ ok: true, action: 4 });
    const execSpy = sinon.spy(DailyPaymentsAction.prototype, 'execute');
    const router = mockRouter();
    const out = await executeFamilyAction({
      toolId: 'activity.validate_payout',
      args: {
        wallet: 'tristan',
        system: 'edu',
        level: '1',
        subject: 'math',
        activityType: 'lesson',
        metricValue: '1',
        skipPayout: true,
      },
      router,
      skipConfirmGate: true,
      confirmFn: async () => 'да',
      isTty: true,
      decimals: 18,
    });
    expect(execSpy.called).to.equal(false);
    expect(stub.calledOnce).to.equal(true);
    expect(out.result).to.be.an('object');
    stub.restore();
  });

  it('CLI runMoneyToolsCli dispatches shared entry action 3 (AC-M02)', async () => {
    const poolCharge = require('../../packages/core/src/soa/poolChargeService');
    const stub = sinon.stub(poolCharge, 'runPoolChargeOp').resolves({
      ok: true,
      action: 3,
    });
    const router = mockRouter();
    const env = {
      CAPY_MODE: 'mock',
      CAPYBARA_ACTION: '3',
      CAPYBARA_WALLET: 'tristan',
      CAPYBARA_AMOUNT: '2',
    };
    const out = await runMoneyToolsCli(env, {
      router,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('pool.charge');
    stub.restore();
  });

  it('capybara.js main dispatches action 2 via moneyToolsCli (AC-M02)', async () => {
    const moneyToolsCli = require('../../cli/moneyToolsCli');
    const payload = {
      ok: true,
      soft: true,
      toolId: 'payout.daily',
      ledger: { ok: true, action: 2 },
    };
    const runStub = sinon
      .stub(moneyToolsCli, 'runMoneyToolsCli')
      .resolves(payload);
    const initStub = sinon
      .stub(require('../../packages/core/src/CapybaraRouter').prototype, 'initialize')
      .resolves();

    const prevAction = process.env.CAPYBARA_ACTION;
    const prevWallet = process.env.CAPYBARA_WALLET;
    process.env.CAPYBARA_ACTION = '2';
    process.env.CAPYBARA_WALLET = 'tristan';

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
    }
  });
});