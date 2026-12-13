'use strict';

/**
 * SOA-12 — daily / charge / activity family orchestrators Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const {
  composeSharedSoaServicesFromEnv,
  executeMoneyToolsFromEnv,
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
} = require('../../packages/core/src/soa');
const { executeFamilyAction } = require('../../host/mcp/actionInvoker');

function mockRouter() {
  return {
    config: {
      mode: 'mock',
      chainId: '84532',
      token: { address: '0xtoken' },
      parent: { address: '0xpool' },
      dailyRates: { tristan: '1', bastian: '1' },
    },
    capyToken: {
      getDecimals: async () => 18,
      getSymbol: async () => 'CAPY',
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

describe('SOA-12 money family orchestrators Soft≠Live', () => {
  it('payoutDailyService has no new DailyPaymentsAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/soa/payoutDailyService.js'),
      'utf8',
    );
    expect(src).to.not.match(/new DailyPaymentsAction/);
    expect(src).to.include('payoutDailyOrchestratorService');
  });

  it('poolChargeService has no new ChargeToPoolAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../packages/core/src/soa/poolChargeService.js'),
      'utf8',
    );
    expect(src).to.not.match(/new ChargeToPoolAction/);
    expect(src).to.include('poolChargeOrchestratorService');
  });

  it('activityValidatePayoutService has no new ActivityPayoutAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/activityValidatePayoutService.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/new ActivityPayoutAction/);
    expect(src).to.include('activityPayoutOrchestratorService');
  });

  it('three orchestrator modules export U1 run*FromCommand (AC-D02)', () => {
    const daily = require('../../packages/core/src/soa/payoutDailyOrchestratorService');
    const charge = require('../../packages/core/src/soa/poolChargeOrchestratorService');
    const activity = require('../../packages/core/src/soa/activityPayoutOrchestratorService');
    expect(daily.runPayoutDailyFromCommand).to.be.a('function');
    expect(charge.runPoolChargeFromCommand).to.be.a('function');
    expect(activity.runActivityPayoutFromCommand).to.be.a('function');
  });

  it('orchestrator sources have no process.env contract read (AC-D03)', () => {
    for (const file of [
      'payoutDailyOrchestratorService.js',
      'poolChargeOrchestratorService.js',
      'activityPayoutOrchestratorService.js',
    ]) {
      const src = fs.readFileSync(
        path.join(__dirname, '../../packages/core/src/soa', file),
        'utf8',
      );
      expect(src).to.not.match(/process\.env/);
    }
  });

  it('thin money Actions delegate to orchestrator (AC-D04)', () => {
    for (const [file, needle] of [
      ['DailyPaymentsAction.js', 'runPayoutDailyFromCommand'],
      ['ChargeToPoolAction.js', 'runPoolChargeFromCommand'],
      ['ActivityPayoutAction.js', 'runActivityPayoutFromCommand'],
    ]) {
      const src = fs.readFileSync(
        path.join(__dirname, '../../packages/core/src/actions', file),
        'utf8',
      );
      expect(src).to.include('Thin action');
      expect(src).to.include(needle);
      expect(src).to.not.include('reconcileDailyPayments');
    }
  });

  it('executeMoneyToolsFromEnv uses structured moneyFamilyCommand (AC-D03)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/executeMoneyToolsFromEnv.js',
      ),
      'utf8',
    );
    expect(src).to.include('moneyFamilyCommand');
    expect(src).to.include('payoutDailyCommandFromEnv');
    expect(src).to.include('poolChargeCommandFromEnv');
    expect(src).to.include('activityPayoutCommandFromEnv');
  });

  it('runPayoutDailyOp routes env to U1 orchestrator (F-COV-01)', async () => {
    const sinon = require('sinon');
    const orchestrator = require('../../packages/core/src/soa/payoutDailyOrchestratorService');
    const stub = sinon.stub(orchestrator, 'runPayoutDailyFromCommand').resolves({
      ok: true,
      action: 2,
      wallet: 'tristan',
      skipped: true,
    });
    const router = mockRouter();
    const store = new MemoryJournalStore();
    try {
      const out = await require('../../packages/core/src/soa/payoutDailyService').runPayoutDailyOp({
        env: { CAPYBARA_WALLET: 'tristan' },
        router,
        journalStore: store,
      });
      expect(stub.calledOnce).to.equal(true);
      expect(stub.firstCall.args[0].command.wallet).to.equal('tristan');
      expect(out.skipped).to.equal(true);
    } finally {
      stub.restore();
    }
  });

  it('runPoolChargeOp routes env to U1 orchestrator (F-COV-01)', async () => {
    const sinon = require('sinon');
    const orchestrator = require('../../packages/core/src/soa/poolChargeOrchestratorService');
    const stub = sinon.stub(orchestrator, 'runPoolChargeFromCommand').resolves({
      ok: true,
      action: 3,
    });
    const router = mockRouter();
    try {
      await require('../../packages/core/src/soa/poolChargeService').runPoolChargeOp({
        env: { CAPYBARA_WALLET: 'tristan', CAPYBARA_AMOUNT: '1' },
        router,
      });
      expect(stub.calledOnce).to.equal(true);
      expect(stub.firstCall.args[0].command.amountHuman).to.equal('1');
    } finally {
      stub.restore();
    }
  });

  it('executeFamilyAction activity.validate_payout uses money U1 path (F-COV-01)', async () => {
    const sinon = require('sinon');
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const orchestrator = require('../../packages/core/src/soa/activityPayoutOrchestratorService');
    const stub = sinon.stub(orchestrator, 'runActivityPayoutFromCommand').resolves({
      ok: true,
      action: 4,
      skipped: true,
    });
    const router = mockRouter();
    const store = new MemoryJournalStore();
  try {
    const out = await executeFamilyAction({
      toolId: ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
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
      journalStore: store,
      skipConfirmGate: true,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(stub.calledOnce).to.equal(true);
    expect(out.soft).to.equal(true);
    expect(out.result.action).to.equal(4);
  } finally {
    stub.restore();
  }
  });

  it('compose + executeMoneyToolsFromEnv Soft flag (AC-D08)', async () => {
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const sinon = require('sinon');
    const orchestrator = require('../../packages/core/src/soa/payoutDailyOrchestratorService');
    const stub = sinon.stub(orchestrator, 'runPayoutDailyFromCommand').resolves({
      ok: true,
      action: 2,
    });
    const router = mockRouter();
    try {
      const out = await executeMoneyToolsFromEnv({
        toolId: PAYOUT_DAILY_CONTRACT,
        baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
        router,
        confirmFn: async () => 'да',
        isTty: true,
      });
      expect(out.soft).to.equal(true);
      expect(out.toolId).to.equal('payout.daily');
    } finally {
      stub.restore();
    }
  });
});