'use strict';

/**
 * SOA-17 — command-first debt/advance orchestrators (H1) Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { runDebtLedgerOpFromCommand } = require('../../packages/core/src/soa/debtLedgerOrchestratorService');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');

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

function emptyDebtCommand(overrides = {}) {
  return {
    child: 'tristan',
    op: 'summary',
    debtId: '',
    debtAmount: '',
    debtPercent: '',
    debtAll: '',
    debtReason: '',
    due: '',
    debtDecisions: '',
    sanctionType: '',
    sanctionDates: '',
    fineId: '',
    sanctionId: '',
    comment: '',
    ...overrides,
  };
}

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

describe('SOA-17 command-first debt advance Soft≠Live', () => {
  it('debt orchestrator body has no CommandToEnvShim or this.env domain bag (AC-H01)', () => {
    const src = readSoa('debtLedgerOrchestratorService.js');
    expect(src).to.not.include('debtLedgerCommandToEnvShim');
    expect(src).to.not.match(/\bthis\.env\b/);
    expect(src).to.include('this.command');
  });

  it('advance orchestrator body has no CommandToEnvShim or this.env domain bag (AC-H01)', () => {
    const src = readSoa('advanceLedgerOrchestratorService.js');
    expect(src).to.not.include('advanceLedgerCommandToEnvShim');
    expect(src).to.not.match(/\bthis\.env\b/);
    expect(src).to.include('this.command');
  });

  it('read helpers do not rehydrate command to env shim in summary path (t04)', () => {
    const debtRead = readSoa('debtLedgerReadService.js');
    const advanceRead = readSoa('advanceLedgerReadService.js');
    expect(debtRead).to.not.include('debtLedgerCommandToEnvShim');
    expect(advanceRead).to.not.include('advanceLedgerCommandToEnvShim');
    expect(debtRead).to.include('debtReadChildName(deps)');
  });

  it('activity embedded factory uses command not raw env bag (SOA-16 coexistence)', () => {
    const src = readSoa('advanceLedgerOrchestratorService.js');
    expect(src).to.include('advanceLedgerCommandFromEnv');
    expect(src).to.match(/createAdvanceOrchestratorForActivityEmbedded[\s\S]*command:\s*advanceLedgerCommandFromEnv/);
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });

  it('debt summary via structured command object smoke (t07 / F-COV-01)', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa17-cmd',
      type: 'create',
      amount: '100',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const result = await runDebtLedgerOpFromCommand({
      command: emptyDebtCommand({ op: 'summary' }),
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(result.op).to.equal('summary');
    expect(result.child).to.equal('tristan');
  });
});