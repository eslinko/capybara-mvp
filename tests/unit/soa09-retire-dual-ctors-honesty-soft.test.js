'use strict';

/**
 * SOA-09 — retire dual ctor / AC honesty Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  composeSharedSoaServicesFromEnv,
  REQ19_IN_SCOPE_TOOL_NAMES,
  SOA_SOFT_HONESTY_LOCKS,
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
  CAPY_SWEEP_CONTRACT,
  DEBT_SUMMARY_CONTRACT,
  ADVANCE_SUMMARY_CONTRACT,
} = require('../../packages/core/src/soa');
const {
  FAMILY_MCP_TOOLS,
  getFamilyMcpTool,
} = require('../../host/mcp/toolRegistry');
const {
  createFamilyActionInstance,
} = require('../../host/mcp/actionInvoker');

function countItCasesInFile(basename) {
  const text = fs.readFileSync(path.join(__dirname, basename), 'utf8');
  return (text.match(/^\s+it\(/gm) || []).length;
}

describe('SOA-09 retire dual Action ctors + honesty Soft≠Live', () => {
  it('REQ-19 in-scope inventory matches FAMILY_MCP_TOOLS (AC-M01…M03)', () => {
    const registryNames = FAMILY_MCP_TOOLS.map((t) => t.name).sort();
    const inventory = [...REQ19_IN_SCOPE_TOOL_NAMES].sort();
    expect(inventory).to.deep.equal(registryNames);
    expect(inventory).to.not.include('deploy.token');
    expect(inventory).to.not.include('mint.token');
  });

  it('compose registers all money/debt/advance/sweep/statement contracts Soft', () => {
    const svc = composeSharedSoaServicesFromEnv({ CAPY_MODE: 'mock' }, {});
    for (const key of [
      CAPY_SWEEP_CONTRACT,
      PAYOUT_DAILY_CONTRACT,
      POOL_CHARGE_CONTRACT,
      ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
      DEBT_SUMMARY_CONTRACT,
      ADVANCE_SUMMARY_CONTRACT,
      'statement.report',
    ]) {
      expect(svc.mappingStore.resolve(key), key).to.be.an('object');
    }
  });

  it('honesty locks Soft≠Live (AC-M05…M08)', () => {
    const { SOA_SOFT_HONESTY_LOCKS: locks } = require('../../packages/core/src/soa/soaSoftHonestyLocks');
    expect(locks).to.deep.equal(SOA_SOFT_HONESTY_LOCKS);
    expect(locks.REQ19_ACCEPT).to.equal('ABSENT_SOFT');
    expect(locks.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(locks.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
    expect(locks.AC_M06_ACTIONS_51_52).to.equal('EXCLUDED_FROM_REQ19_IN_SCOPE');
    expect(locks.AC_M07_CHILD_GRANTS).to.equal('NO_CHILD_GRANT_DOMAIN_IN_SCOPE');
    expect(locks.AC_M05_STATEMENT).to.equal('SHARED_STATEMENT_REPORT_SOFT_PRESENT');
  });

  it('actionInvoker has no legacy Action ctor hot path (t01/t04)', () => {
    const src = fs.readFileSync(
      path.join(__dirname, '../../host/mcp/actionInvoker.js'),
      'utf8',
    );
    expect(src).to.not.match(/new DebtLedgerAction/);
    expect(src).to.not.match(/new AdvanceLedgerAction/);
    expect(src).to.not.match(/built\.instance\.execute\(/);
    expect(src).to.include('ESOA_DUAL_CTOR_RETIRED');
  });

  it('createFamilyActionInstance fail-closed without debtOp/advanceOp metadata', () => {
    const router = { journalStore: null, logger: { warn: () => {} } };
    expect(() =>
      createFamilyActionInstance({
        tool: { action: 6, name: 'legacy.debt' },
        isolatedEnv: { CAPYBARA_WALLET: 'tristan' },
        router,
      }),
    ).to.throw(/dual-ctor path retired/)
      .with.property('code', 'ESOA_DUAL_CTOR_RETIRED');

    expect(() =>
      createFamilyActionInstance({
        tool: { action: 7, name: 'legacy.advance' },
        isolatedEnv: { CAPYBARA_WALLET: 'tristan' },
        router,
      }),
    ).to.throw(/dual-ctor path retired/)
      .with.property('code', 'ESOA_DUAL_CTOR_RETIRED');
  });

  it('in-scope tools resolve SOA dispatch kinds only', () => {
    const router = { journalStore: null, logger: { warn: () => {} } };
    const sweep = getFamilyMcpTool('capy.sweep');
    expect(
      createFamilyActionInstance({
        tool: sweep,
        isolatedEnv: { CAPYBARA_WALLET: 'tristan' },
        router,
      }).kind,
    ).to.equal('sweep_soa');

    const debt = getFamilyMcpTool('debt.summary');
    expect(
      createFamilyActionInstance({
        tool: debt,
        isolatedEnv: { CAPYBARA_WALLET: 'tristan', CAPYBARA_DEBT_OP: 'summary' },
        router,
      }).kind,
    ).to.equal('debt_advance_read');
  });

  it('SOA-05…08 dedicated soft suites still 8 cases each (DP8 regression)', () => {
    expect(countItCasesInFile('soa05-debt-advance-read-soa-soft.test.js')).to.equal(
      8,
    );
    expect(countItCasesInFile('soa06-debt-advance-mutate-soa-soft.test.js')).to.equal(
      8,
    );
    expect(countItCasesInFile('soa07-money-daily-charge-activity-soa-soft.test.js')).to.equal(
      8,
    );
    expect(countItCasesInFile('soa08-capy-sweep-soa-soft.test.js')).to.equal(8);
  });
});