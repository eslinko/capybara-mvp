'use strict';

/**
 * SOA-22 — FromEnv CAPYBARA_DEBT_* sanction/fine/operation keys Soft≠Live.
 */

const { expect } = require('chai');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  debtLedgerCommandFromEnv,
  debtLedgerCommandToEnvShim,
} = require('../../packages/core/src/soa/debtLedgerCommand');
const {
  runDebtLedgerMutateFromCommand,
} = require('../../packages/core/src/soa/debtLedgerOrchestratorFromCommand');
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
    operationId: '',
    comment: '',
    ...overrides,
  };
}

describe('SOA-22 FromEnv DEBT_* keys Soft≠Live', () => {
  it('maps CAPYBARA_DEBT_SANCTION_TYPE and CAPYBARA_DEBT_DATES onto command', () => {
    const command = debtLedgerCommandFromEnv({
      CAPYBARA_WALLET: 'tristan',
      CAPYBARA_DEBT_SANCTION_TYPE: 'gadget',
      CAPYBARA_DEBT_DATES: '2026-01-01',
    });
    expect(command.sanctionType).to.equal('gadget');
    expect(command.sanctionDates).to.equal('2026-01-01');
  });

  it('maps CAPYBARA_DEBT_FINE_ID / CAPYBARA_DEBT_SANCTION_ID / CAPYBARA_DEBT_OPERATION_ID', () => {
    const command = debtLedgerCommandFromEnv({
      CAPYBARA_DEBT_FINE_ID: 'fine-1',
      CAPYBARA_DEBT_SANCTION_ID: 'san-1',
      CAPYBARA_DEBT_OPERATION_ID: 'op-1',
    });
    expect(command.fineId).to.equal('fine-1');
    expect(command.sanctionId).to.equal('san-1');
    expect(command.operationId).to.equal('op-1');
  });

  it('falls back to legacy SANCTION_/FINE_ keys when DEBT_ keys are empty', () => {
    const command = debtLedgerCommandFromEnv({
      CAPYBARA_SANCTION_TYPE: 'legacy-gadget',
      CAPYBARA_SANCTION_DATES: 'legacy-dates',
      CAPYBARA_FINE_ID: 'legacy-fine',
      CAPYBARA_SANCTION_ID: 'legacy-san',
    });
    expect(command.sanctionType).to.equal('legacy-gadget');
    expect(command.sanctionDates).to.equal('legacy-dates');
    expect(command.fineId).to.equal('legacy-fine');
    expect(command.sanctionId).to.equal('legacy-san');
  });

  it('prefers DEBT_ keys over legacy when both are set', () => {
    const command = debtLedgerCommandFromEnv({
      CAPYBARA_DEBT_SANCTION_TYPE: 'debt-gadget',
      CAPYBARA_SANCTION_TYPE: 'legacy-gadget',
    });
    expect(command.sanctionType).to.equal('debt-gadget');
  });

  it('shim exports CAPYBARA_DEBT_OPERATION_ID from command.operationId', () => {
    const shim = debtLedgerCommandToEnvShim({
      operationId: 'op-shim',
      sanctionType: 'gadget',
    });
    expect(shim.CAPYBARA_DEBT_OPERATION_ID).to.equal('op-shim');
    expect(shim.CAPYBARA_SANCTION_TYPE).to.equal('gadget');
  });

  it('command-only reconcile uses command.operationId when _transportEnv is null', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa22',
      type: 'create',
      amount: '100',
      journalStore: store,
    });
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa22',
      type: 'repay-settled',
      amount: '10',
      operationId: 'op-soa22-cmd',
      txHash: '0xsoa22',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    const result = await runDebtLedgerMutateFromCommand({
      command: emptyDebtCommand({
        op: 'reconcile',
        debtId: 'd-soa22',
        operationId: 'op-soa22-cmd',
      }),
      router,
      journalStore: store,
      decimals: 18,
      debtOp: 'reconcile',
    });
    expect(result.op).to.equal('reconcile');
    expect(result.operationId).to.equal('op-soa22-cmd');
    expect(result.idempotent).to.equal(true);
  });

  it('command-only reconcile still requires operationId (not false pass from null transport)', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'd-soa22-miss',
      type: 'create',
      amount: '50',
      journalStore: store,
    });
    const router = mockRouter();
    router.journalStore = store;
    try {
      await runDebtLedgerMutateFromCommand({
        command: emptyDebtCommand({
          op: 'reconcile',
          debtId: 'd-soa22-miss',
          operationId: '',
        }),
        router,
        journalStore: store,
        decimals: 18,
        debtOp: 'reconcile',
      });
      expect.fail('should throw');
    } catch (error) {
      expect(error.message).to.match(/CAPYBARA_DEBT_OPERATION_ID is required/);
    }
  });

  it('env-ctor reconcile path still reads CAPYBARA_DEBT_OPERATION_ID from transport bag', () => {
    const command = debtLedgerCommandFromEnv({
      CAPYBARA_DEBT_OP: 'reconcile',
      CAPYBARA_DEBT_ID: 'd-env',
      CAPYBARA_DEBT_OPERATION_ID: 'op-env',
    });
    expect(command.operationId).to.equal('op-env');
  });

  it('Soft honesty locks ≠ Live Pass / REQ-21 Accept (AC trace)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });
});