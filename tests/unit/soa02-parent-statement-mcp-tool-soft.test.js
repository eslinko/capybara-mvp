'use strict';

/**
 * SOA-02 — parent statement.report Soft≠Live · no live PG.
 */

const { expect } = require('chai');
const {
  FAMILY_MCP_TOOLS,
  EXCLUDED_MCP_TOOL_NAMES,
  getFamilyMcpTool,
  mapArgsToCapybaraEnv,
  assertNoExcludedToolsRegistered,
} = require('../../host/mcp/toolRegistry');
const {
  executeFamilyAction,
  actionNeedsConfirmToken,
  resetSharedRouterForTests,
} = require('../../host/mcp/actionInvoker');
const {
  fetchStatementReport,
  parseStatementReportFilters,
  STATEMENT_REPORT_CONTRACT,
  STATEMENT_REPORT_SECTION_KEYS,
  STATEMENT_VIEW_BY_SECTION,
  STATEMENT_VIEW_DATE_COLUMNS,
  VIEW_MOVEMENT,
  VIEW_DEBT,
  VIEW_ADVANCE,
  registerStatementReportMapping,
} = require('../../packages/core/src/soa');
const { executeStatementReportTool } = require('../../host/mcp/statementReportInvoke');
const { createCapybaraMcpServer } = require('../../host/mcp/mcpHttp');
const { createAuthRuntime } = require('../../host/authHttp');
const {
  authorizeMcpToolCall,
  mapMcpToolGateError,
} = require('../../host/mcp/mcpToolGate');
const { MembershipStore } = require('../../packages/core/src/membership');
const {
  BearerSessionStore,
  issueBearerSession,
} = require('../../packages/core/src/auth');

const FIXTURE_AUTH_ENV = {
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_SECRET_KEY: 'test-secret-key',
  CAPY_BEARER_SECRET: 'test-bearer-signing-secret',
};

const FIXTURE_AUTH_CONFIG = {
  supabaseUrl: FIXTURE_AUTH_ENV.SUPABASE_URL,
  supabaseKey: FIXTURE_AUTH_ENV.SUPABASE_SECRET_KEY,
  bearerSecret: FIXTURE_AUTH_ENV.CAPY_BEARER_SECRET,
};

function seedSoa02Family() {
  const store = new MembershipStore();
  store.createFamily({ id: 'fam-soa02' });
  const parent = store.addMembership({
    id: 'm-parent-soa02',
    familyId: 'fam-soa02',
    role: 'parent',
    address: '0xparentsoa020000000000000000000000000001',
    userId: 'user-parent-soa02',
  });
  const child = store.addMembership({
    id: 'm-child-soa02',
    familyId: 'fam-soa02',
    role: 'child',
    address: '0xchildsoa02000000000000000000000000001',
    userId: 'user-child-soa02',
  });
  return { store, parent, child };
}

function chainSelect(rows) {
  const builder = {
    select() {
      return builder;
    },
    eq() {
      return builder;
    },
    gte() {
      return builder;
    },
    lte() {
      return builder;
    },
    then(onFulfilled) {
      return Promise.resolve(onFulfilled({ data: rows, error: null }));
    },
  };
  return builder;
}

function mockStatementClient(tableRows) {
  return {
    from(view) {
      return chainSelect(tableRows[view] || []);
    },
  };
}

describe('SOA-02 parent statement.report Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
  });

  it('registers statement.report in FAMILY_MCP_TOOLS (≠ debt.summary fulfillment)', () => {
    const tool = getFamilyMcpTool('statement.report');
    expect(tool).to.be.an('object');
    expect(tool.name).to.equal('statement.report');
    expect(tool.statementOp).to.equal('report');
    const debtSummary = getFamilyMcpTool('debt.summary');
    expect(debtSummary).to.exist;
    expect(tool.name).to.not.equal(debtSummary.name);
    expect(assertNoExcludedToolsRegistered()).to.equal(true);
    for (const excluded of EXCLUDED_MCP_TOOL_NAMES) {
      expect(FAMILY_MCP_TOOLS.some((t) => t.name === excluded)).to.equal(
        false,
      );
    }
  });

  it('maps statement.report args to isolated env keys', () => {
    const env = mapArgsToCapybaraEnv('statement.report', {
      child_membership_id: 'mem-child-1',
      mode: 'gfl_reality',
      date_from: '2026-11-01',
      date_to: '2026-11-30',
    });
    expect(env.CAPYBARA_STATEMENT_CHILD_MEMBERSHIP_ID).to.equal('mem-child-1');
    expect(env.CAPYBARA_STATEMENT_MODE).to.equal('gfl_reality');
    expect(env.CAPYBARA_STATEMENT_DATE_FROM).to.equal('2026-11-01');
    expect(env.CAPYBARA_STATEMENT_DATE_TO).to.equal('2026-11-30');
  });

  it('parseStatementReportFilters requires child_membership_id and mode', () => {
    expect(() =>
      parseStatementReportFilters({ mode: 'mock' }),
    ).to.throw(/child_membership_id/);
    const f = parseStatementReportFilters({
      child_membership_id: 'c1',
      mode: 'mock',
      date_from: '2026-11-01',
    });
    expect(f.childMembershipId).to.equal('c1');
    expect(f.mode).to.equal('mock');
  });

  it('fetchStatementReport returns three sections from v_statement_* views', async () => {
    const rows = {
      v_statement_movement: [{ posting_id: 'p1' }],
      v_statement_debt: [{ debt_id: 'd1' }],
      v_statement_advance: [{ advance_id: 'a1' }],
    };
    const client = mockStatementClient(rows);
    const payload = await fetchStatementReport(client, {
      childMembershipId: 'c1',
      mode: 'gfl_reality',
      dateFrom: '2026-11-01',
      dateTo: '2026-11-30',
    });
    expect(payload).to.have.keys('movement', 'debt', 'advance');
    expect(payload.movement).to.deep.equal([{ posting_id: 'p1' }]);
    expect(payload.debt).to.deep.equal([{ debt_id: 'd1' }]);
    expect(payload.advance).to.deep.equal([{ advance_id: 'a1' }]);
  });

  it('mapping store registers statement.report → statementReport service', () => {
    const store = new (require('../../packages/core/src/soa').SoaMappingStore)();
    registerStatementReportMapping(store);
    const hit = store.resolve(STATEMENT_REPORT_CONTRACT);
    expect(hit.serviceId).to.equal('statementReport');
  });

  it('executeStatementReportTool uses SOA compose fail-closed without env', async () => {
    try {
      await executeStatementReportTool({
        args: { child_membership_id: 'c1', mode: 'mock' },
        baseEnv: { CAPY_MODE: 'mock' },
        createClient: () => mockStatementClient({}),
      });
      expect.fail('expected compose fail-closed');
    } catch (err) {
      expect(err.code).to.equal('ESOA_COMPOSE_REQUIRED');
    }
  });

  it('executeFamilyAction invokes statement.report without confirm_token', async () => {
    expect(
      actionNeedsConfirmToken(getFamilyMcpTool('statement.report'), 'mock'),
    ).to.equal(false);

    const rows = {
      v_statement_movement: [],
      v_statement_debt: [],
      v_statement_advance: [],
    };
    const createClient = () => mockStatementClient(rows);
    const env = {
      CAPY_MODE: 'mock',
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SECRET_KEY: 'secret',
      CAPY_RPC_URL: 'http://127.0.0.1:8545',
      CAPY_CHAIN_ID: '31337',
      CAPY_TOKEN_ADDRESS: '0x1111111111111111111111111111111111111111',
      PARENT_ADDRESS: '0x2222222222222222222222222222222222222222',
      PARENT_PRIVATE_KEY: '0x' + 'c'.repeat(64),
    };

    const invoked = await executeFamilyAction({
      toolId: 'statement.report',
      args: {
        child_membership_id: 'mem-1',
        mode: 'mock',
      },
      baseEnv: env,
      createClient: () => createClient(),
      skipConfirmGate: true,
      router: {
        config: { mode: 'mock', chainId: '31337', token: { address: '0x1' } },
        journalStore: null,
      },
    });

    expect(invoked.toolId).to.equal('statement.report');
    expect(invoked.result.statement).to.deep.equal({
      movement: [],
      debt: [],
      advance: [],
    });
  });

  it('F-COV-03: view names · section keys · date columns match mapping doc contract', () => {
    expect(STATEMENT_REPORT_SECTION_KEYS).to.deep.equal([
      'movement',
      'debt',
      'advance',
    ]);
    expect(STATEMENT_VIEW_BY_SECTION.movement).to.equal(VIEW_MOVEMENT);
    expect(STATEMENT_VIEW_BY_SECTION.debt).to.equal(VIEW_DEBT);
    expect(STATEMENT_VIEW_BY_SECTION.advance).to.equal(VIEW_ADVANCE);
    expect(STATEMENT_VIEW_DATE_COLUMNS[VIEW_MOVEMENT]).to.equal('posted_on');
    expect(STATEMENT_VIEW_DATE_COLUMNS[VIEW_DEBT]).to.equal('event_on');
    expect(STATEMENT_VIEW_DATE_COLUMNS[VIEW_ADVANCE]).to.equal('issued_on');
    expect(getFamilyMcpTool('statement.report').capabilityId).to.equal(
      'statement.view',
    );
  });

  it('F-COV-02: child Bearer denied for capabilityId statement.view (AC-S07)', async () => {
    const { store, child } = seedSoa02Family();
    const sessions = new BearerSessionStore();
    const nowMs = 1_700_000_000_000;
    const session = issueBearerSession(
      sessions,
      { userId: child.userId, address: child.address },
      FIXTURE_AUTH_CONFIG,
      { nowMs, ttlMs: 120_000 },
    );
    const runtime = createAuthRuntime(FIXTURE_AUTH_ENV, {
      membershipStore: store,
      sessionStore: sessions,
      nowMs,
    });
    try {
      await authorizeMcpToolCall({
        req: { headers: { authorization: `Bearer ${session.token}` } },
        runtime,
        capabilityId: 'statement.view',
        familyId: 'fam-soa02',
      });
      expect.fail('expected parent-only deny for statement.view');
    } catch (err) {
      expect(err.code).to.equal('EROLEGATE_DENY');
      expect(mapMcpToolGateError(err).status).to.equal(403);
    }
  });

  it('F-COV-01: mcpHttp registered handler runs gate + statement.report invoke', async () => {
    const { store, parent } = seedSoa02Family();
    const sessions = new BearerSessionStore();
    const nowMs = 1_700_000_000_000;
    const session = issueBearerSession(
      sessions,
      { userId: parent.userId, address: parent.address },
      FIXTURE_AUTH_CONFIG,
      { nowMs, ttlMs: 120_000 },
    );
    const runtime = createAuthRuntime(FIXTURE_AUTH_ENV, {
      membershipStore: store,
      sessionStore: sessions,
      nowMs,
    });
    const req = { headers: { authorization: `Bearer ${session.token}` } };
    const router = {
      config: { mode: 'mock', chainId: '31337', token: { address: '0x1' } },
      journalStore: null,
    };

    let hookedToolName = null;
    const server = createCapybaraMcpServer({
      req,
      runtime,
      router,
      executeHook: async ({ tool }) => {
        hookedToolName = tool.name;
        return {
          statement: { movement: [], debt: [], advance: [] },
        };
      },
    });
    const handler = server._registeredTools['statement.report'].handler;
    const httpOut = await handler({
      familyId: 'fam-soa02',
      child_membership_id: 'mem-1',
      mode: 'mock',
    });
    expect(httpOut.isError).to.not.equal(true);
    expect(hookedToolName).to.equal('statement.report');
    const body = JSON.parse(httpOut.content[0].text);
    expect(body.ok).to.equal(true);
    expect(body.actionInvoke).to.equal(true);
    expect(body.capabilityId).to.equal('statement.view');
    expect(body.role).to.equal('parent');
    expect(body.invoke.result.statement).to.deep.equal({
      movement: [],
      debt: [],
      advance: [],
    });
  });
});