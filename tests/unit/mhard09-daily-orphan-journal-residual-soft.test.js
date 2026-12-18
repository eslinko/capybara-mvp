'use strict';

/**
 * MHARD-09 Soft≠Live — orphan daily journal residual honesty SSOT.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const ROOT = path.join(__dirname, '../..');
const INVENTORY = path.join(
  ROOT,
  'docs/manuals/MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md',
);
const NOTE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard09-daily-orphan-journal-residual-note.md',
);
const PLAN = path.join(ROOT, 'packages/core/src/journals/ledgerJsonMigratePlan.js');
const ARCH03 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md',
);
const HOST = path.join(ROOT, 'docs/manuals/MCP-RAILWAY-HOST.md');

describe('MHARD-09 daily orphan journal residual Soft≠Live', () => {
  it('t01 Soft: code-path inventory links MCP daily to LPOST-02 (AC-H09-01)', () => {
    const text = fs.readFileSync(INVENTORY, 'utf8');
    expect(text).to.match(/payout\.daily/);
    expect(text).to.match(/executeMoneyToolsFromEnv/);
    expect(text).to.match(/payoutDailyOrchestratorService/);
    expect(text).to.match(/ledgerJsonMigratePlan/);
    expect(text).to.match(/LPOST-02: orphan day with positive debt/);
    expect(text).to.match(/EJOURNAL_PERSIST_FAILED/);

    const planSrc = fs.readFileSync(PLAN, 'utf8');
    expect(planSrc).to.match(/orphan day with positive debt/);
  });

  it('t02 Soft: residual note classifies data vs code (AC-H09-02)', () => {
    const text = fs.readFileSync(NOTE, 'utf8');
    expect(text).to.match(/data vs code/i);
    expect(text).to.match(/≠ invent (Live )?Pass/i);
    expect(text).to.match(/Journal state|data/i);
    expect(text).to.match(/LPOST-02/);
    expect(fs.existsSync(INVENTORY)).to.equal(true);
  });

  it('t03 Soft: locks bake OOS and arch cross-links (AC-H09-03)', () => {
    const note = fs.readFileSync(NOTE, 'utf8');
    expect(note).to.match(/MHARD-06|bake/i);
    expect(note).to.match(/Live Pass|REQ-15/i);

    const arch = fs.readFileSync(ARCH03, 'utf8');
    expect(arch).to.match(/MHARD-09/);
    expect(arch).to.match(/bake.*OOS|Bake.*OOS/i);

    const host = fs.readFileSync(HOST, 'utf8');
    expect(host).to.match(/MHARD-09/);
    expect(host).to.match(/MCP-MHARD-09-DAILY-ORPHAN/);
  });
});