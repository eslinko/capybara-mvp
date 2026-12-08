'use strict';

/**
 * MHARD-05 Soft≠Live — Live debt/advance limits residual docs + order honesty.
 * Soft unit ≠ invent Live limits Pass / REQ-15 Accepted.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const REPO = path.resolve(__dirname, '../..');

const HOST_MANUAL = path.join(REPO, 'docs/manuals/MCP-RAILWAY-HOST.md');
const RESIDUAL = path.join(
  REPO,
  'docs/manuals/evidence/mhard05-limits-soft-ne-live-residual.md',
);
const BOOTSTRAP = path.join(
  REPO,
  'docs/manuals/prompts/mcp-intermediary-bootstrap.md',
);
const ACTION_INVOKER = path.join(REPO, 'host/mcp/actionInvoker.js');
const GAPS = path.join(
  REPO,
  'docs/analysis/gaps-mcp-operator-family-report-2026-12-04.md',
);
const ARCH03 = path.join(
  REPO,
  'docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md',
);
const ARCH02 = path.join(
  REPO,
  'docs/architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md',
);
const REQ15 = path.join(REPO, 'docs/requirements/15-mcp-live-hardening.md');
const USER_MANUAL = path.join(REPO, 'docs/manuals/USER-MANUAL.md');

describe('MHARD-05 Live debt/advance limits residual honesty Soft≠Live', () => {
  it('t01 Soft: MCP-RAILWAY-HOST Present with limits Absent residual', () => {
    expect(fs.existsSync(HOST_MANUAL)).to.equal(true);
    const text = fs.readFileSync(HOST_MANUAL, 'utf8');
    expect(text).to.match(/limits.*Absent|Absent.*limits/i);
    expect(text).to.include('G-OPS-01');
    expect(text).to.match(/≠ invent Live limits Pass/);
    const invoker = fs.readFileSync(ACTION_INVOKER, 'utf8');
    expect(invoker).to.include('limitsPath');
  });

  it('t02 Soft: G-AUTH-01 / Bearer first documented in manual + gaps', () => {
    const manual = fs.readFileSync(HOST_MANUAL, 'utf8');
    expect(manual).to.match(/G-AUTH-01|Bearer.*first/i);
    const gaps = fs.readFileSync(GAPS, 'utf8');
    expect(gaps).to.include('MCP-RAILWAY-HOST.md');
    expect(gaps).to.match(/G-AUTH-01.*first|Сначала G-AUTH-01/i);
    const boot = fs.readFileSync(BOOTSTRAP, 'utf8');
    expect(boot).to.include('MCP-RAILWAY-HOST');
    expect(boot).to.match(/after C|Bearer/i);
  });

  it('t03 Soft: arch-15/03 + 02 footnotes reference limits honesty', () => {
    const a03 = fs.readFileSync(ARCH03, 'utf8');
    const a02 = fs.readFileSync(ARCH02, 'utf8');
    expect(a03).to.include('MCP-RAILWAY-HOST.md');
    expect(a03).to.match(/≠ invent Live limits Pass/);
    expect(a02).to.include('EMCP_CONFIG_MONEY');
    expect(a02).to.match(/MHARD-05|limits/i);
  });

  it('t04 Soft≠Live: residual + G-OPS-01 Close + REQ footnote honesty', () => {
    expect(fs.existsSync(RESIDUAL)).to.equal(true);
    const residual = fs.readFileSync(RESIDUAL, 'utf8');
    expect(residual).to.match(/Live limits Pass Absent|≠ invent/);
    const gaps = fs.readFileSync(GAPS, 'utf8');
    expect(gaps).to.match(/G-OPS-01[\s\S]*Close \(docs\)/);
    expect(gaps).to.include('mhard05-limits-soft-ne-live-residual.md');
    const req = fs.readFileSync(REQ15, 'utf8');
    expect(req).to.include('mhard05-limits-soft-ne-live-residual.md');
    expect(req).to.match(/≠.*REQ-15|≠ this REQ/i);
    const um = fs.readFileSync(USER_MANUAL, 'utf8');
    expect(um).to.include('advance-limits');
  });
});