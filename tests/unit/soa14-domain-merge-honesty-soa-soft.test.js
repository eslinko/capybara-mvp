'use strict';

/**
 * SOA-14 — domain merge honesty + trust + no-regress Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  composeSharedSoaServicesFromEnv,
  SOA_SOFT_HONESTY_LOCKS,
  executeStatementReportFromEnv,
} = require('../../packages/core/src/soa');
const {
  FAMILY_MCP_TOOLS,
  EXCLUDED_MCP_TOOL_NAMES,
} = require('../../host/mcp/toolRegistry');

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');
const ACTIONS_ROOT = path.join(__dirname, '../../packages/core/src/actions');

const FAMILY_FACADE_FILES = [
  'payoutDailyService.js',
  'poolChargeService.js',
  'activityValidatePayoutService.js',
  'sweepSoaService.js',
  'debtLedgerReadService.js',
  'debtLedgerMutateService.js',
  'advanceLedgerReadService.js',
  'advanceLedgerMutateService.js',
  'statementReportService.js',
];

const THIN_MONEY_ACTIONS = [
  'DailyPaymentsAction.js',
  'ChargeToPoolAction.js',
  'ActivityPayoutAction.js',
  'SweepToParentAction.js',
];

const THIN_LEDGER_ACTIONS = ['DebtLedgerAction.js', 'AdvanceLedgerAction.js'];

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

describe('SOA-14 domain merge honesty Soft≠Live', () => {
  it('family facade services have no new *Action wrap (t01 / AC-D01 residual)', () => {
    for (const file of FAMILY_FACADE_FILES) {
      const src = readSoa(file);
      expect(src, file).to.not.match(/new \w+Action/);
    }
  });

  it('only documented residual new *Action inside soa orchestrators (t01 honesty)', () => {
    const hits = [];
    for (const name of fs.readdirSync(SOA_ROOT)) {
      if (!name.endsWith('OrchestratorService.js')) continue;
      const src = readSoa(name);
      const matches = src.match(/new \w+Action/g) || [];
      if (matches.length > 0) hits.push({ name, matches });
    }
    expect(hits).to.have.length(1);
    expect(hits[0].name).to.equal('activityPayoutOrchestratorService.js');
    expect(hits[0].matches).to.deep.equal(['new AdvanceLedgerAction']);
  });

  it('orchestrator modules do not host confirm_token / DualAuth (t02 / AC-D05)', () => {
    for (const name of fs.readdirSync(SOA_ROOT)) {
      if (!name.endsWith('.js')) continue;
      const src = readSoa(name);
      expect(src, name).to.not.match(/confirm_token/);
      expect(src, name).to.not.match(/DualAuth/);
      expect(src, name).to.not.match(/RoleGate/);
    }
    const invoker = fs.readFileSync(
      path.join(__dirname, '../../host/mcp/actionInvoker.js'),
      'utf8',
    );
    expect(invoker).to.match(/confirm_token/);
  });

  it('statement.report shared path present (t03 / AC-D06)', () => {
    expect(executeStatementReportFromEnv).to.be.a('function');
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    expect(svc.mappingStore.resolve('statement.report')).to.be.an('object');
    expect(SOA_SOFT_HONESTY_LOCKS.AC_M05_STATEMENT).to.equal(
      'SHARED_STATEMENT_REPORT_SOFT_PRESENT',
    );
  });

  it('catalog excludes 51/52 and child grant class (t04 / AC-D06)', () => {
    expect(EXCLUDED_MCP_TOOL_NAMES).to.include('action.51');
    expect(EXCLUDED_MCP_TOOL_NAMES).to.include('action.52');
    for (const t of FAMILY_MCP_TOOLS) {
      expect(t.action).to.not.equal(51);
      expect(t.action).to.not.equal(52);
    }
    expect(SOA_SOFT_HONESTY_LOCKS.AC_M06_ACTIONS_51_52).to.equal(
      'EXCLUDED_FROM_REQ19_IN_SCOPE',
    );
    expect(SOA_SOFT_HONESTY_LOCKS.AC_M07_CHILD_GRANTS).to.equal(
      'NO_CHILD_GRANT_DOMAIN_IN_SCOPE',
    );
  });

  it('in-scope money Actions are thin SOA clients (t05 / AC-D04)', () => {
    for (const file of THIN_MONEY_ACTIONS) {
      const src = fs.readFileSync(path.join(ACTIONS_ROOT, file), 'utf8');
      expect(src, file).to.match(/Thin action/);
      expect(src, file).to.match(/run\w+FromCommand|runCore/);
    }
  });

  it('debt/advance Actions are thin SOA clients (F-COV-01)', () => {
    for (const file of THIN_LEDGER_ACTIONS) {
      const src = fs.readFileSync(path.join(ACTIONS_ROOT, file), 'utf8');
      expect(src, file).to.match(/Thin action/);
      expect(src, file).to.match(/run\w+FromCommand|runCore/);
    }
  });

  it('Soft honesty locks ≠ REQ-20 Accept / Live Pass (t06 / AC-D08)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.REQ19_ACCEPT).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });

  it('DMRG SOA-10/11 soft suites still green (F-COV-02)', function dmrgRegressionGuard() {
    this.timeout(90000);
    const { execSync } = require('child_process');
    const capyRoot = path.join(__dirname, '../..');
    for (const file of [
      'tests/unit/soa10-debt-family-orchestrator-soa-soft.test.js',
      'tests/unit/soa11-advance-family-orchestrator-soa-soft.test.js',
    ]) {
      const out = execSync(`npx mocha "${file}" --config tests/.mocharc.json`, {
        cwd: capyRoot,
        encoding: 'utf8',
        env: { ...process.env, FORCE_COLOR: '0' },
      });
      expect(out).to.match(/8 passing/);
    }
  });
});