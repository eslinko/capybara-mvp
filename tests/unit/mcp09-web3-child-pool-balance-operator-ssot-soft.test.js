'use strict';

/**
 * MCP-09 Soft≠Live — web3 balance operator SSOT docs + catalog honesty.
 * Soft unit ≠ invent Live balance Pass / MCP balance tools.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { FAMILY_MCP_TOOLS } = require('../../host/mcp/toolRegistry');

const REPO = path.resolve(__dirname, '../..');

const SSOT = path.join(
  REPO,
  'docs/manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md',
);
const RESIDUAL = path.join(
  REPO,
  'docs/manuals/evidence/mcp09-balance-soft-ne-live-residual.md',
);
const INSTRUCTIONS = path.join(
  REPO,
  'docs/manuals/mcp-thin-skill/INSTRUCTIONS.md',
);

describe('MCP-09 web3 child + pool balance operator SSOT Soft≠Live', () => {
  it('t02 Soft: FAMILY_MCP_TOOLS has no balance / pool.balance tool names', () => {
    const names = FAMILY_MCP_TOOLS.map((t) => t.name);
    expect(names).to.include('family.check');
    expect(names).to.not.include('balance');
    expect(names).to.not.include('pool.balance');
    const familyCheck = FAMILY_MCP_TOOLS.find((t) => t.name === 'family.check');
    expect(familyCheck.description).to.match(/health|mode|wallet/i);
    expect(familyCheck.description).to.not.match(/\$CAPY amount/i);
  });

  it('t01 Soft: web3 balanceOf SSOT runbook Present with env anchors', () => {
    expect(fs.existsSync(SSOT)).to.equal(true);
    const text = fs.readFileSync(SSOT, 'utf8');
    expect(text).to.include('balanceOf');
    expect(text).to.include('CAPY_RPC_URL');
    expect(text).to.include('CAPY_TOKEN_ADDRESS');
    expect(text).to.include('CAPY_POOL_ADDRESS');
    expect(text).to.include('TRISTAN_ADDRESS');
    expect(text).to.include('BASTIAN_ADDRESS');
    expect(text).to.match(/Soft≠Live|≠ invent Live balance Pass/);
  });

  it('t03 Soft: family.check ≠ amount honesty in runbook', () => {
    const text = fs.readFileSync(SSOT, 'utf8');
    expect(text).to.include('family.check');
    expect(text).to.match(/NETWORK_SCANNER/);
    expect(text).to.match(/stale|fresh eth_call|≠ «current»/i);
  });

  it('t04 Soft≠Live: residual evidence Present', () => {
    expect(fs.existsSync(RESIDUAL)).to.equal(true);
    const instr = fs.readFileSync(INSTRUCTIONS, 'utf8');
    expect(instr).to.include('MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT');
    const residual = fs.readFileSync(RESIDUAL, 'utf8');
    expect(residual).to.match(/Live balance Pass Absent|≠ invent/);
  });
});