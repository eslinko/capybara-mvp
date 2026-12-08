'use strict';

/**
 * MCP-11 Soft≠Live — payout.daily Phase-A preview docs + catalog honesty.
 * Soft unit ≠ invent Live mutate Pass / payout.summary tool.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { FAMILY_MCP_TOOLS } = require('../../host/mcp/toolRegistry');

const REPO = path.resolve(__dirname, '../..');

const SSOT = path.join(
  REPO,
  'docs/manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md',
);
const RESIDUAL = path.join(
  REPO,
  'docs/manuals/evidence/mcp11-payout-preview-soft-ne-live-residual.md',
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
const ARCH13 = path.join(
  REPO,
  'docs/architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md',
);
const ARCH15 = path.join(
  REPO,
  'docs/architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md',
);
const NDJSON_READER = path.join(
  REPO,
  'packages/core/src/daily-payments/ndjsonLogReader.js',
);

describe('MCP-11 payout.daily Phase-A preview fence Soft≠Live', () => {
  it('t01 Soft: payout.daily Present; payout.summary Absent', () => {
    const names = FAMILY_MCP_TOOLS.map((t) => t.name);
    expect(names).to.include('payout.daily');
    expect(names).to.not.include('payout.summary');
    const pay = FAMILY_MCP_TOOLS.find((t) => t.name === 'payout.daily');
    expect(pay.action).to.equal(2);
    expect(pay.inputSchema).to.have.property('wallet');
  });

  it('t01 Soft: action 2 always needs confirm token (Phase-A path)', () => {
    const text = fs.readFileSync(ACTION_INVOKER, 'utf8');
    expect(text).to.match(/action === 2/);
    expect(text).to.include('buildPhaseAPreview');
    expect(text).to.include('needs_confirm');
  });

  it('t01 Soft: preview runbook Present with fence', () => {
    expect(fs.existsSync(SSOT)).to.equal(true);
    const text = fs.readFileSync(SSOT, 'utf8');
    expect(text).to.include('confirm_token');
    expect(text).to.match(/without.*confirm_token|Omit.*confirm_token/i);
    expect(text).to.match(/payout\.summary/);
    expect(text).to.match(/≠ invent Live mutate Pass/);
  });

  it('t02 Soft: ambiguity (a)/(b)/(c) documented', () => {
    const text = fs.readFileSync(SSOT, 'utf8');
    expect(text).to.match(/\(a\)/);
    expect(text).to.match(/CAPY_DAILY_/);
    expect(text).to.match(/historical|Unknown|Absent/i);
    const gaps = fs.readFileSync(GAPS, 'utf8');
    expect(gaps).to.include('MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md');
  });

  it('t03 Soft: arch footnotes reference preview fence', () => {
    const a13 = fs.readFileSync(ARCH13, 'utf8');
    const a15 = fs.readFileSync(ARCH15, 'utf8');
    expect(a13).to.include('MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md');
    expect(a15).to.match(/payout\.daily|Phase-A preview/i);
  });

  it('t04 Soft≠Live: bootstrap + residual + activity path honesty', () => {
    const boot = fs.readFileSync(BOOTSTRAP, 'utf8');
    expect(boot).to.include('MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE');
    expect(fs.existsSync(RESIDUAL)).to.equal(true);
    const residual = fs.readFileSync(RESIDUAL, 'utf8');
    expect(residual).to.match(/Live mutate Pass Absent|≠ invent/);
    const reader = fs.readFileSync(NDJSON_READER, 'utf8');
    expect(reader).to.include('listActivityPayloads');
    expect(reader).to.include("type === 'day'");
  });
});