'use strict';

/**
 * MCP-08 Soft≠Live — DualAuth Bearer MCP client operator docs.
 * Soft unit ≠ invent Live DualAuth Pass / REQ-13 Done / Phase 4 Done.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const REPO = path.resolve(__dirname, '../..');
const WORKSPACE = path.resolve(REPO, '..');

const RUNBOOK = path.join(
  REPO,
  'docs/manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md',
);
const CURSOR_HONESTY = path.join(
  REPO,
  'docs/manuals/CURSOR-MCP-DUALAUTH-HONESTY.md',
);
const INSTRUCTIONS = path.join(
  REPO,
  'docs/manuals/mcp-thin-skill/INSTRUCTIONS.md',
);
const MCP_JSON = path.join(WORKSPACE, '.cursor/mcp.json');

describe('MCP-08 DualAuth Bearer client operator Soft≠Live', () => {
  it('t01 Soft: Bearer refresh runbook Present with challenge/verify anchors', () => {
    expect(fs.existsSync(RUNBOOK)).to.equal(true);
    const text = fs.readFileSync(RUNBOOK, 'utf8');
    expect(text).to.include('/auth/challenge');
    expect(text).to.include('/auth/verify');
    expect(text).to.include('CAPY_MCP_BEARER');
    expect(text).to.match(/Soft≠Live|≠ invent Live DualAuth Pass/);
  });

  it('t02 Soft: mcp_auth ≠ DualAuth honesty Present', () => {
    expect(fs.existsSync(CURSOR_HONESTY)).to.equal(true);
    const text = fs.readFileSync(CURSOR_HONESTY, 'utf8');
    expect(text).to.match(/mcp_auth/);
    expect(text).to.match(/DualAuth/);
    expect(text).to.match(/RoleGate/);
    const instr = fs.readFileSync(INSTRUCTIONS, 'utf8');
    expect(instr).to.include('MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK');
    expect(instr).to.include('mcp_auth');
  });

  it('t02 Soft: Cursor Bearer env pattern documented (local mcp.json operator-owned)', () => {
    const honesty = fs.readFileSync(CURSOR_HONESTY, 'utf8');
    expect(honesty).to.include('CAPY_MCP_BEARER_SECRET');
    if (fs.existsSync(MCP_JSON)) {
      const text = fs.readFileSync(MCP_JSON, 'utf8');
      expect(text).to.not.match(/PARENT_PRIVATE_KEY/);
    }
  });

  it('t04 Soft≠Live: residual honesty — docs ≠ Live Pass invent', () => {
    const evidence = path.join(
      REPO,
      'docs/manuals/evidence/mcp08-dualauth-soft-ne-live-residual.md',
    );
    expect(fs.existsSync(evidence)).to.equal(true);
    const text = fs.readFileSync(evidence, 'utf8');
    expect(text).to.match(/Live DualAuth Pass Absent|≠ invent/);
  });
});