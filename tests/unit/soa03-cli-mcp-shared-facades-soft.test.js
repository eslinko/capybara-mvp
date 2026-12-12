'use strict';

/**
 * SOA-03 — CLI + MCP facades share statement service Soft≠Live.
 */

const { expect } = require('chai');
const sinon = require('sinon');
const { main } = require('../../cli/capybara');
const {
  executeStatementReportFromEnv,
} = require('../../packages/core/src/soa/executeStatementReportFromEnv');
const { executeStatementReportTool } = require('../../host/mcp/statementReportInvoke');
const {
  runStatementReportCli,
  buildStatementReportArgsFromEnv,
  STATEMENT_REPORT_CLI_ACTION,
} = require('../../cli/statementReportCli');
const { executeFamilyAction } = require('../../host/mcp/actionInvoker');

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

const FIXTURE_ENV = {
  CAPY_MODE: 'mock',
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_SECRET_KEY: 'secret',
  CAPYBARA_STATEMENT_CHILD_MEMBERSHIP_ID: 'mem-child-soa03',
  CAPYBARA_STATEMENT_MODE: 'mock',
};

describe('SOA-03 CLI + MCP shared facades Soft≠Live', () => {
  it('CLI action id 53 is locked for thin statement facade', () => {
    expect(STATEMENT_REPORT_CLI_ACTION).to.equal(53);
  });

  it('capybara.js main dispatches CAPYBARA_ACTION=53 via runStatementReportCli (F-COV-02)', async () => {
    const statementReportCli = require('../../cli/statementReportCli');
    const payload = {
      ok: true,
      soft: true,
      toolId: 'statement.report',
      statement: { movement: [], debt: [], advance: [] },
    };
    const runStub = sinon.stub(statementReportCli, 'runStatementReportCli').resolves(payload);
    const writeStub = sinon.stub(process.stdout, 'write').returns(true);

    const prevAction = process.env.CAPYBARA_ACTION;
    const prevLazy = process.env.CAPYBARA_LAZY_CONFIG;
    process.env.CAPYBARA_ACTION = '53';
    process.env.CAPYBARA_LAZY_CONFIG = '1';

    try {
      await main();
      expect(runStub.calledOnce).to.equal(true);
      expect(runStub.firstCall.args[0]).to.equal(process.env);
      const written = writeStub.getCalls().map((c) => String(c.args[0])).join('');
      expect(JSON.parse(written.trim())).to.deep.equal(payload);
    } finally {
      runStub.restore();
      writeStub.restore();
      if (prevAction === undefined) delete process.env.CAPYBARA_ACTION;
      else process.env.CAPYBARA_ACTION = prevAction;
      if (prevLazy === undefined) delete process.env.CAPYBARA_LAZY_CONFIG;
      else process.env.CAPYBARA_LAZY_CONFIG = prevLazy;
    }
  });

  it('buildStatementReportArgsFromEnv maps CAPYBARA_STATEMENT_* keys', () => {
    const args = buildStatementReportArgsFromEnv({
      CAPYBARA_STATEMENT_CHILD_MEMBERSHIP_ID: 'c1',
      CAPYBARA_STATEMENT_MODE: 'gfl_reality',
      CAPYBARA_STATEMENT_DATE_FROM: '2026-11-01',
      CAPYBARA_STATEMENT_DATE_TO: '2026-11-30',
    });
    expect(args.child_membership_id).to.equal('c1');
    expect(args.mode).to.equal('gfl_reality');
    expect(args.date_from).to.equal('2026-11-01');
    expect(args.date_to).to.equal('2026-11-30');
  });

  it('MCP host invoke delegates to shared executeStatementReportFromEnv', async () => {
    const rows = {
      v_statement_movement: [{ posting_id: 'p1' }],
      v_statement_debt: [],
      v_statement_advance: [],
    };
    const createClient = () => mockStatementClient(rows);
    const mcp = await executeStatementReportTool({
      args: { child_membership_id: 'c1', mode: 'mock' },
      baseEnv: FIXTURE_ENV,
      createClient,
    });
    const core = await executeStatementReportFromEnv({
      args: { child_membership_id: 'c1', mode: 'mock' },
      baseEnv: FIXTURE_ENV,
      createClient,
    });
    expect(mcp).to.deep.equal(core);
    expect(mcp.statement.movement).to.deep.equal([{ posting_id: 'p1' }]);
  });

  it('CLI facade returns same payload as MCP shared service (AC-S03)', async () => {
    const rows = {
      v_statement_movement: [],
      v_statement_debt: [{ debt_id: 'd1' }],
      v_statement_advance: [],
    };
    const createClient = () => mockStatementClient(rows);
    const cli = await runStatementReportCli(FIXTURE_ENV, { createClient });
    const mcp = await executeStatementReportFromEnv({
      args: buildStatementReportArgsFromEnv(FIXTURE_ENV),
      baseEnv: FIXTURE_ENV,
      createClient,
    });
    expect(cli).to.deep.equal(mcp);
    expect(cli.toolId).to.equal('statement.report');
  });

  it('actionInvoker statement.report uses shared core path (not duplicate logic)', async () => {
    const rows = {
      v_statement_movement: [],
      v_statement_debt: [],
      v_statement_advance: [{ advance_id: 'a1' }],
    };
    const createClient = () => mockStatementClient(rows);
    const invoked = await executeFamilyAction({
      toolId: 'statement.report',
      args: { child_membership_id: 'mem-1', mode: 'mock' },
      baseEnv: FIXTURE_ENV,
      createClient,
      skipConfirmGate: true,
      router: {
        config: { mode: 'mock', chainId: '31337', token: { address: '0x1' } },
        journalStore: null,
      },
    });
    expect(invoked.result.toolId).to.equal('statement.report');
    expect(invoked.result.statement.advance).to.deep.equal([{ advance_id: 'a1' }]);
  });

  it('shared facade fail-closed without SUPABASE compose (AC-S04 honesty)', async () => {
    try {
      await executeStatementReportFromEnv({
        args: { child_membership_id: 'c1', mode: 'mock' },
        baseEnv: { CAPY_MODE: 'mock' },
        createClient: () => mockStatementClient({}),
      });
      expect.fail('expected compose fail-closed');
    } catch (err) {
      expect(err.code).to.equal('ESOA_COMPOSE_REQUIRED');
    }
  });
});