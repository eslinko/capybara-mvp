'use strict';

/**
 * SOA-13 — sweep family orchestrator Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  composeSharedSoaServicesFromEnv,
  executeSweepFromEnv,
  CAPY_SWEEP_CONTRACT,
} = require('../../packages/core/src/soa');
const { executeFamilyAction } = require('../../host/mcp/actionInvoker');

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

describe('SOA-13 sweep family orchestrator Soft≠Live', () => {
  it('sweepSoaService has no new SweepToParentAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/soa/sweepSoaService.js'),
      'utf8',
    );
    expect(src).to.not.match(/new SweepToParentAction/);
    expect(src).to.include('sweepOrchestratorService');
  });

  it('orchestrator exports U1 runSweepFromCommand (AC-D02)', () => {
    const orch = require('../../packages/core/src/soa/sweepOrchestratorService');
    expect(orch.runSweepFromCommand).to.be.a('function');
    expect(orch.SweepOrchestrator).to.be.a('function');
  });

  it('orchestrator source has no process.env contract read (AC-D03)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/soa/sweepOrchestratorService.js'),
      'utf8',
    );
    expect(src).to.not.match(/process\.env/);
  });

  it('thin SweepToParentAction delegates to orchestrator (AC-D04)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/actions/SweepToParentAction.js'),
      'utf8',
    );
    expect(src).to.include('Thin action 1 client');
    expect(src).to.include('runSweepFromCommand');
  });

  it('executeSweepFromEnv uses structured sweepCommand (AC-D03)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/soa/executeSweepFromEnv.js'),
      'utf8',
    );
    expect(src).to.include('sweepCommandFromEnv');
  });

  it('runSweepOp routes env to U1 orchestrator (F-COV-01)', async () => {
    const sinon = require('sinon');
    const orchestrator = require('../../packages/core/src/soa/sweepOrchestratorService');
    const stub = sinon.stub(orchestrator, 'runSweepFromCommand').resolves({
      ok: true,
      action: 1,
      skipped: true,
      reason: 'zero_balance',
    });
    const router = mockRouter();
    try {
      const out = await require('../../packages/core/src/soa/sweepSoaService').runSweepOp({
        env: { CAPYBARA_WALLET: 'tristan' },
        router,
      });
      expect(stub.calledOnce).to.equal(true);
      expect(stub.firstCall.args[0].command.wallet).to.equal('tristan');
      expect(out.skipped).to.equal(true);
    } finally {
      stub.restore();
    }
  });

  it('runSweepOp unstubbed zero balance through U1 (F-COV-01)', async () => {
    const router = mockRouter();
    const out = await require('../../packages/core/src/soa/sweepSoaService').runSweepOp({
      command: { wallet: 'tristan', amountHuman: null },
      router,
    });
    expect(out.ok).to.equal(true);
    expect(out.action).to.equal(1);
    expect(out.skipped).to.equal(true);
    expect(out.reason).to.equal('zero_balance');
  });

  it('sweepCommandFromEnv normalizes wallet for runSweepOp (F-COV-01)', async () => {
    const { sweepCommandFromEnv } = require('../../packages/core/src/soa/sweepCommand');
    const cmd = sweepCommandFromEnv({ CAPYBARA_WALLET: 'Tristan', CAPYBARA_AMOUNT: '1.5' });
    expect(cmd.wallet).to.equal('tristan');
    expect(cmd.amountHuman).to.equal('1.5');
  });

  it('unstubbed zero balance via facade Soft (AC-D07/D08)', async () => {
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const router = mockRouter();
    const out = await executeSweepFromEnv({
      toolId: CAPY_SWEEP_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
    });
    expect(out.soft).to.equal(true);
    expect(out.toolId).to.equal('capy.sweep');
    expect(out.ledger.reason).to.equal('zero_balance');
  });

  it('executeFamilyAction capy.sweep unstubbed zero_balance via U1 (F-COV-01)', async () => {
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const router = mockRouter();
    const out = await executeFamilyAction({
      toolId: CAPY_SWEEP_CONTRACT,
      args: { wallet: 'tristan' },
      router,
      skipConfirmGate: true,
      decimals: 18,
    });
    expect(out.soft).to.equal(true);
    expect(out.result.reason).to.equal('zero_balance');
    expect(out.result.action).to.equal(1);
  });
});