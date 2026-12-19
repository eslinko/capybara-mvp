'use strict';

/**
 * MHARD-12 Soft≠Live — local contour scaffold + evidence honesty (not live e2e Pass).
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '../..');
const CONFIG = path.join(ROOT, 'supabase/config.toml');
const ENV_EXAMPLE = path.join(ROOT, '.env.local-e2e.example');
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md',
);
const PROBE = path.join(ROOT, 'scripts/mhard12-probe-local-contour.js');
const ARCH04 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md',
);

describe('MHARD-12 local mock MCP e2e execute Soft≠Live', () => {
  it('t01 Soft: supabase config Capybara 55321+ · ≠ Amanita 54321 (AC-H12-01 scaffold)', () => {
    const text = fs.readFileSync(CONFIG, 'utf8');
    expect(text).to.match(/project_id\s*=\s*"capybara"/);
    expect(text).to.match(/port\s*=\s*55321/);
    expect(text).to.match(/55322/);
    expect(text).to.not.match(/port\s*=\s*54321/);
  });

  it('t02 Soft: .env.local-e2e.example mock :18080 contour (AC-H12-02 scaffold)', () => {
    const text = fs.readFileSync(ENV_EXAMPLE, 'utf8');
    expect(text).to.match(/^PORT=18080/m);
    expect(text).to.match(/^CAPY_MODE=mock/m);
    expect(text).to.match(/^CAPY_MCP_ENABLED=1/m);
    expect(text).to.match(/127\.0\.0\.1:55321/);
    expect(text).to.match(/CAPYBARA_ENV_PATH/);
    const ignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
    expect(ignore).to.match(/^\.env\.local-e2e$/m);
  });

  it('t03–t05 Soft: probe writes matrix E00–E71 · E24 row · no Bearer leak (AC-H12-03…06)', function () {
    this.timeout(120000);
    execFileSync(process.execPath, [PROBE], { cwd: ROOT, stdio: 'pipe' });
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    expect(text).to.match(/Overall \| \*\*BLOCKED\*\*/);
    expect(text).to.match(/\| E00 \|/);
    expect(text).to.match(/\| E24 \|/);
    expect(text).to.match(/\| E71 \|/);
    expect(text).to.match(/E24 residual honesty/);
    expect(text).to.match(/\| E04 \| pass/);
    expect(text).to.match(/≠ invent Live Pass/);
    expect(text).to.match(/Prod DB \/ Railway.*not mutated/);
    expect(text).to.not.match(/Bearer\s+[A-Za-z0-9._-]{20,}/);
    const arch = fs.readFileSync(ARCH04, 'utf8');
    expect(arch).to.match(/MHARD-12/);
    expect(arch).to.match(/mhard12-local-mock-mcp-e2e-execute/);
  });
});