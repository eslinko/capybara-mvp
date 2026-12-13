'use strict';

/**
 * SOA-11 — advance family orchestrator merge Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const {
  composeSharedSoaServicesFromEnv,
  executeDebtAdvanceMutateFromEnv,
  executeDebtAdvanceReadFromEnv,
  ADVANCE_FORGIVE_CONTRACT,
  ADVANCE_SUMMARY_CONTRACT,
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

describe('SOA-11 advance family orchestrator Soft≠Live', () => {
  it('advanceLedgerMutateService has no new AdvanceLedgerAction wrap (AC-D01)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/advanceLedgerMutateService.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/new AdvanceLedgerAction/);
    expect(src).to.include('advanceLedgerOrchestratorService');
  });

  it('orchestrator module folds read exports (AC-D02)', () => {
    const orch = require('../../packages/core/src/soa/advanceLedgerOrchestratorService');
    expect(orch.runAdvanceSummaryRead).to.be.a('function');
    expect(orch.runAdvanceLedgerMutateFromCommand).to.be.a('function');
    expect(orch.runAdvanceLedgerOpFromCommand).to.be.a('function');
    expect(orch.AdvanceLedgerOrchestrator).to.be.a('function');
  });

  it('advance read FromEnv routes through U1 runAdvanceLedgerOpFromCommand', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/executeDebtAdvanceReadFromEnv.js',
      ),
      'utf8',
    );
    expect(src).to.include('runAdvanceLedgerOpFromCommand');
    expect(src).to.not.match(
      /ADVANCE_SUMMARY_CONTRACT[\s\S]*runAdvanceSummaryRead/,
    );
  });

  it('orchestrator source has no process.env contract read (AC-D03)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/soa/advanceLedgerOrchestratorService.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/process\.env/);
  });

  it('AdvanceLedgerAction is thin delegate to orchestrator (AC-D04)', () => {
    const src = fs.readFileSync(
      path.join(
        __dirname,
        '../../packages/core/src/actions/AdvanceLedgerAction.js',
      ),
      'utf8',
    );
    expect(src).to.include('runAdvanceLedgerOpFromCommand');
    expect(src).to.include('Thin action 7 client');
    expect(src).to.not.include('projectAdvanceRemainder');
  });

  it('mutate FromEnv uses structured command path (AC-D03)', async () => {
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'a-soa11',
      type: 'issue',
      amount: '100',
      comment: 'seed',
      txHash: 'mock:seed',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: ADVANCE_FORGIVE_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_ADVANCE_ID: 'a-soa11',
        CAPYBARA_ADVANCE_REASON: 'soa11',
      },
      router,
      journalStore: store,
      confirmFn: async () => 'да',
      isTty: true,
    });
    expect(out.toolId).to.equal('advance.forgive');
    expect(out.ledger).to.be.an('object');
  });

  it('read FromEnv still grouped advance path (DP-C)', async () => {
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'a-soa11r',
      type: 'issue',
      amount: '50',
      comment: 'seed',
      txHash: 'mock:r',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: ADVANCE_SUMMARY_CONTRACT,
      baseEnv: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
      journalStore: store,
    });
    expect(out.ledger.op).to.equal('summary');
  });

  it('compose inherit + invoker parity Soft (AC-D07/D08)', async () => {
    composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'a-soa11i',
      type: 'issue',
      amount: '10',
      comment: 'seed',
      txHash: 'mock:i',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const out = await executeFamilyAction({
      toolId: ADVANCE_SUMMARY_CONTRACT,
      args: { wallet: 'tristan' },
      router,
      journalStore: store,
      skipConfirmGate: true,
      decimals: 18,
    });
    expect(out.result.op).to.equal('summary');
    expect(out.soft).to.equal(true);
  });
});