'use strict';

/**
 * SOA-08 — capy.sweep shared facade Soft≠Live.
 */

const { expect } = require('chai');
const sinon = require('sinon');
const {
  composeSharedSoaServicesFromEnv,
  executeSweepFromEnv,
  CAPY_SWEEP_CONTRACT,
} = require('../../packages/core/src/soa');
const { executeSweepTool } = require('../../host/mcp/sweepInvoke');
const { runSweepCli } = require('../../cli/sweepCli');
const { main } = require('../../cli/capybara');
const {
  executeFamilyAction,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const SweepToParentAction = require('../../packages/core/src/actions/SweepToParentAction');

function mockRouter() {
  return {
    config: {
      mode: 'mock',
      chainId: '84532',
      token: { address: '0xtoken' },
      parent: { address: '0xparent' },
    },
    capyToken: {
      getDecimals: async () => 18,
      getSymbol: async () => 'CAPY',
      getBalance: async () => 0n,
    },
    walletRegistry: {
      resolve: () => ({ address: '0x0000000000000000000000000000000000000001' }),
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

describe('SOA-08 capy.sweep shared facade Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
    sinon.restore();
  });

  it('compose registers capy.sweep money-sweep mapping (AC-M03)', () => {
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const hit = svc.mappingStore.resolve(CAPY_SWEEP_CONTRACT);
    expect(hit).to.be.an('object');
    expect(hit.serviceId).to.equal('moneySweep');
  });

  it('unstubbed runSweepOp zero balance via shared facade (F-COV-02 gate)', async () => {
    const router = mockRouter();
    const out = await executeSweepFromEnv({
      toolId: CAPY_SWEEP_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
    });
    expect(out.toolId).to.equal('capy.sweep');
    expect(out.ledger.ok).to.equal(true);
    expect(out.ledger.skipped).to.equal(true);
    expect(out.ledger.reason).to.equal('zero_balance');
  });

  it('shared executeSweepFromEnv dispatches capy.sweep (AC-M01)', async () => {
    const sweepSoa = require('../../packages/core/src/soa/sweepSoaService');
    const stub = sinon.stub(sweepSoa, 'runSweepOp').resolves({
      ok: true,
      action: 1,
      skipped: true,
    });
    const router = mockRouter();
    const out = await executeSweepFromEnv({
      toolId: CAPY_SWEEP_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
    });
    expect(stub.calledOnce).to.equal(true);
    expect(out.toolId).to.equal('capy.sweep');
    stub.restore();
  });

  it('MCP executeSweepTool parity (AC-M02)', async () => {
    const sweepSoa = require('../../packages/core/src/soa/sweepSoaService');
    const stub = sinon.stub(sweepSoa, 'runSweepOp').resolves({ ok: true, action: 1 });
    const router = mockRouter();
    const out = await executeSweepTool({
      toolId: CAPY_SWEEP_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock' },
      args: { wallet: 'tristan' },
      router,
    });
    expect(out.toolId).to.equal('capy.sweep');
    stub.restore();
  });

  it('dispatchSweep delegates to Action runCore', async () => {
    const sweepSoa = require('../../packages/core/src/soa/sweepSoaService');
    const router = mockRouter();
    const action = new SweepToParentAction(router, {
      walletName: 'tristan',
      journalStore: null,
    });
    const runCoreStub = sinon.stub(action, 'runCore').resolves({ ok: true, action: 1 });
    const out = await sweepSoa.dispatchSweep(action);
    expect(runCoreStub.calledOnce).to.equal(true);
    expect(out.action).to.equal(1);
    runCoreStub.restore();
  });

  it('actionInvoker capy.sweep uses sweep_soa path (not Action ctor hot path)', async () => {
    const sweepSoa = require('../../packages/core/src/soa/sweepSoaService');
    const stub = sinon.stub(sweepSoa, 'runSweepOp').resolves({
      ok: true,
      action: 1,
      skipped: true,
    });
    const execSpy = sinon.spy(SweepToParentAction.prototype, 'execute');
    const router = mockRouter();
    const out = await executeFamilyAction({
      toolId: 'capy.sweep',
      args: { wallet: 'tristan' },
      router,
      skipConfirmGate: true,
      decimals: 18,
    });
    expect(execSpy.called).to.equal(false);
    expect(stub.calledOnce).to.equal(true);
    expect(out.result).to.be.an('object');
    stub.restore();
  });

  it('CLI runSweepCli dispatches shared entry action 1 (AC-M02)', async () => {
    const sweepSoa = require('../../packages/core/src/soa/sweepSoaService');
    const stub = sinon.stub(sweepSoa, 'runSweepOp').resolves({
      ok: true,
      action: 1,
    });
    const router = mockRouter();
    const env = {
      CAPY_MODE: 'mock',
      CAPYBARA_ACTION: '1',
      CAPYBARA_WALLET: 'tristan',
    };
    const out = await runSweepCli(env, { router });
    expect(out.toolId).to.equal('capy.sweep');
    stub.restore();
  });

  it('capybara.js main dispatches action 1 via sweepCli (AC-M02)', async () => {
    const sweepCli = require('../../cli/sweepCli');
    const payload = {
      ok: true,
      soft: true,
      toolId: 'capy.sweep',
      ledger: { ok: true, action: 1 },
    };
    const runStub = sinon.stub(sweepCli, 'runSweepCli').resolves(payload);
    const initStub = sinon
      .stub(require('../../packages/core/src/CapybaraRouter').prototype, 'initialize')
      .resolves();

    const prevAction = process.env.CAPYBARA_ACTION;
    const prevWallet = process.env.CAPYBARA_WALLET;
    process.env.CAPYBARA_ACTION = '1';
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