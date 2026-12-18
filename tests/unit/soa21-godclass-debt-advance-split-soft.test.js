'use strict';

/**
 * SOA-21 — god-class split debt/advance (H5) Soft≠Live.
 * Cross-cut DP-10: in-story regression hooks for SOA-18 journal SoT (H3) + SOA-20 entry guard (H6) — not a duplicate of full suites.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const debt = require('../../packages/core/src/soa/debtLedgerOrchestratorService');
const advance = require('../../packages/core/src/soa/advanceLedgerOrchestratorService');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');
const { SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT } = require('../../packages/core/src/soa/soaJournalDurableWrite');
const {
  SOA_H6_GATED_ENTRY_SURFACE_CONTRACT,
  ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES,
} = require('../../packages/core/src/soa/soaGatedEntrySurfaces');

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');

const DEBT_PUBLIC = [
  'LEDGER_OPS',
  'EXIT_SUCCESS',
  'EXIT_VALIDATION',
  'EXIT_CANCEL',
  'EXIT_PENDING',
  'DebtLedgerOrchestrator',
  'dispatchDebtOrchestratorMutateMethod',
  'runDebtLedgerMutateFromCommand',
  'runDebtLedgerOpFromCommand',
  'runDebtSummaryRead',
  'runDebtShowRead',
  'exitCodeForDebtError',
  'validationError',
  'pendingError',
];

const ADVANCE_PUBLIC = [
  'LEDGER_OPS',
  'EXIT_VALIDATION',
  'EXIT_CANCEL',
  'EXIT_PENDING',
  'AdvanceLedgerOrchestrator',
  'createAdvanceOrchestratorForActivityEmbedded',
  'dispatchAdvanceOrchestratorMutateMethod',
  'runAdvanceLedgerMutateFromCommand',
  'runAdvanceLedgerOpFromCommand',
  'runAdvanceSummaryRead',
  'runAdvanceShowRead',
  'exitCodeForAdvanceError',
  'validationError',
  'cancelError',
  'pendingError',
];

const DEBT_UMOD = [
  'debtLedgerOrchestratorSupport.js',
  'debtLedgerOrchestratorMutateDispatch.js',
  'debtLedgerOrchestratorFromCommand.js',
];

const ADVANCE_UMOD = [
  'advanceLedgerOrchestratorSupport.js',
  'advanceLedgerOrchestratorMutateDispatch.js',
  'advanceLedgerOrchestratorFromCommand.js',
];

const MONEY_ORCH = [
  'debtLedgerOrchestratorService.js',
  'advanceLedgerOrchestratorService.js',
  'activityPayoutOrchestratorService.js',
  'payoutDailyOrchestratorService.js',
  'poolChargeOrchestratorService.js',
  'sweepOrchestratorService.js',
];

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

describe('SOA-21 godclass debt advance split Soft≠Live', () => {
  it('debt public exports stable vs inventory (AC-H05 · t01)', () => {
    expect(Object.keys(debt).sort()).to.deep.equal([...DEBT_PUBLIC].sort());
    expect(debt.DebtLedgerOrchestrator.name).to.equal('DebtLedgerOrchestrator');
    expect(typeof debt.runDebtLedgerOpFromCommand).to.equal('function');
  });

  it('advance public exports stable vs inventory (AC-H05 · t01)', () => {
    expect(Object.keys(advance).sort()).to.deep.equal([...ADVANCE_PUBLIC].sort());
    expect(advance.AdvanceLedgerOrchestrator.name).to.equal('AdvanceLedgerOrchestrator');
    expect(typeof advance.createAdvanceOrchestratorForActivityEmbedded).to.equal('function');
  });

  it('internal U-mod files Present under soa/ (t02/t03)', () => {
    for (const file of [...DEBT_UMOD, ...ADVANCE_UMOD]) {
      expect(fs.existsSync(path.join(SOA_ROOT, file)), file).to.equal(true);
    }
    expect(readSoa('debtLedgerOrchestratorSupport.js')).to.include('SOA-21');
    expect(readSoa('advanceLedgerOrchestratorSupport.js')).to.include('SOA-21');
  });

  it('money orch grep: no thin Action ctor in domain orch (AC-H08 · DP-10)', () => {
    for (const file of MONEY_ORCH) {
      const src = readSoa(file);
      expect(src, file).to.not.match(/new\s+\w+Action\s*\(/);
      expect(src, file).to.not.match(/\brequire\s*\([^)]*actions\//i);
    }
  });

  it('formatter not imported from Action in debt/advance orch barrels (AC-H08)', () => {
    for (const file of ['debtLedgerOrchestratorService.js', 'advanceLedgerOrchestratorService.js']) {
      const src = readSoa(file);
      expect(src).to.not.match(/require\s*\([^)]*\/actions\//);
    }
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });

  it('SOA-18 journal SoT contract still exported (F-COV-01 · t07 cross-cut)', () => {
    expect(SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT).to.equal(true);
  });

  it('SOA-20 entry guard allowlists SOA-21 FromCommand legs (F-COV-01 · t07)', () => {
    expect(SOA_H6_GATED_ENTRY_SURFACE_CONTRACT).to.equal(true);
    expect(ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES).to.include(
      'debtLedgerOrchestratorFromCommand.js',
    );
    expect(ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES).to.include(
      'advanceLedgerOrchestratorFromCommand.js',
    );
  });
});