'use strict';

/**
 * MHARD-01 Soft≠Live — Phase A/B wire + read-only carve-out Soft (AC-H01…H03).
 * Soft unit ≠ invent Live Pass / REQ-15 Done / Phase 4 Done Soft alone.
 */

process.env.CAPYBARA_LAZY_CONFIG = '1';

const { expect } = require('chai');
const {
  FAMILY_MCP_TOOLS,
  getFamilyMcpTool,
} = require('../../host/mcp/toolRegistry');
const {
  executeFamilyAction,
  actionNeedsConfirmToken,
  buildPhaseAPreview,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const { createCapybaraMcpServer } = require('../../host/mcp/mcpHttp');
const { createAuthRuntime } = require('../../host/authHttp');
const { MembershipStore } = require('../../packages/core/src/membership');
const {
  BearerSessionStore,
  issueBearerSession,
} = require('../../packages/core/src/auth');
const { buildConfigFromEnv } = require('../../packages/core/src/config/build');
const {
  ConfirmTokenStore,
  DEFAULT_TTL_MS,
} = require('../../host/mcp/confirmTokenStore');

const FIXTURE_AUTH_ENV = {
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_SECRET_KEY: 'test-secret-key',
  CAPY_BEARER_SECRET: 'test-bearer-signing-secret',
};

const FIXTURE_CAPY_ENV = {
  CAPY_RPC_URL: 'http://127.0.0.1:8545',
  CAPY_CHAIN_ID: '31337',
  CAPY_MODE: 'mock',
  CAPY_TOKEN_ADDRESS: '0x1111111111111111111111111111111111111111',
  PARENT_ADDRESS: '0x2222222222222222222222222222222222222222',
  PARENT_PRIVATE_KEY: '0x' + 'c'.repeat(64),
  CAPY_DAILY_TRISTAN: '5',
  CAPY_DAILY_BASTIAN: '5',
  TRISTAN_ADDRESS: '0x3333333333333333333333333333333333333333',
  TRISTAN_PRIVATE_KEY: '0x' + 'a'.repeat(64),
  BASTIAN_ADDRESS: '0x4444444444444444444444444444444444444444',
  BASTIAN_PRIVATE_KEY: '0x' + 'b'.repeat(64),
};

function stubRouter(mode = 'mock') {
  const config = buildConfigFromEnv({
    ...FIXTURE_CAPY_ENV,
    CAPY_MODE: mode,
  });
  return {
    config,
    logger: {
      section() {},
      info() {},
      warn() {},
      error() {},
      success() {},
      debug() {},
    },
    walletRegistry: {
      listKnownWallets: () => ['tristan', 'bastian', 'parent'],
    },
    capyToken: {
      getSymbol: async () => 'CAPY',
      transfer() {
        throw new Error('on-chain transfer must not run Soft MHARD-01 unit');
      },
    },
  };
}

function schemaHasConfirmToken(inputSchema) {
  return Boolean(
    inputSchema &&
      Object.prototype.hasOwnProperty.call(inputSchema, 'confirm_token'),
  );
}

describe('MHARD-01 confirm wire + read-only carve-out Soft≠Live', () => {
  /** @type {ConfirmTokenStore} */
  let store;

  beforeEach(() => {
    store = new ConfirmTokenStore({ ttlMs: DEFAULT_TTL_MS });
  });

  afterEach(() => {
    resetSharedRouterForTests();
    store.clear();
  });

  it('t01 Soft: carve-out debtOp/advanceOp Soft (AC-H03 Q1)', () => {
    expect(
      actionNeedsConfirmToken(
        { action: 6, debtOp: 'summary' },
        'mock',
      ),
    ).to.equal(false);
    expect(
      actionNeedsConfirmToken({ action: 6, debtOp: 'show' }, 'mock'),
    ).to.equal(false);
    expect(
      actionNeedsConfirmToken({ action: 6, debtOp: 'create' }, 'mock'),
    ).to.equal(true);
    expect(
      actionNeedsConfirmToken({ action: 6, debtOp: 'forgive' }, 'mock'),
    ).to.equal(true);
    expect(
      actionNeedsConfirmToken(
        { action: 7, advanceOp: 'summary' },
        'mock',
      ),
    ).to.equal(false);
    expect(
      actionNeedsConfirmToken({ action: 7, advanceOp: 'show' }, 'mock'),
    ).to.equal(false);
    expect(
      actionNeedsConfirmToken({ action: 7, advanceOp: 'issue' }, 'mock'),
    ).to.equal(true);
    // Soft money Soft Present MCP-05 Soft
    expect(actionNeedsConfirmToken(2, 'mock')).to.equal(true);
    expect(actionNeedsConfirmToken(3, 'mock')).to.equal(true);
    expect(actionNeedsConfirmToken(4, 'mock')).to.equal(false);
    expect(actionNeedsConfirmToken(4, 'gfl_reality')).to.equal(true);
  });

  it('t02 Soft: Phase A preview U2 trim Soft · no isolatedEnv Soft (AC-H01 U2)', async () => {
    const router = stubRouter('mock');
    const phaseA = await executeFamilyAction({
      toolId: 'debt.create',
      args: {
        wallet: 'tristan',
        amount: '10',
        reason: 'soft',
        actorMembershipId: 'm-mhard01',
      },
      router,
      confirmTokenStore: store,
    });
    expect(phaseA.needs_confirm).to.equal(true);
    expect(phaseA.confirm_token).to.be.a('string').and.have.length.above(8);
    expect(phaseA.preview).to.include.keys(
      'toolId',
      'action',
      'previewHash',
      'argsLite',
    );
    expect(phaseA.preview).to.not.have.property('isolatedEnv');
    expect(phaseA.preview.argsLite).to.include({
      wallet: 'tristan',
      debtOp: 'create',
      amount: '10',
    });
    const lite = buildPhaseAPreview(
      getFamilyMcpTool('debt.create'),
      { CAPYBARA_WALLET: 'tristan', CAPYBARA_AMOUNT: '10' },
      'hash',
    );
    expect(lite).to.not.have.property('isolatedEnv');
  });

  it('t03 Soft: mutating schemas declare confirm_token Soft · read-only omit Soft (AC-H02 Q3)', () => {
    const mutate = [
      'debt.create',
      'debt.forgive',
      'advance.issue',
      'payout.daily',
      'pool.charge',
      'activity.validate_payout',
    ];
    const readonly = [
      'debt.summary',
      'debt.show',
      'advance.summary',
      'advance.show',
      'family.check',
      'capy.sweep',
    ];
    for (const name of mutate) {
      const tool = getFamilyMcpTool(name);
      expect(tool, name).to.be.ok;
      expect(schemaHasConfirmToken(tool.inputSchema), name).to.equal(true);
    }
    for (const name of readonly) {
      const tool = getFamilyMcpTool(name);
      expect(tool, name).to.be.ok;
      expect(schemaHasConfirmToken(tool.inputSchema), name).to.equal(false);
    }
    expect(FAMILY_MCP_TOOLS.length).to.be.above(10);
  });

  it('t04 Soft: read-only without token → result Present Soft (AC-H03)', async () => {
    const router = stubRouter('mock');
    const debtSummary = await executeFamilyAction({
      toolId: 'debt.summary',
      args: { wallet: 'tristan', actorMembershipId: 'm-mhard01' },
      router,
      confirmTokenStore: store,
      executeHook: async () => ({ soft: true, op: 'debt.summary' }),
    });
    expect(debtSummary.needs_confirm).to.equal(undefined);
    expect(debtSummary.result).to.deep.equal({
      soft: true,
      op: 'debt.summary',
    });

    const advanceShow = await executeFamilyAction({
      toolId: 'advance.show',
      args: {
        wallet: 'tristan',
        advanceId: 'adv-1',
        actorMembershipId: 'm-mhard01',
      },
      router,
      confirmTokenStore: store,
      executeHook: async () => ({ soft: true, op: 'advance.show' }),
    });
    expect(advanceShow.needs_confirm).to.equal(undefined);
    expect(advanceShow.result).to.deep.equal({
      soft: true,
      op: 'advance.show',
    });
  });

  it('t05 Soft: Phase B mutate Soft + mcpHttp Phase A top-level Soft (AC-H01 · AC-H02)', async () => {
    const router = stubRouter('mock');
    const phaseA = await executeFamilyAction({
      toolId: 'debt.forgive',
      args: {
        wallet: 'tristan',
        debtId: 'd-1',
        reason: 'soft',
        actorMembershipId: 'm-mhard01',
      },
      router,
      confirmTokenStore: store,
    });
    expect(phaseA.needs_confirm).to.equal(true);

    const phaseB = await executeFamilyAction({
      toolId: 'debt.forgive',
      args: {
        wallet: 'tristan',
        debtId: 'd-1',
        reason: 'soft',
        actorMembershipId: 'm-mhard01',
        confirm_token: phaseA.confirm_token,
      },
      router,
      confirmTokenStore: store,
      executeHook: async () => ({ soft: true, forgiven: true }),
    });
    expect(phaseB.needs_confirm).to.equal(undefined);
    expect(phaseB.confirmed).to.equal(true);
    expect(phaseB.result).to.deep.equal({ soft: true, forgiven: true });

    // Soft mcpHttp Phase A wire Soft
    const membership = new MembershipStore();
    membership.createFamily({ id: 'fam-mhard01' });
    const parent = membership.addMembership({
      id: 'm-parent-mhard01',
      familyId: 'fam-mhard01',
      role: 'parent',
      address: '0xparentmhard010000000000000000000000001',
      userId: 'user-parent-mhard01',
    });
    const sessions = new BearerSessionStore();
    const nowMs = 1_700_000_100_000;
    const fixtureConfig = {
      supabaseUrl: FIXTURE_AUTH_ENV.SUPABASE_URL,
      supabaseKey: FIXTURE_AUTH_ENV.SUPABASE_SECRET_KEY,
      bearerSecret: FIXTURE_AUTH_ENV.CAPY_BEARER_SECRET,
    };
    const session = issueBearerSession(
      sessions,
      { userId: parent.userId, address: parent.address },
      fixtureConfig,
      { nowMs, ttlMs: 120_000 },
    );
    const runtime = createAuthRuntime(FIXTURE_AUTH_ENV, {
      membershipStore: membership,
      sessionStore: sessions,
      nowMs,
    });
    const req = { headers: { authorization: `Bearer ${session.token}` } };
    const server = createCapybaraMcpServer({
      req,
      runtime,
      router,
      confirmTokenStore: store,
    });
    // Soft: inject store via executeFamilyAction path Soft — mcpHttp uses default store;
    // Soft Phase A still exposes fields Soft via defaultConfirmTokenStore Soft.
    const handler = server._registeredTools['debt.create'].handler;
    const httpPhaseA = await handler({
      familyId: 'fam-mhard01',
      wallet: 'tristan',
      amount: '5',
      reason: 'wire',
      actorMembershipId: parent.id,
    });
    expect(httpPhaseA.isError).to.not.equal(true);
    const body = JSON.parse(httpPhaseA.content[0].text);
    expect(body.needs_confirm).to.equal(true);
    expect(body.confirm_token).to.be.a('string').and.have.length.above(8);
    expect(body.preview).to.include.keys(
      'toolId',
      'action',
      'previewHash',
      'argsLite',
    );
    expect(body.preview).to.not.have.property('isolatedEnv');
    expect(body.invoke.result).to.equal(null);
  });
});
