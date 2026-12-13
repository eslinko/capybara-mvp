'use strict';

/**
 * SOA-10 — debt family orchestrator merge Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  composeSharedSoaServicesFromEnv,
  executeDebtAdvanceMutateFromEnv,
  executeDebtAdvanceReadFromEnv,
  DEBT_FORGIVE_CONTRACT,
  DEBT_SUMMARY_CONTRACT,
} = require('../../packages/core/src/soa');
const { executeFamilyAction } = require('../../host/mcp/actionInvoker');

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

describe('SOA-10 debt family orchestrator Soft≠Live', () => {
  it('debtLedgerMutateService has no new DebtLedgerAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/debtLedgerMutateService.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/new DebtLedgerAction/);
    expect(src).to.include('debtLedgerOrchestratorService');
  });

  it('orchestrator module folds read exports (AC-D02)', () => {
    const orch = require('../../packages/core/src/soa/debtLedgerOrchestratorService');
    expect(orch.runDebtSummaryRead).to.be.a('function');
    expect(orch.runDebtLedgerMutateFromCommand).to.be.a('function');
    expect(orch.runDebtLedgerOpFromCommand).to.be.a('function');
    expect(orch.DebtLedgerOrchestrator).to.be.a('function');
  });

  it('debt read FromEnv routes through U1 runDebtLedgerOpFromCommand (F-ARCH-01)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/executeDebtAdvanceReadFromEnv.js',
      ),
      'utf8',
    );
    expect(src).to.include('runDebtLedgerOpFromCommand');
    expect(src).to.not.match(
      /DEBT_SUMMARY_CONTRACT[\s\S]*runDebtSummaryRead/,
    );
  });

  it('orchestrator source has no process.env contract read (AC-D03)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/debtLedgerOrchestratorService.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/process\.env/);
  });

  it('DebtLedgerAction is thin delegate to orchestrator (AC-D04)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/actions/DebtLedgerAction.js',
      ),
      'utf8',
    );
    expect(src).to.include('runDebtLedgerOpFromCommand');
    expect(src).to.include('Thin action 6 client');
    expect(src).to.not.include('projectDebtRemainder');
  });

  it('mutate FromEnv uses structured command path (AC-D03)', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa10',
      type: 'create',
      amount: '100',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: DEBT_FORGIVE_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_ID: 'd-soa10',
        CAPYBARA_DEBT_REASON: 'soa10',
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

  it('read FromEnv still grouped debt path (DP-C)', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa10r',
      type: 'create',
      amount: '50',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: DEBT_SUMMARY_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
      journalStore: store,
    });
    expect(out.ledger.op).to.equal('summary');
  });

  it('compose inherit + invoker parity Soft (AC-D07/D08)', async () => {
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa10i',
      type: 'create',
      amount: '10',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeFamilyAction({
      toolId: DEBT_SUMMARY_CONTRACT,
      args: { wallet: 'tristan' },
      router,
      journalStore: store,
      skipConfirmGate: true,
      decimals: 18,
    });
    expect(out.result.op).to.equal('summary');
  });
});