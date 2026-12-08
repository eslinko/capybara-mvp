'use strict';

/**
 * MCP-10 Soft≠Live — debt+advance compose docs + catalog honesty.
 * Soft unit ≠ invent Live journal Pass / ledger.combined tool.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { FAMILY_MCP_TOOLS } = require('../../host/mcp/toolRegistry');

const REPO = path.resolve(__dirname, '../..');

const SSOT = path.join(
  REPO,
  'docs/manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md',
);
const RESIDUAL = path.join(
  REPO,
  'docs/manuals/evidence/mcp10-ledger-compose-soft-ne-live-residual.md',
);
const BOOTSTRAP = path.join(
  REPO,
  'docs/manuals/prompts/mcp-intermediary-bootstrap.md',
);
const ACTION_INVOKER = path.join(REPO, 'host/mcp/actionInvoker.js');

describe('MCP-10 intermediary debt + advance compose Soft≠Live', () => {
  it('t02 Soft: debt.summary and advance.summary Present; ledger.combined Absent', () => {
    const names = FAMILY_MCP_TOOLS.map((t) => t.name);
    expect(names).to.include('debt.summary');
    expect(names).to.include('advance.summary');
    expect(names).to.not.include('ledger.combined');
    const debt = FAMILY_MCP_TOOLS.find((t) => t.name === 'debt.summary');
    const adv = FAMILY_MCP_TOOLS.find((t) => t.name === 'advance.summary');
    expect(debt.inputSchema).to.have.property('wallet');
    expect(adv.inputSchema).to.have.property('wallet');
  });

  it('t02 Soft: READ_ONLY carve-out for summary ops', () => {
    const text = fs.readFileSync(ACTION_INVOKER, 'utf8');
    expect(text).to.include('READ_ONLY_DEBT_OPS');
    expect(text).to.include('READ_ONLY_ADVANCE_OPS');
    expect(text).to.match(/summary.*show/s);
  });

  it('t01 Soft: compose runbook Present with two-call procedure', () => {
    expect(fs.existsSync(SSOT)).to.equal(true);
    const text = fs.readFileSync(SSOT, 'utf8');
    expect(text).to.include('debt.summary');
    expect(text).to.include('advance.summary');
    expect(text).to.include('outstanding_human');
    expect(text).to.match(/дебит|Debit/i);
    expect(text).to.match(/кредит|Credit/i);
    expect(text).to.match(/ledger\.combined/);
    expect(text).to.match(/≠ invent Live journal Pass/);
  });

  it('t04 Soft≠Live: bootstrap + residual evidence Present', () => {
    const boot = fs.readFileSync(BOOTSTRAP, 'utf8');
    expect(boot).to.include('MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT');
    expect(fs.existsSync(RESIDUAL)).to.equal(true);
    const residual = fs.readFileSync(RESIDUAL, 'utf8');
    expect(residual).to.match(/Live journal Pass Absent|≠ invent/);
  });
});