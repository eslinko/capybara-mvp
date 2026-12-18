'use strict';

/**
 * SOA-19 — dual-plane confirm + reality honesty (H2) Soft≠Live.
 */

process.env.CAPYBARA_LAZY_CONFIG = '1';

const fs = require('fs');
const path = require('path');
const os = require('os');
const fsPromises = require('fs/promises');
const { expect } = require('chai');
const sinon = require('sinon');
const { ethers } = require('ethers');
const { buildConfigFromEnv } = require('../../packages/core/src/config/build');
const WalletRegistry = require('../../packages/core/src/WalletRegistry');
const logger = require('../../packages/core/src/lib/infrastructure/Logger');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const {
  ActivityPayoutOrchestrator,
} = require('../../packages/core/src/soa/activityPayoutOrchestratorService');
const {
  SOA_H2_DUAL_PLANE_CONFIRM_CONTRACT,
  SOA_H2_MCP_CONFIRM_FACADE_ONLY,
  shouldSkipInteractiveCliConfirm,
  confirmCliCollaboratorBeforeMoneyTransfer,
} = require('../../packages/core/src/soa/soaDualPlaneConfirm');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');
const HOST_MCP_ROOT = path.join(__dirname, '../../host/mcp');
function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

function readHostMcp(basename) {
  return fs.readFileSync(path.join(HOST_MCP_ROOT, basename), 'utf8');
}

const MONEY_ORCH_SOURCES = [
  'activityPayoutOrchestratorService.js',
  'payoutDailyOrchestratorService.js',
  'poolChargeOrchestratorService.js',
  'sweepOrchestratorService.js',
  'advanceLedgerOrchestratorService.js',
  'debtLedgerOrchestratorService.js',
];

describe('SOA-19 confirm dual-plane reality Soft≠Live', () => {
  it('H2 contract markers exported (AC-H02 baseline)', () => {
    expect(SOA_H2_DUAL_PLANE_CONFIRM_CONTRACT).to.equal(true);
    expect(SOA_H2_MCP_CONFIRM_FACADE_ONLY).to.equal(true);
  });

  it('MCP facade hosts confirm_token gate; soa orch has no confirm_token (t01/t03)', () => {
    const invoker = readHostMcp('actionInvoker.js');
    expect(invoker).to.match(/confirm_token|confirmToken|actionNeedsConfirmToken/i);
    for (const file of MONEY_ORCH_SOURCES) {
      const src = readSoa(file);
      expect(src, file).to.not.include('confirm_token');
    }
    const gate = readHostMcp('mcpToolGate.js');
    expect(gate.length).to.be.greaterThan(0);
  });

  it('soa orch does not import DualAuth / mcpToolGate (AC-H08)', () => {
    for (const file of MONEY_ORCH_SOURCES) {
      const src = readSoa(file);
      expect(src, file).to.not.match(/DualAuth|mcpToolGate/);
    }
  });

  it('activity uses confirmCliCollaboratorBeforeMoneyTransfer with explicit mock skip (t02)', () => {
    const activity = readSoa('activityPayoutOrchestratorService.js');
    expect(activity).to.include('confirmCliCollaboratorBeforeMoneyTransfer');
    expect(activity).to.include('allowMockSkipInteractiveConfirm: true');
    expect(activity).to.match(
      /confirmCliCollaboratorBeforeMoneyTransfer[\s\S]*stageAndCommitActivityJournal/,
    );
  });

  it('daily and charge call confirmPayment before transfer (t02 honesty reference)', () => {
    const daily = readSoa('payoutDailyOrchestratorService.js');
    const charge = readSoa('poolChargeOrchestratorService.js');
    expect(daily).to.match(/confirmPayment[\s\S]*capyToken\.transfer/);
    expect(charge).to.match(/confirmPayment[\s\S]*_transferChildToParent/);
  });

  it('shouldSkipInteractiveCliConfirm — mock skip explicit, gfl_reality never silent skip (t04)', () => {
    expect(shouldSkipInteractiveCliConfirm(true, true)).to.equal(true);
    expect(shouldSkipInteractiveCliConfirm(true, false)).to.equal(false);
    expect(shouldSkipInteractiveCliConfirm(false, true)).to.equal(false);
    expect(shouldSkipInteractiveCliConfirm(false, false)).to.equal(false);
  });

  it('confirmCliCollaboratorBeforeMoneyTransfer fail-closed without TTY on gfl_reality path (t04)', async () => {
    try {
      await confirmCliCollaboratorBeforeMoneyTransfer({
        isMockMode: false,
        allowMockSkipInteractiveConfirm: true,
        owedTotalDisplay: '1 CAPY',
        walletName: 'tristan',
        isTty: false,
        confirmFn: async () => 'да',
      });
      expect.fail('expected TTY_REQUIRED');
    } catch (err) {
      expect(err.code).to.equal('TTY_REQUIRED');
    }
  });

  it('confirmCliCollaboratorBeforeMoneyTransfer skips interactive confirm in mock when allowed (t04)', async () => {
    const confirmed = await confirmCliCollaboratorBeforeMoneyTransfer({
      isMockMode: true,
      allowMockSkipInteractiveConfirm: true,
      owedTotalDisplay: '1 CAPY',
      walletName: 'tristan',
      isTty: false,
      confirmFn: async () => {
        throw new Error('confirmFn must not run when mock skip allowed');
      },
    });
    expect(confirmed).to.equal(true);
  });

  it('payoutDaily JSDoc documents MCP vs CLI separation (t01)', () => {
    const daily = readSoa('payoutDailyOrchestratorService.js');
    expect(daily).to.include('SOA-19 H2');
    expect(daily).to.include('host/mcp/actionInvoker.js');
    expect(daily).to.include('does not run MCP facade token checks');
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });

  describe('ActivityPayoutOrchestrator confirm behavioral (F-COV-01 · t06)', () => {
    const baseEnv = {
      CAPY_RPC_URL: 'http://127.0.0.1:8545',
      CAPY_CHAIN_ID: '31337',
      CAPY_MODE: 'mock',
      CAPY_TOKEN_ADDRESS: '0x1111111111111111111111111111111111111111',
      PARENT_ADDRESS: '0x2222222222222222222222222222222222222222',
      PARENT_PRIVATE_KEY: `0x${'c'.repeat(64)}`,
      CAPY_DAILY_TRISTAN: '5',
      CAPY_DAILY_BASTIAN: '5',
      TRISTAN_ADDRESS: '0x3333333333333333333333333333333333333333',
      TRISTAN_PRIVATE_KEY: `0x${'a'.repeat(64)}`,
      BASTIAN_ADDRESS: '0x4444444444444444444444444444444444444444',
      BASTIAN_PRIVATE_KEY: `0x${'b'.repeat(64)}`,
    };

    const orchBaseOpts = {
      walletName: 'tristan',
      system: 'cidead',
      level: 'primaria-3',
      period: 'T1',
      subject: 'matematicas',
      activityType: 'control',
      subtype: 'controlnaya',
      metricValue: '8.5',
    };

    /** @type {string | undefined} */
    let tempLogDir;

    beforeEach(async () => {
      tempLogDir = await fsPromises.mkdtemp(path.join(os.tmpdir(), 'capy-soa19-orch-'));
    });

    afterEach(async () => {
      sinon.restore();
      if (tempLogDir) {
        await fsPromises.rm(tempLogDir, { recursive: true, force: true });
        tempLogDir = undefined;
      }
    });

    function buildRouterStub(envOverrides = {}) {
      const config = buildConfigFromEnv({ ...baseEnv, ...envOverrides });
      const decimals = 8;
      const walletRegistry = new WalletRegistry(config, logger);
      const capyToken = {
        provider: { id: 'mock-provider' },
        setProvider: sinon.stub(),
        getDecimals: sinon.stub().resolves(decimals),
        getSymbol: sinon.stub().resolves('CAPY'),
        getBalance: sinon.stub().resolves(ethers.parseUnits('1000000', decimals)),
        transfer: sinon.stub().callsFake(async () => ({
          hash: '0xsoa19orch',
          wait: async () => ({ blockNumber: 1 }),
        })),
      };
      return {
        config,
        walletRegistry,
        capyToken,
        provider: { id: 'mock' },
        rpcManager: null,
        logger,
      };
    }

    it('gfl_reality: operator decline cancels before transfer (t06)', async () => {
      const router = buildRouterStub({ CAPY_MODE: 'gfl_reality' });
      let transferCalled = false;
      const store = new MemoryJournalStore();
      const orch = new ActivityPayoutOrchestrator(router, {
        ...orchBaseOpts,
        logDir: tempLogDir,
        isTty: true,
        journalStore: store,
        confirmFn: async () => 'нет',
        transferFn: async () => {
          transferCalled = true;
          return { txHash: '0x', mock: false };
        },
      });
      const result = await orch.run();
      expect(result.cancelled).to.equal(true);
      expect(transferCalled).to.equal(false);
    });

    it('gfl_reality: non-TTY throws TTY_REQUIRED before transfer (t06)', async () => {
      const router = buildRouterStub({ CAPY_MODE: 'gfl_reality' });
      const store = new MemoryJournalStore();
      const orch = new ActivityPayoutOrchestrator(router, {
        ...orchBaseOpts,
        logDir: tempLogDir,
        isTty: false,
        journalStore: store,
        transferFn: async () => ({ txHash: '0x', mock: false }),
      });
      try {
        await orch.run();
        expect.fail('expected TTY_REQUIRED');
      } catch (err) {
        expect(err.code).to.equal('TTY_REQUIRED');
      }
    });

    it('mock: allowMockSkip skips confirmFn yet runs transfer stub (t06)', async () => {
      const router = buildRouterStub({ CAPY_MODE: 'mock' });
      let confirmCalls = 0;
      let transferCalled = false;
      const store = new MemoryJournalStore();
      const orch = new ActivityPayoutOrchestrator(router, {
        ...orchBaseOpts,
        logDir: tempLogDir,
        isTty: false,
        journalStore: store,
        confirmFn: async () => {
          confirmCalls += 1;
          return 'да';
        },
        transferFn: async () => {
          transferCalled = true;
          return { txHash: '0xmock', mock: true };
        },
      });
      const result = await orch.run();
      expect(confirmCalls).to.equal(0);
      expect(transferCalled).to.equal(true);
      expect(result.ok).to.equal(true);
    });
  });
});