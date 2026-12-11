'use strict';

/**
 * LPOST-07 — writes §4 only · no ndjson without store Soft≠Live.
 */

const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const { expect } = require('chai');
const {
  MemoryLedgerMigrateStore,
  writeDebtJournalPayload,
  FailClosedJournalStore,
} = require('../../packages/core/src/journals');
const { appendDueChange } = require('../../packages/core/src/debt/debtOverdue');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  appendTypedLedgerEntry,
  appendDailyPaymentsLog,
} = require('../../packages/core/src/daily-payments/ndjsonLogWriter');
const { DebtLedgerAction } = require('../../packages/core/src/actions/DebtLedgerAction');
const SweepToParentAction = require('../../packages/core/src/actions/SweepToParentAction');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const { LEDGER_FAMILY_SSOT } = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const TRISTAN = LEDGER_FAMILY_SSOT.children.tristan.address;
const SCOPE = {
  mode: 'mock',
  chainId: 'c',
  token: 't',
  pool: 'p',
};

/**
 * §4 writer store shared across appendDebt calls (Soft unit inject).
 */
function createSection4DebtJournalStore() {
  const migrateStore = new MemoryLedgerMigrateStore();
  /** @type {object[]} */
  const payloads = [];
  return {
    kind: 'lpost07-section4-test',
    migrateStore,
    async appendDebt(input) {
      payloads.push(input.payload);
      return writeDebtJournalPayload(migrateStore, input);
    },
    listDebtPayloads() {
      return payloads.map((p) => ({ ...p }));
    },
  };
}

describe('LPOST-07 writes new tables only Soft≠Live', () => {
  it('t01 AC-LPOST-07a set-due writes due_on + debt_event set_due without posting', async () => {
    const journalStore = createSection4DebtJournalStore();
    await writeDebtJournalPayload(journalStore.migrateStore, {
      mode: 'mock',
      id: 'evt-create',
      payload: {
        event_id: 'evt-create',
        debt_id: 'debt-1',
        child: 'tristan',
        type: 'create',
        amounts: { amount: '100', amount_unit: 'token_raw' },
        timestamps: { recorded_at: '2026-10-01T12:00:00.000Z' },
        scope: SCOPE,
      },
    });

    const written = await appendDueChange({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'debt-1',
      due: '2026-11-01',
      reason: 'test due',
      mode: 'mock',
      journalStore,
    });

    expect(written.event.type).to.equal('set-due');
    const debt = journalStore.migrateStore.debts.find((d) => d.id === 'debt-1');
    expect(debt?.due_on).to.equal('2026-11-01');
    const kinds = journalStore.migrateStore.debtEvents.map((e) => e.kind);
    expect(kinds).to.include('set_due');
    expect(journalStore.migrateStore.postings.length).to.equal(0);
    expect(written.filePath).to.include('debt_event');
  });

  it('t02 AC-LPOST-07b appendDueChange without store refuses and does not append debt file', async () => {
    const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'lpost07-'));
    const debtRoot = path.join(tmp, 'debt');
    try {
      let threw;
      try {
        await appendDueChange({
          child: 'tristan',
          scope: SCOPE,
          debtRoot,
          debtId: 'debt-x',
          due: '2026-11-01',
          reason: 'no store',
          mode: 'mock',
        });
      } catch (err) {
        threw = err;
      }
      expect(threw).to.exist;
      expect(threw.code).to.equal('EJOURNAL_STORE_REQUIRED');
      const files = await fs.readdir(debtRoot).catch(() => []);
      expect(files).to.deep.equal([]);
    } finally {
      await fs.rm(tmp, { recursive: true, force: true });
    }
  });

  it('t03 AC-LPOST-07b debtWriter without store throws EJOURNAL_STORE_REQUIRED', async () => {
    try {
      await appendDebtEvent({
        child: 'tristan',
        scope: SCOPE,
        debtId: 'd1',
        type: 'create',
        amount: '10',
        mode: 'mock',
      });
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }
  });

  it('t03 AC-LPOST-07b ndjson writers without store throw EJOURNAL_STORE_REQUIRED', async () => {
    try {
      await appendTypedLedgerEntry({
        wallet: 'tristan',
        mode: 'mock',
        entry: {
          type: 'charge',
          wallet: 'tristan',
          from: TRISTAN,
          amount: '1',
          timestamp: '2026-10-01T12:00:00.000Z',
          mode: 'mock',
        },
      });
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }

    try {
      await appendDailyPaymentsLog({
        wallet: 'tristan',
        mode: 'mock',
        breakdown: [
          {
            date: '2026-10-01',
            expected: 1n,
            actual: 1n,
            match: true,
            owed: 0n,
          },
        ],
      });
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }
  });

  it('t03 AC-LPOST-07b prepareJournal without store throws EJOURNAL_STORE_REQUIRED', async () => {
    const action = new DebtLedgerAction({
      env: { CAPYBARA_CHILD: 'tristan' },
      router: { capyToken: { getDecimals: async () => 8 } },
      journalStore: null,
    });
    try {
      await action.prepareJournal('tristan');
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }
  });

  it('t06 F-TEST-01 create debt then set-due via journalStore chain', async () => {
    const journalStore = createSection4DebtJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'debt-create-due',
      type: 'create',
      amount: '500',
      mode: 'mock',
      journalStore,
    });
    const dueWritten = await appendDueChange({
      child: 'tristan',
      scope: SCOPE,
      debtId: 'debt-create-due',
      due: '2026-12-15',
      reason: 'create with due',
      mode: 'mock',
      journalStore,
    });
    expect(dueWritten.event.type).to.equal('set-due');
    const debt = journalStore.migrateStore.debts.find((d) => d.id === 'debt-create-due');
    expect(debt?.due_on).to.equal('2026-12-15');
    const kinds = journalStore.migrateStore.debtEvents.map((e) => e.kind);
    expect(kinds).to.include('create');
    expect(kinds).to.include('set_due');
    expect(journalStore.migrateStore.postings.length).to.equal(0);
  });

  it('t06 F-COV-01 appendAdvanceEvent without store refuses', async () => {
    try {
      await appendAdvanceEvent({
        child: 'tristan',
        scope: SCOPE,
        advanceId: 'adv-1',
        type: 'issue',
        amount: '100',
        mode: 'mock',
      });
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }
  });

  it('t06 F-COV-01 sweep journal write without store refuses', async () => {
    const router = { journalStore: null, logger: { info() {}, section() {}, warn() {} } };
    const sweep = new SweepToParentAction(router, { walletName: 'tristan' });
    try {
      await sweep._writeSweepJournal({
        walletKey: 'tristan',
        childAddress: TRISTAN,
        parentAddress: '0xparent',
        amountRaw: 100n,
        txHash: '0xabc',
        block: 1,
        capyMode: 'mock',
        isMockMode: true,
      });
      expect.fail('expected throw');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_STORE_REQUIRED');
    }
  });

  it('t04 AC-LPOST-07c store path does not name legacy journal tables in writer seam', async () => {
    const writerSrc = await fs.readFile(
      path.join(
        __dirname,
        '../../packages/core/src/journals/ledgerWriterFromJournalPayload.js',
      ),
      'utf8',
    );
    expect(writerSrc).to.not.include('activity_journal_entries');
    expect(writerSrc).to.not.include('debt_journal_entries');
    expect(writerSrc).to.not.include('advance_journal_entries');
    expect(FailClosedJournalStore).to.be.a('function');
  });
});