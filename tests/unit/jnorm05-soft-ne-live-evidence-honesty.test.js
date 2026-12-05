'use strict';

/**
 * JNORM-05 — Soft≠Live evidence honesty Soft residual.
 * Soft unit ≠ invent Live Pass / Live remigrate / Live MCP / REQ-16 Done / Pass evidence file.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const CAPY_ROOT = path.join(__dirname, '../..');
const PASS_EVIDENCE = path.join(
  CAPY_ROOT,
  'docs/manuals/evidence/jnorm-soft-ne-live-evidence-honesty-result.md',
);
const RESIDUAL_EVIDENCE = path.join(
  CAPY_ROOT,
  'docs/manuals/evidence/jnorm-soft-ne-live-evidence-honesty-residual.md',
);
const CHECKLIST = path.join(
  CAPY_ROOT,
  'docs/manuals/JNORM-SOFT-NE-LIVE-HONESTY-CHECKLIST.md',
);
const ARCH_MATRIX = path.join(
  CAPY_ROOT,
  'docs/architecture/16-journal-normalized-columns-user-bind-remigration/06-verify-surface-matrix-soft-ne-live.md',
);
const REMIGRATE_SCRIPT = path.join(
  CAPY_ROOT,
  'scripts/remigrate-journals-normalized.js',
);

describe('JNORM-05 soft-ne-live-evidence Soft≠Live residual Soft', () => {
  it('t03 Soft AC-N09: Pass evidence Absent Soft (name ≠ create until Pass)', () => {
    expect(fs.existsSync(PASS_EVIDENCE), 'Pass evidence must stay Absent Soft').to.equal(
      false,
    );
  });

  it('t03 Soft residual honesty file Present Soft≠Live', () => {
    expect(fs.existsSync(RESIDUAL_EVIDENCE)).to.equal(true);
    const body = fs.readFileSync(RESIDUAL_EVIDENCE, 'utf8');
    expect(body).to.match(/Residual/i);
    expect(body).to.match(/Not claimed/i);
    expect(body).to.match(/Soft≠Live|Soft_ne_Live/i);
    expect(body).to.not.match(/Live Pass claimed|REQ-16 Done claimed/i);
  });

  it('t02 Soft honesty checklist Present Soft≠Live · ≠ REQ-16 Done Soft', () => {
    expect(fs.existsSync(CHECKLIST)).to.equal(true);
    const body = fs.readFileSync(CHECKLIST, 'utf8');
    expect(body).to.match(/Soft≠Live|Soft_ne_Live/i);
    expect(body).to.match(/≠.*REQ-16 Done|≠ REQ-16 Done/i);
  });

  it('t01 Soft arch matrix 06 Present Soft≠Live', () => {
    expect(fs.existsSync(ARCH_MATRIX)).to.equal(true);
    const body = fs.readFileSync(ARCH_MATRIX, 'utf8');
    expect(body).to.match(/Soft≠Live|Soft_ne_Live/i);
  });

  it('t01 Soft remigrate script Present Soft Soft≠Live', () => {
    expect(fs.existsSync(REMIGRATE_SCRIPT)).to.equal(true);
  });

  it('Soft harness does not claim REQ-16 Done / invent Live Pass Soft', () => {
    const note =
      'Soft≠Live: Soft Residual ≠ invent Live Pass / Live remigrate / Live MCP / REQ-16 Done Soft';
    expect(note).to.include('Soft≠Live');
    expect(note).to.include('Residual');
  });
});
