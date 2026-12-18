'use strict';

/**
 * MHARD-08 Soft≠Live — mock e2e revalidate checklist + evidence template.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const ROOT = path.join(__dirname, '../..');
const CHECKLIST = path.join(
  ROOT,
  'docs/manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md',
);
const TEMPLATE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard08-mock-e2e-revalidate-template.md',
);
const HOST_MANUAL = path.join(ROOT, 'docs/manuals/MCP-RAILWAY-HOST.md');
const ARCH03 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md',
);
const DUALAUTH = path.join(
  ROOT,
  'docs/manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md',
);

describe('MHARD-08 mock e2e revalidate after bake Soft≠Live', () => {
  it('t01 Soft: checklist SSOT ordered steps (AC-H08-01)', () => {
    const text = fs.readFileSync(CHECKLIST, 'utf8');
    expect(text).to.match(/MHARD-08/);
    expect(text).to.match(/CAPY_MODE=mock/);
    expect(text).to.match(/family\.check/);
    expect(text).to.match(/debt\.summary/);
    expect(text).to.match(/debt\.create/);
    expect(text).to.match(/advance\.issue/);
    expect(text).to.match(/activity\.validate_payout/);
    expect(text).to.match(/Bearer|DualAuth/i);
    expect(text).to.match(/≠ invent Live Pass/);
  });

  it('t02 Soft: evidence pass/fail template Present (AC-H08-02)', () => {
    const text = fs.readFileSync(TEMPLATE, 'utf8');
    expect(text).to.match(/pass\/fail|Result \(pass\/fail/i);
    expect(text).to.match(/family\.check/);
    expect(text).to.match(/≠ invent Live Pass/);
    expect(fs.existsSync(CHECKLIST)).to.equal(true);
  });

  it('t03+t04 Soft: locks restore gfl_reality + cross-links (AC-H08-03/04)', () => {
    const checklist = fs.readFileSync(CHECKLIST, 'utf8');
    expect(checklist).to.match(/gfl_reality/);
    expect(checklist).to.match(/mock-only|Mock-only/);
    expect(checklist).to.match(/MHARD-09/);

    const host = fs.readFileSync(HOST_MANUAL, 'utf8');
    expect(host).to.match(/MHARD-08|MOCK-E2E-REVALIDATE/i);

    const arch = fs.readFileSync(ARCH03, 'utf8');
    expect(arch).to.match(/MHARD-08/);

    expect(fs.existsSync(DUALAUTH)).to.equal(true);
  });
});