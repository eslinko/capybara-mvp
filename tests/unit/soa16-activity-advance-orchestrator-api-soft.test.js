'use strict';

/**
 * SOA-16 — activity → advance orchestrator API (H4) Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  createAdvanceOrchestratorForActivityEmbedded,
  AdvanceLedgerOrchestrator,
} = require('../../packages/core/src/soa/advanceLedgerOrchestratorService');
const { MemoryJournalStore } = require('../../packages/core/src/journals');
const { appendAdvanceEvent } = require('../../packages/core/src/advance/advanceWriter');
const { SOA_SOFT_HONESTY_LOCKS } = require('../../packages/core/src/soa/soaSoftHonestyLocks');

const SCOPE = {
  mode: 'mock',
  chainId: '84532',
  token: '0xtoken',
  pool: '0xpool',
};

const SOA_ROOT = path.join(__dirname, '../../packages/core/src/soa');
const ACTIONS_ROOT = path.join(__dirname, '../../packages/core/src/actions');

function readSoa(basename) {
  return fs.readFileSync(path.join(SOA_ROOT, basename), 'utf8');
}

function readSoaDirForActionCtor() {
  const hits = [];
  for (const name of fs.readdirSync(SOA_ROOT)) {
    if (!name.endsWith('.js')) continue;
    const src = readSoa(name);
  if (/new AdvanceLedgerAction/.test(src)) hits.push(name);
  }
  return hits;
}

describe('SOA-16 activity advance orchestrator API Soft≠Live', () => {
  it('preflightEmbedded and settleEmbedded behavioral smoke (t06 / F-COV-01)', async () => {
    const store = new MemoryJournalStore();
    await appendAdvanceEvent({
      child: 'tristan',
      scope: SCOPE,
      advanceId: 'adv-soa16-smoke',
      type: 'issue',
      amount: '1000000',
      comment: 'seed',
      txHash: 'mock:seed',
      journalStore: store,
    });
    const router = {
      config: {
        mode: 'mock',
        chainId: SCOPE.chainId,
        token: { address: SCOPE.token },
        parent: { address: SCOPE.pool },
      },
      capyToken: { getDecimals: async () => 6 },
    };
    const orch = createAdvanceOrchestratorForActivityEmbedded(router, {
      child: 'tristan',
      advanceId: 'adv-soa16-smoke',
      decimals: 6,
      journalStore: store,
    });
    const remainder = await orch.preflightEmbedded('tristan', 'adv-soa16-smoke', 2_000_000n, 0n);
    expect(remainder).to.equal(1_000_000n);
    const settled = await orch.settleEmbedded('tristan', 'adv-soa16-smoke');
    expect(settled).to.have.property('ok', true);
  });

  it('public factory for activity embedded leg (t02 / U-emb)', () => {
    expect(createAdvanceOrchestratorForActivityEmbedded).to.be.a('function');
    const orch = createAdvanceOrchestratorForActivityEmbedded(
      { config: { mode: 'mock', chainId: 1, token: { address: '0x1' }, parent: { address: '0x2' } } },
      { child: 'tristan', advanceId: 'adv-test', decimals: 6 },
    );
    expect(orch).to.be.instanceOf(AdvanceLedgerOrchestrator);
    expect(orch.preflightEmbedded).to.be.a('function');
    expect(orch.settleEmbedded).to.be.a('function');
  });

  it('no new AdvanceLedgerAction in packages/core/src/soa (t03/t04 / AC-H04)', () => {
    expect(readSoaDirForActionCtor()).to.deep.equal([]);
  });

  it('activity payout uses advance orch API not Action import (t03 / AC-H04)', () => {
    const src = readSoa('activityPayoutOrchestratorService.js');
    expect(src).to.not.match(/require\(['"]\.\.\/actions\/AdvanceLedgerAction['"]\)/);
    expect(src).to.match(/createAdvanceOrchestratorForActivityEmbedded/);
    expect(src).to.match(/advanceLedgerOrchestrator\(/);
    expect(src).to.match(/\.preflightEmbedded\(/);
    expect(src).to.match(/\.settleEmbedded\(/);
  });

  it('thin AdvanceLedgerAction remains outside soa (t04 / AC-H08 spirit)', () => {
    const src = fs.readFileSync(path.join(ACTIONS_ROOT, 'AdvanceLedgerAction.js'), 'utf8');
    expect(src).to.match(/AdvanceLedgerOrchestrator/);
    expect(src).to.match(/preflightEmbedded/);
  });

  it('Soft honesty locks ≠ REQ-21 / Live Pass (t04 / AC-H09)', () => {
    expect(SOA_SOFT_HONESTY_LOCKS.LIVE_PASS).to.equal('ABSENT_SOFT');
    expect(SOA_SOFT_HONESTY_LOCKS.PHASE4_DONE).to.equal('NOT_CLAIMED_SOFT');
  });
});