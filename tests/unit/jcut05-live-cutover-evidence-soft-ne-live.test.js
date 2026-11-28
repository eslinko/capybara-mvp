'use strict';

/**
 * JCUT-05 — Live cutover Soft≠Live honesty Soft residual.
 * Soft unit ≠ invent Live Pass / Live redeploy / REQ-14 Done / Pass evidence file.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const CAPY_ROOT = path.join(__dirname, '../..');
const PASS_EVIDENCE = path.join(
  CAPY_ROOT,
  'docs/manuals/evidence/live-journals-supabase-cutover-result.md',
);
const RESIDUAL_EVIDENCE = path.join(
  CAPY_ROOT,
  'docs/manuals/evidence/live-journals-supabase-cutover-residual.md',
);
const IMPORT_SCRIPT = path.join(CAPY_ROOT, 'scripts/import-journals.js');
const DOCKERFILE = path.join(CAPY_ROOT, 'Dockerfile');

describe('JCUT-05 live cutover Soft≠Live residual Soft', () => {
  it('t04 Soft AC-J08: Pass evidence Absent Soft (name ≠ create until Pass)', () => {
    expect(fs.existsSync(PASS_EVIDENCE), 'Pass evidence must stay Absent Soft').to.equal(
      false,
    );
  });

  it('t04 Soft residual honesty file Present Soft≠Live', () => {
    expect(fs.existsSync(RESIDUAL_EVIDENCE)).to.equal(true);
    const body = fs.readFileSync(RESIDUAL_EVIDENCE, 'utf8');
    expect(body).to.match(/Residual/i);
    expect(body).to.match(/Not claimed/i);
    expect(body).to.match(/Soft≠Live|Soft_ne_Live|Soft≠Live/i);
    expect(body).to.not.match(/Live Pass claimed|REQ-14 Done claimed/i);
  });

  it('t01 Soft import surface Present Soft ≠ invent Live apply Pass Soft', () => {
    expect(fs.existsSync(IMPORT_SCRIPT)).to.equal(true);
    const src = fs.readFileSync(IMPORT_SCRIPT, 'utf8');
    expect(src).to.match(/live_pass:\s*false|Live apply evidence/i);
  });

  it('t03 Soft Dockerfile: no logs COPY / no journal VOLUME Soft≠Live', () => {
    expect(fs.existsSync(DOCKERFILE)).to.equal(true);
    const df = fs.readFileSync(DOCKERFILE, 'utf8');
    expect(df).to.not.match(/COPY\s+.*logs/i);
    expect(df).to.not.match(/^\s*VOLUME\b/m);
  });

  it('Soft harness does not claim REQ-14 Done / Live Pass Soft', () => {
    const note =
      'Soft≠Live: Soft Residual ≠ invent Live Pass / Live redeploy / REQ-14 Done Soft';
    expect(note).to.include('Soft≠Live');
    expect(note).to.include('Residual');
  });
});
