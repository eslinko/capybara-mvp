'use strict';

/**
 * MHARD-06 Soft≠Live — host image bake for family-catalog + limits from examples.
 * Soft unit ≠ invent Live Pass / REQ-15 Accept.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const ROOT = path.join(__dirname, '../..');
const DOCKERFILE = path.join(ROOT, 'Dockerfile');
const DOCKERIGNORE = path.join(ROOT, '.dockerignore');
const HOST_MANUAL = path.join(ROOT, 'docs/manuals/MCP-RAILWAY-HOST.md');
const ARCH03 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md',
);

describe('MHARD-06 image bake Dockerfile Soft≠Live', () => {
  it('t01+t02 Soft: Dockerfile COPY catalog + example→working limits bake', () => {
    const df = fs.readFileSync(DOCKERFILE, 'utf8');
    expect(df).to.match(/COPY config\/family-catalog\//);
    expect(df).to.match(
      /COPY config\/debt-limits\.example\.json \.\/config\/debt-limits\.json/,
    );
    expect(df).to.match(
      /COPY config\/advance-limits\.example\.json \.\/config\/advance-limits\.json/,
    );
  });

  it('t03 Soft: no .env / secret ENV bake (SBPORT-03 class)', () => {
    const df = fs.readFileSync(DOCKERFILE, 'utf8');
    const instructions = df
      .split('\n')
      .filter((line) => !/^\s*#/.test(line))
      .join('\n');
    expect(instructions).to.not.match(/ENV\s+SUPABASE_/);
    expect(instructions).to.not.match(/ENV\s+CAPY_BEARER_SECRET/);
    expect(instructions).to.not.match(/^COPY\s+\.env/m);
    const ignore = fs.readFileSync(DOCKERIGNORE, 'utf8');
    expect(ignore).to.match(/^\.env$/m);
    expect(ignore).to.match(/^config\/debt-limits\.json$/m);
    expect(ignore).to.match(/^config\/advance-limits\.json$/m);
    expect(ignore).to.not.match(/^config$/m);
  });

  it('t04 Soft: sources Present for bake paths', () => {
    expect(fs.existsSync(path.join(ROOT, 'config/family-catalog/systems.json'))).to
      .equal(true);
    expect(fs.existsSync(path.join(ROOT, 'config/debt-limits.example.json'))).to
      .equal(true);
    expect(fs.existsSync(path.join(ROOT, 'config/advance-limits.example.json'))).to
      .equal(true);
  });

  it('t05 Soft: manuals retarget bake Present Soft honesty', () => {
    const manual = fs.readFileSync(HOST_MANUAL, 'utf8');
    expect(manual).to.match(/Present Soft via bake|baked from examples/i);
    expect(manual).to.match(/≠ invent Live limits Pass/);
    const arch = fs.readFileSync(ARCH03, 'utf8');
    expect(arch).to.match(/MHARD-06|Present Soft via bake/i);
    expect(arch).to.match(/≠ invent Live limits Pass/);
  });
});