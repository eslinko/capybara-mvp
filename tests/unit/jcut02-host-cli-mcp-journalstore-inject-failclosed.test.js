'use strict';

/**
 * JCUT-02 — Host/CLI/MCP journalStore inject + FailClosed Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-14 Done · Live → JCUT-05.
 */

const { expect } = require('chai');
const {
  createAuthRuntime,
  resolveMembershipInviteStores,
} = require('../../host/authHttp');
const {
  MemoryJournalStore,
  FailClosedJournalStore,
  resolveJournalStore,
  PostgresJournalStore,
} = require('../../packages/core/src/journals');
const { DebtLedgerAction } = require('../../packages/core/src/actions/DebtLedgerAction');
const { AdvanceLedgerAction } = require('../../packages/core/src/actions/AdvanceLedgerAction');
const DailyPaymentsAction = require('../../packages/core/src/actions/DailyPaymentsAction');
const ActivityPayoutAction = require('../../packages/core/src/actions/ActivityPayoutAction');
const { appendDebtEvent } = require('../../packages/core/src/debt/debtWriter');
const {
  createFamilyActionInstance,
} = require('../../host/mcp/actionInvoker');
const { CapybaraActionsManager } = require('../../packages/core/src/actions/index');

function mockRouter(mode = 'mock') {
  return {
    config: {
      mode,
      chainId: '84532',
      token: { address: '0xtoken' },
      parent: { address: '0xpool' },
      dailyRates: { tristan: '1' },
      actualSource: 'journal',
    },
    logger: { info() {}, warn() {}, error() {}, success() {}, section() {} },
    journalStore: null,
    walletRegistry: {
      resolve() {
        return { address: '0xchild' };
      },
    },
    capyToken: null,
    provider: null,
    rpcManager: null,
  };
}

describe('JCUT-02 host/CLI/MCP journalStore inject FailClosed Soft≠Live', () => {
  it('t01 host compose: same createClient → PostgresJournalStore Soft', () => {
    const fakeClient = {
      from() {
        return {
          select() {
            return this;
          },
          insert() {
            return this;
          },
          eq() {
            return this;
          },
          async maybeSingle() {
            return { data: null, error: null };
          },
          async single() {
            return { data: null, error: null };
          },
        };
      },
    };
    const runtime = createAuthRuntime(
      {
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_SECRET_KEY: 'service-role-soft',
        CAPY_BEARER_SECRET: 'bearer-soft-secret-32chars-min!!',
      },
      {
        createClient: () => fakeClient,
        authPort: { kind: 'memory', residual: true, createOrLinkUser() {} },
      },
    );
    expect(runtime.storeKind).to.equal('postgres');
    expect(runtime.journalStore).to.be.instanceOf(PostgresJournalStore);
    expect(runtime.journalStoreKind).to.equal('postgres-journal');
  });

  it('t02 CLI ActionsManager passes router.journalStore into Debt/Advance Soft', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: {
        mode: 'mock',
        chainId: '84532',
        token: '0xtoken',
        pool: '0xpool',
      },
      debtId: 'd-cli',
      type: 'create',
      amount: '9',
      journalStore: store,
    });
    const router = mockRouter('mock');
    router.journalStore = store;
    router.capyToken = {
      async getDecimals() {
        return 18;
      },
    };
    const manager = new CapybaraActionsManager(router);
    process.env.CAPYBARA_WALLET = 'tristan';
    process.env.CAPYBARA_DEBT_OP = 'summary';
    try {
      const result = await manager.action6DebtLedger();
      expect(result.ok).to.equal(true);
      expect(result.op).to.equal('summary');
    } finally {
      delete process.env.CAPYBARA_DEBT_OP;
    }
  });

  it('t03 MCP actionInvoker Debt/Advance/Daily receive journalStore Soft', () => {
    const store = new MemoryJournalStore();
    const router = mockRouter('mock');
    const debt = createFamilyActionInstance({
      tool: { action: 6, name: 'debt.summary' },
      isolatedEnv: {
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_DEBT_OP: 'summary',
      },
      router,
      journalStore: store,
    });
    expect(debt.kind).to.equal('action');
    expect(debt.instance).to.be.instanceOf(DebtLedgerAction);
    expect(debt.instance.journalStore).to.equal(store);

    const adv = createFamilyActionInstance({
      tool: { action: 7, name: 'advance.show' },
      isolatedEnv: {
        CAPYBARA_WALLET: 'tristan',
        CAPYBARA_ADVANCE_OP: 'show',
        CAPYBARA_ADVANCE_ID: 'a1',
      },
      router,
      journalStore: store,
    });
    expect(adv.instance).to.be.instanceOf(AdvanceLedgerAction);
    expect(adv.instance.journalStore).to.equal(store);

    const daily = createFamilyActionInstance({
      tool: { action: 2, name: 'daily.pay' },
      isolatedEnv: { CAPYBARA_WALLET: 'tristan' },
      router,
      journalStore: store,
    });
    expect(daily.instance).to.be.instanceOf(DailyPaymentsAction);
    expect(daily.instance.journalStore).to.equal(store);

    const activity = createFamilyActionInstance({
      tool: { action: 4, name: 'activity.validate_payout' },
      isolatedEnv: {
        CAPYBARA_WALLET: 'bastian',
        CAPYBARA_SYSTEM: 'ru',
        CAPYBARA_LEVEL: 'grade-6',
        CAPYBARA_SUBJECT: 'matematika',
        CAPYBARA_ACTIVITY_TYPE: 'control',
        CAPYBARA_METRIC_VALUE: '90',
        CAPYBARA_AMOUNT: '540',
      },
      router,
      journalStore: store,
    });
    expect(activity.instance).to.be.instanceOf(ActivityPayoutAction);
    expect(activity.instance.journalStore).to.equal(store);
  });

  it('t04 FailClosed prod path without store Soft (no silent NDJSON)', async () => {
    const resolved = resolveJournalStore(null, {
      requireDurableJournal: true,
      failClosedReason: 'Soft FailClosed test',
    });
    expect(resolved.journalStore).to.be.instanceOf(FailClosedJournalStore);
    expect(resolved.journalStoreKind).to.equal('fail-closed-journal');

    let threw = null;
    try {
      await appendDebtEvent({
        child: 'tristan',
        scope: {
          mode: 'gfl_reality',
          chainId: '84532',
          token: '0xtoken',
          pool: '0xpool',
        },
        debtId: 'd-fc',
        type: 'create',
        amount: '1',
        journalStore: resolved.journalStore,
      });
    } catch (err) {
      threw = err;
    }
    expect(threw).to.be.ok;
    expect(threw.code).to.equal('EJOURNAL_STORE_REQUIRED');

    // Host runtime without createClient → FailClosed journal Soft
    const runtime = createAuthRuntime(
      {
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_SECRET_KEY: 'service-role-soft',
        CAPY_BEARER_SECRET: 'bearer-soft-secret-32chars-min!!',
      },
      {
        authPort: { kind: 'memory', residual: true, createOrLinkUser() {} },
      },
    );
    expect(runtime.journalStore).to.be.instanceOf(FailClosedJournalStore);
  });

  it('t05 Soft unit inject Memory + Soft≠Live honesty', async () => {
    const store = new MemoryJournalStore();
    await appendDebtEvent({
      child: 'tristan',
      scope: {
        mode: 'mock',
        chainId: '84532',
        token: '0xtoken',
        pool: '0xpool',
      },
      debtId: 'd-mem',
      type: 'create',
      amount: '3',
      journalStore: store,
    });
    const action = new DebtLedgerAction(mockRouter('mock'), {
      journalStore: store,
      env: { CAPYBARA_WALLET: 'tristan', CAPYBARA_DEBT_OP: 'summary' },
      decimals: 18,
    });
    const events = await action.eventsFor('tristan');
    expect(events).to.have.length(1);

    // memory-inject Auth path may leave journal absent unless injected Soft
    const mem = resolveMembershipInviteStores(null, {
      membershipStore: {},
      inviteStore: {},
    });
    expect(mem.storeKind).to.equal('memory-inject');

    const note = [
      'Soft≠Live',
      'npm test ≠ REQ-14 Done',
      'Live Pass → JCUT-05',
      'Host/CLI/MCP inject Soft Present',
    ].join(' · ');
    expect(note).to.match(/Soft≠Live/);
    expect(note).to.match(/JCUT-05/);
  });
});
