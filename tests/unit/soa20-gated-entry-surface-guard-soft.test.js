'use strict';

/**
 * SOA-20 — gated entry surface guard (H6) Soft≠Live.
 * Product invoke guard: `packages/core/src` only; unit tests may call `run*FromCommand` for smoke (F-COV-01).
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  SOA_H6_GATED_ENTRY_SURFACE_CONTRACT,
  SOA_H6_DUALAUTH_FACADE_ONLY,
  PARENT_MONEY_RUN_FROM_COMMAND_EXPORTS,
  ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES,
  isAllowedRunFromCommandCallerBasename,
} = require('../../packages/core/src/soa/soaGatedEntrySurfaces');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');

const CORE_SRC = path.join(__dirname, '../../packages/core/src');
const HOST_MCP = path.join(__dirname, '../../host/mcp');
const ACTIONS_ROOT = path.join(CORE_SRC, 'actions');
const SOA_ROOT = path.join(CORE_SRC, 'soa');

const THIN_MONEY_ACTIONS = [
  'DailyPaymentsAction.js',
  'ChargeToPoolAction.js',
  'ActivityPayoutAction.js',
  'SweepToParentAction.js',
];

const THIN_LEDGER_ACTIONS = ['DebtLedgerAction.js', 'AdvanceLedgerAction.js'];

const MONEY_ORCH_SOURCES = [
  'activityPayoutOrchestratorService.js',
  'payoutDailyOrchestratorService.js',
  'poolChargeOrchestratorService.js',
  'sweepOrchestratorService.js',
  'advanceLedgerOrchestratorService.js',
  'debtLedgerOrchestratorService.js',
];

function readFile(absPath) {
  return fs.readFileSync(absPath, 'utf8');
}

function readSoa(basename) {
  return readFile(path.join(SOA_ROOT, basename));
}

function walkJsFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name);
    const stat = fs.statSync(abs);
    if (stat.isDirectory()) {
      walkJsFiles(abs, out);
    } else if (name.endsWith('.js')) {
      out.push(abs);
    }
  }
  return out;
}

/** Invoke pattern: call sites, not `async function runXFromCommand` definitions. */
const RUN_FROM_COMMAND_INVOKE_RE =
  /(?:return|await|=)\s*run[A-Za-z]+FromCommand\s*\(|[^a-zA-Z]run[A-Za-z]+FromCommand\s*\(/;

function fileInvokesRunFromCommand(src) {
  const withoutDefs = src.replace(/async function run[A-Za-z]+FromCommand/g, '');
  return RUN_FROM_COMMAND_INVOKE_RE.test(withoutDefs);
}

describe('SOA-20 gated entry surface guard Soft≠Live', () => {
  it('H6 contract markers exported (AC-H06 baseline)', () => {
    expect(SOA_H6_GATED_ENTRY_SURFACE_CONTRACT).to.equal(true);
    expect(SOA_H6_DUALAUTH_FACADE_ONLY).to.equal(true);
    expect(PARENT_MONEY_RUN_FROM_COMMAND_EXPORTS.length).to.be.greaterThan(6);
  });

  it('MCP facade Present; host has no run*FromCommand bypass (t01)', () => {
    const invoker = readFile(path.join(HOST_MCP, 'actionInvoker.js'));
    const gate = readFile(path.join(HOST_MCP, 'mcpToolGate.js'));
    expect(invoker.length).to.be.greaterThan(0);
    expect(gate.length).to.be.greaterThan(0);
    expect(invoker).to.not.match(/run[A-Za-z]+FromCommand/);
    for (const file of fs.readdirSync(HOST_MCP)) {
      if (!file.endsWith('.js')) continue;
      const src = readFile(path.join(HOST_MCP, file));
      expect(src, file).to.not.match(/run[A-Za-z]+FromCommand/);
    }
  });

  it('thin money Actions invoke run*FromCommand (t01 surface matrix)', () => {
    for (const file of THIN_MONEY_ACTIONS) {
      const src = readFile(path.join(ACTIONS_ROOT, file));
      expect(src, file).to.match(/Thin action/);
      expect(src, file).to.match(/run\w+FromCommand/);
      expect(isAllowedRunFromCommandCallerBasename(file)).to.equal(true);
    }
  });

  it('only allowlisted core files invoke run*FromCommand outside orch defs (t02)', () => {
    const offenders = [];
    const coreFiles = walkJsFiles(CORE_SRC);
    for (const abs of coreFiles) {
      const base = path.basename(abs);
      if (base.endsWith('OrchestratorService.js')) continue;
      if (base === 'soaGatedEntrySurfaces.js') continue;
      const src = readFile(abs);
      if (!fileInvokesRunFromCommand(src)) continue;
      if (!isAllowedRunFromCommandCallerBasename(base)) {
        offenders.push(path.relative(CORE_SRC, abs));
      }
    }
    expect(offenders, 'ungated run*FromCommand callers').to.deep.equal([]);
    for (const base of ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES) {
      expect(isAllowedRunFromCommandCallerBasename(base)).to.equal(true);
    }
  });

  it('family facade services bridge to U1 FromCommand (t01/t02)', () => {
    for (const file of [
      'payoutDailyService.js',
      'poolChargeService.js',
      'activityValidatePayoutService.js',
      'sweepSoaService.js',
    ]) {
      const src = readSoa(file);
      expect(src, file).to.match(/run\w+FromCommand/);
    }
  });

  it('money orch modules do not host DualAuth / RoleGate (t03 / AC-H08)', () => {
    for (const file of MONEY_ORCH_SOURCES) {
      const src = readSoa(file);
      expect(src, file).to.not.match(/DualAuth|RoleGate|mcpToolGate/);
    }
  });

  it('soaGatedEntrySurfaces documents allowlist ⊆ thin + facade + read FromEnv (t02)', () => {
    for (const file of [...THIN_MONEY_ACTIONS, ...THIN_LEDGER_ACTIONS]) {
      expect(ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES).to.include(file);
    }
    expect(ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES).to.include(
      'executeDebtAdvanceReadFromEnv.js',
    );
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });

  it('gated-surface-matrix documents FromEnv money/sweep paths (F-DOC-01 · t06)', () => {
    const matrixPath = path.join(
      __dirname,
      '../../docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t01-soft-surface-matrix-mcp-cli/gated-surface-matrix-soft.md',
    );
    const matrix = readFile(matrixPath);
    expect(matrix).to.include('executeMoneyToolsFromEnv.js');
    expect(matrix).to.include('executeSweepFromEnv.js');
    expect(matrix).to.include('runPayoutDailyOp');
  });

  it('soaGatedEntrySurfaces documents tests/** harness exemption (F-COV-01 · t07)', () => {
    const src = readSoa('soaGatedEntrySurfaces.js');
    expect(src).to.include('packages/core/src` only');
    expect(src).to.include('tests/**');
    expect(src).to.include('F-COV-01');
  });
});