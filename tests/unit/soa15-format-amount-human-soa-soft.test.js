'use strict';

/**
 * SOA-15 — formatAmountHuman layer invert (H7) Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { formatAmountHuman } = require('../../packages/core/src/soa/lib/formatAmountHuman');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');
const ACTIONS_ROOT = path.join(__dirname, '../../packages/core/src/actions');
const DEBT_AMOUNT = path.join(__dirname, '../../packages/core/src/debt/debtAmount.js');

const MONEY_ORCHESTRATORS = [
  'payoutDailyOrchestratorService.js',
  'poolChargeOrchestratorService.js',
  'activityPayoutOrchestratorService.js',
];

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

describe('SOA-15 formatAmountHuman in soa Soft≠Live', () => {
  it('canon formatter in soa/lib (t01 / AC-H07)', () => {
    expect(formatAmountHuman(1_000_000n, 6, 'CAPY')).to.equal('1 CAPY');
    expect(formatAmountHuman(1_500_000n, 6, 'CAPY')).to.equal('1.5 CAPY');
  });

  it('formatter golden edges thousands and trailing zeros (t07 / F-COV-01)', () => {
    expect(formatAmountHuman(1_234_567_000n, 6, 'CAPY')).to.equal('1 234.567 CAPY');
    expect(formatAmountHuman(2_000_000n, 6, 'CAPY')).to.equal('2 CAPY');
  });

  it('formatRawAmount uses soa/lib canon (t07 / F-COV-02)', () => {
    const { formatRawAmount } = require('../../packages/core/src/debt/debtAmount');
    expect(formatRawAmount(3_000_000n, 6)).to.equal('3 CAPY');
  });

  it('money orchestrators do not require Action for formatter (t02 / AC-H07)', () => {
    for (const file of MONEY_ORCHESTRATORS) {
      const src = readSoa(file);
      expect(src, file).to.not.match(/require\(['"]\.\.\/actions\/SweepToParentAction['"]\)/);
      expect(src, file).to.match(/lib\/formatAmountHuman/);
    }
  });

  it('debtAmount does not require Action for formatter (t03 / AC-H07 spirit)', () => {
    const src = fs.readFileSync(DEBT_AMOUNT, 'utf8');
    expect(src).to.not.match(/SweepToParentAction/);
    expect(src).to.match(/soa\/lib\/formatAmountHuman/);
  });

  it('sweep orchestrator uses soa/lib canon (t01 dedupe)', () => {
    const src = readSoa('sweepOrchestratorService.js');
    expect(src).to.match(/lib\/formatAmountHuman/);
    expect(src).to.not.match(/function formatAmountHuman\(/);
  });

  it('thin SweepToParentAction re-exports formatter from soa/lib (t04 / AC-H08)', () => {
    const action = require('../../packages/core/src/actions/SweepToParentAction');
    expect(action.formatAmountHuman(2_000_000n, 6, 'CAPY')).to.equal('2 CAPY');
    const src = fs.readFileSync(path.join(ACTIONS_ROOT, 'SweepToParentAction.js'), 'utf8');
    expect(src).to.match(/soa\/lib\/formatAmountHuman/);
  });

  it('Soft honesty locks ≠ REQ-21 / REQ-20 Accept / Live Pass (t05 / AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.REQ19_ACCEPT).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });
});