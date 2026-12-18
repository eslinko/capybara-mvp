'use strict';

/**
 * MHARD-07 Soft≠Live — debt.summary limits read fail-soft; mutate stay fail-closed.
 */

const path = require('path');
const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  executeDebtAdvanceReadFromEnv,
  executeDebtAdvanceMutateFromEnv,
  DEBT_SUMMARY_CONTRACT,
  DEBT_CREATE_CONTRACT,
} = require('../../packages/core/src/soa');

const ROOT = path.join(__dirname, '../..');
const HOST_MANUAL = path.join(ROOT, 'docs/manuals/MCP-RAILWAY-HOST.md');
const ARCH03 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md',
);
const READ_SERVICE = path.join(
  ROOT,
  'packages/core/src/soa/debtLedgerReadService.js',
);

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

async function seedDebt(store) {
  await appendDebtEvent({
    child: 'tristan',
    scope: SCOPE,
    debtId: 'd-mhard07',
    type: 'create',
    amount: '100',
    journalStore: store,
  });
}

describe('MHARD-07 debt.summary limits read fail-soft Soft≠Live', () => {
  it('t02 Soft: debt.summary ok without limits file (AC-H07-02)', async () => {
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    const missingLimits = path.join(
      os.tmpdir(),
      `capy-mhard07-missing-limits-${Date.now()}.json`,
    );
    const out = await executeDebtAdvanceReadFromEnv({
      toolId: DEBT_SUMMARY_CONTRACT,
      baseEnv: {
        CAPY_MODE: 'mock',
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_OP: 'summary',
      },
      router,
      journalStore: store,
      limitsPath: missingLimits,
      decimals: 18,
    });
    expect(out.toolId).to.equal('debt.summary');
    expect(out.ledger.ok).to.equal(true);
    expect(out.ledger.op).to.equal('summary');
    expect(out.ledger.debts).to.have.length(1);
    expect(out.ledger.debts[0].debtId).to.equal('d-mhard07');
    expect(out.ledger.gadgets).to.be.an('array');
    expect(out.ledger.gadgetHistory).to.be.an('array');
  });

  it('t03 Soft: debt.create still EDEBT_LIMITS without limits (AC-H07-03)', async () => {
    const store = new MemoryJournalStore();
    const router = mockRouter();
    router.journalStore = store;
    const missingLimits = path.join(
      os.tmpdir(),
      `capy-mhard07-mutate-missing-${Date.now()}.json`,
    );
    try {
      await executeDebtAdvanceMutateFromEnv({
        toolId: DEBT_CREATE_CONTRACT,
        baseEnv: {
          CAPY_MODE: 'mock',
          CAPYBARA_WALLET: 'tristan',
          CAPYBARA_DEBT_ID: 'd-mhard07-mutate',
          CAPYBARA_DEBT_AMOUNT: '5',
          CAPYBARA_DEBT_REASON: 'mhard07-fail-closed-soft',
        },
        router,
        journalStore: store,
        limitsPath: missingLimits,
        confirmFn: async () => 'да',
        isTty: true,
      });
      expect.fail('debt.create must fail-closed without limits');
    } catch (error) {
      expect(error.code).to.equal('EDEBT_LIMITS');
    }
  });

  it('t01+t04 Soft: inventory sources + manual fail-soft honesty (AC-H07-01/04)', async () => {
    const readSrc = await fs.readFile(READ_SERVICE, 'utf8');
    expect(readSrc).to.match(/EDEBT_LIMITS/);
    expect(readSrc).to.match(/FAILSOFT_GADGET_MINUTES|fail-soft/i);

    const inventory = path.join(
      ROOT,
      'docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t01-inventory-summary-vs-mutate-loaders/summary-vs-mutate-limits-inventory-soft.md',
    );
    expect(await fs.stat(inventory).then(() => true).catch(() => false)).to.equal(
      true,
    );

    const manual = await fs.readFile(HOST_MANUAL, 'utf8');
    expect(manual).to.match(/debt\.summary.*fail-soft|fail-soft.*debt\.summary/i);
    expect(manual).to.match(/≠ invent Live limits Pass/);

    const arch = await fs.readFile(ARCH03, 'utf8');
    expect(arch).to.match(/MHARD-07/);
  });
});