'use strict';

/**
 * MHARD-14 Soft≠Live — evidence + seam honesty on disk.
 * F-COV-01: this file does **not** invoke host; live AC = `scripts/mhard14-payout-daily-probe.js` on local :18080 (P3 + P6 VAL).
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const ROOT = path.join(__dirname, '../..');
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard14-payout-daily-phase-b-persist-evidence.md',
);
const PROBE = path.join(ROOT, 'scripts/mhard14-payout-daily-probe.js');
const BATCH = path.join(
  ROOT,
  'packages/core/src/daily-payments/ndjsonLogWriter.js',
);
const MHARD12 = path.join(
  ROOT,
  'docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md',
);

describe('MHARD-14 payout.daily Phase B persist Soft≠Live', () => {
  it('t01–t02 Soft: evidence Phase A/B pass · E24 pass · LPOST batch seam Present', () => {
    expect(fs.existsSync(PROBE)).to.equal(true);
    const batch = fs.readFileSync(BATCH, 'utf8');
    expect(batch).to.match(/appendActivityBatch/);
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    expect(text).to.match(/AC-H14-01 Phase A needs_confirm \| pass/);
    expect(text).to.match(/AC-H14-02 Phase B persist \| pass/);
    expect(text).to.match(/e24=pass/);
    expect(text).to.match(/≠ invent Live Pass/);
    expect(text).to.match(/Prod DB \/ Railway.*not mutated/);
    expect(text).to.not.match(/Bearer\s+[A-Za-z0-9._-]{20,}/);
  });

  it('t03–t05 Soft: MHARD-12 re-probe note · Status lock · no Bearer leak', () => {
    const m12 = fs.readFileSync(MHARD12, 'utf8');
    expect(m12).to.match(/MHARD-14 targeted re-probe/);
    expect(m12).to.match(/Overall \| \*\*BLOCKED\*\*/);
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    expect(text).to.match(/MHARD-12 \/ MHARD-13 pipeline Status remain \*\*BLOCKED\*\*/);
    expect(text).to.match(/F-HYG-01 does not close E24/);
  });

  it('t04 Soft: disposition recast row Present in mhard13 evidence', () => {
    const m13 = fs.readFileSync(
      path.join(
        ROOT,
        'docs/manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md',
      ),
      'utf8',
    );
    expect(m13).to.match(/MHARD-14 disposition recast/);
    expect(m13).to.match(/persist seam \/ code/);
  });
});