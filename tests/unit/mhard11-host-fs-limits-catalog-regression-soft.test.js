'use strict';

/**
 * MHARD-11 Soft≠Live — default-path host FS limits/catalog regression (not injected tmp limits only).
 */

const path = require('path');
const { expect } = require('chai');
const fs = require('fs/promises');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const { WORKING_LIMITS_PATH, EXAMPLE_LIMITS_PATH } = require('../../packages/core/src/debt/debtLimits');
const { loadFamilyCatalog } = require('../../packages/core/src/family-catalog/load');
const {
  executeDebtAdvanceReadFromEnv,
  executeDebtAdvanceMutateFromEnv,
  DEBT_SUMMARY_CONTRACT,
  DEBT_CREATE_CONTRACT,
  DEBT_SANCTION_ADD_CONTRACT,
} = require('../../packages/core/src/soa');
const { runDebtSummaryRead } = require('../../packages/core/src/soa/debtLedgerReadService');
const {
  createIsolatedHostFsRoot,
  DEFAULT_LIMITS_REL,
  DEFAULT_CATALOG_REL,
} = require('./helpers/mhard11-isolated-host-fs-soft');

const ROOT = path.join(__dirname, '../..');
const ACTION_INVOKER = path.join(ROOT, 'host/mcp/actionInvoker.js');
const ORCH_SERVICE = path.join(ROOT, 'packages/core/src/soa/debtLedgerOrchestratorService.js');
const ARCH04 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md',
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

async function seedDebt(store, debtId = 'd-mhard11') {
  await appendDebtEvent({
    child: 'tristan',
    scope: SCOPE,
    debtId,
    type: 'create',
    amount: '100',
    journalStore: store,
  });
}

describe('MHARD-11 host FS limits/catalog regression Soft≠Live', () => {
  it('t01 Soft: isolated root mirrors default WORKING_LIMITS_PATH layout · limits Absent (AC-H11-01)', async () => {
    const host = await createIsolatedHostFsRoot();
    try {
      expect(host.workingLimitsPath).to.equal(path.join(host.root, DEFAULT_LIMITS_REL));
      expect(host.defaultCatalogPath).to.equal(path.join(host.root, DEFAULT_CATALOG_REL));
      expect(WORKING_LIMITS_PATH.endsWith(DEFAULT_LIMITS_REL)).to.equal(true);
      await expect(fs.stat(host.workingLimitsPath)).to.be.rejected;
      await expect(fs.stat(host.defaultCatalogPath)).to.be.rejected;
    } finally {
      await host.cleanup();
    }
  });

  it('t02 Soft: debt.summary ok via executeDebtAdvanceReadFromEnv on default-shaped missing limits (AC-H11-02)', async () => {
    const host = await createIsolatedHostFsRoot();
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    try {
      const out = await executeDebtAdvanceReadFromEnv({
        toolId: DEBT_SUMMARY_CONTRACT,
        baseEnv: {
          CAPY_MODE: 'mock',
          CAPYBARA_WALLET: 'tristan',
          CAPYBARA_DEBT_OP: 'summary',
        },
        router,
        journalStore: store,
        limitsPath: host.workingLimitsPath,
        decimals: 18,
      });
      expect(out.toolId).to.equal('debt.summary');
      expect(out.ledger.ok).to.equal(true);
      expect(out.ledger.gadgets).to.be.an('array');
    } finally {
      await host.cleanup();
    }
  });

  it('t02b Soft: runDebtSummaryRead ok when limitsPath omitted and host WORKING_LIMITS_PATH absent', async function hostDefaultMissing() {
    let hadWorking = false;
    try {
      await fs.stat(WORKING_LIMITS_PATH);
      hadWorking = true;
    } catch {
      hadWorking = false;
    }
    if (hadWorking) {
      this.skip();
    }
    const store = new MemoryJournalStore();
    await seedDebt(store, 'd-mhard11-default');
    const router = mockRouter();
    router.journalStore = store;
    const ledger = await runDebtSummaryRead({
      env: { CAPY_MODE: 'mock', CAPYBARA_WALLET: 'tristan' },
      router,
      journalStore: store,
      decimals: 18,
    });
    expect(ledger.ok).to.equal(true);
    expect(ledger.op).to.equal('summary');
  });

  it('t03 Soft: debt.create EDEBT_LIMITS on default-shaped missing limits (AC-H11-03)', async () => {
    const host = await createIsolatedHostFsRoot();
    const store = new MemoryJournalStore();
    const router = mockRouter();
    router.journalStore = store;
    try {
      await executeDebtAdvanceMutateFromEnv({
        toolId: DEBT_CREATE_CONTRACT,
        baseEnv: {
          CAPY_MODE: 'mock',
          CAPYBARA_WALLET: 'tristan',
          CAPYBARA_DEBT_ID: 'd-mhard11-create',
          CAPYBARA_DEBT_AMOUNT: '5',
          CAPYBARA_DEBT_REASON: 'mhard11-fail-closed-soft',
        },
        router,
        journalStore: store,
        limitsPath: host.workingLimitsPath,
        confirmFn: async () => 'да',
        isTty: true,
      });
      expect.fail('debt.create must fail-closed without limits');
    } catch (error) {
      expect(error.code).to.equal('EDEBT_LIMITS');
    } finally {
      await host.cleanup();
    }
  });

  it('t03 Soft: debt.sanction_add EDEBT_LIMITS without limits (AC-H11-04 extra mutate)', async () => {
    const host = await createIsolatedHostFsRoot();
    const store = new MemoryJournalStore();
    await seedDebt(store);
    const router = mockRouter();
    router.journalStore = store;
    try {
      await executeDebtAdvanceMutateFromEnv({
        toolId: DEBT_SANCTION_ADD_CONTRACT,
        baseEnv: {
          CAPY_MODE: 'mock',
          CAPYBARA_WALLET: 'tristan',
          CAPYBARA_DEBT_ID: 'd-mhard11',
          CAPYBARA_SANCTION_TYPE: 'block-new-debts',
          CAPYBARA_DEBT_SANCTION_TYPE: 'block-new-debts',
          CAPYBARA_DEBT_REASON: 'mhard11-sanction-fail-closed',
        },
        router,
        journalStore: store,
        limitsPath: host.workingLimitsPath,
        confirmFn: async () => 'да',
        isTty: true,
      });
      expect.fail('debt.sanction_add must fail-closed without limits');
    } catch (error) {
      expect(error.code).to.equal('EDEBT_LIMITS');
    } finally {
      await host.cleanup();
    }
  });

  it('t04 Soft: default catalog path Absent → cannot-read (AC-H11-05)', async () => {
    const host = await createIsolatedHostFsRoot();
    try {
      expect(() => loadFamilyCatalog(host.defaultCatalogPath)).to.throw(
        /family-catalog: cannot read/,
      );
    } finally {
      await host.cleanup();
    }
  });

  it('t04 Soft: limits Present at default-shaped path → debt.create not ENOENT (AC-H11-05)', async () => {
    const host = await createIsolatedHostFsRoot();
    const example = await fs.readFile(EXAMPLE_LIMITS_PATH, 'utf8');
    await fs.writeFile(host.workingLimitsPath, example, 'utf8');
    const store = new MemoryJournalStore();
    const router = mockRouter();
    router.journalStore = store;
    try {
      await executeDebtAdvanceMutateFromEnv({
        toolId: DEBT_CREATE_CONTRACT,
        baseEnv: {
          CAPY_MODE: 'mock',
          CAPYBARA_WALLET: 'tristan',
          CAPYBARA_DEBT_ID: 'd-mhard11-with-limits',
          CAPYBARA_DEBT_AMOUNT: '5',
          CAPYBARA_DEBT_REASON: 'mhard11-limits-present',
        },
        router,
        journalStore: store,
        limitsPath: host.workingLimitsPath,
        confirmFn: async () => 'да',
        isTty: true,
      });
      expect.fail('debt.create may fail for business rules but not ENOENT limits path');
    } catch (error) {
      expect(error.code).to.not.equal('ENOENT');
      expect(error.code).to.not.equal('EDEBT_LIMITS');
    } finally {
      await host.cleanup();
    }
  });

  it('t05 Soft: MCP read chain → runDebtSummaryRead · orchestrator.summary not MCP path (AC-H11-06)', async () => {
    const invokerSrc = await fs.readFile(ACTION_INVOKER, 'utf8');
    const orchSrc = await fs.readFile(ORCH_SERVICE, 'utf8');
    const arch = await fs.readFile(ARCH04, 'utf8');

    expect(invokerSrc).to.match(/executeDebtAdvanceReadFromEnv/);
    expect(invokerSrc).to.not.match(/orchestrator\.summary\(|DebtLedgerOrchestrator\.prototype\.summary/);
    expect(orchSrc).to.match(/async summary\(\)/);
    expect(orchSrc).to.match(/loadDebtLimitsFile/);
    expect(arch).to.match(/runDebtSummaryRead/);
    expect(arch).to.match(/MHARD-11/);
    expect(arch).to.match(/mhard11-host-fs-limits-catalog-regression-soft\.test\.js/);
    expect(arch).to.match(/REQ-15 Accept/);
  });
});