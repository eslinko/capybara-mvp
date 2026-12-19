'use strict';

/**
 * MHARD-10 Soft≠Live — runtime image proof (docker build + inspect), not MHARD-06 Dockerfile grep alone.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { expect } = require('chai');

const ROOT = path.join(__dirname, '../..');
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard10-image-bake-runtime-proof-evidence.md',
);
const HOST_MANUAL = path.join(ROOT, 'docs/manuals/MCP-RAILWAY-HOST.md');
const ARCH04 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md',
);
const MHARD06_TEST = path.join(
  ROOT,
  'tests/unit/mhard06-image-bake-dockerfile-soft.test.js',
);

const REQUIRED_IMAGE_PATHS = [
  '/app/config/family-catalog/systems.json',
  '/app/config/debt-limits.json',
  '/app/config/advance-limits.json',
];

/**
 * @param {string} text
 */
function assertEvidencePaths(text) {
  for (const p of REQUIRED_IMAGE_PATHS) {
    expect(text, `evidence must record ${p}`).to.include(p);
  }
  expect(text).to.match(/docker build.*SUCCESS|Result \| \*\*SUCCESS\*\*/i);
  expect(text).to.match(/\.env.*Absent|Absent.*\.env/i);
}

function dockerReachable() {
  try {
    execSync('docker info', { stdio: 'ignore', timeout: 8000 });
    return true;
  } catch {
    return false;
  }
}

const IMAGE_TAG = process.env.CAPY_MHARD10_IMAGE || 'capy-mhard10-soft:local';

describe('MHARD-10 image bake runtime proof Soft≠Live', () => {
  it('t03+t05 Soft: evidence records Railway SHA lag fact-only', () => {
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    expect(text).to.match(/3b31d63/);
    expect(text).to.match(/0d8edad/);
    expect(text).to.match(/not.*ancestor|exit 1/i);
    expect(text).to.match(/≠ invent/);
  });

  it('t04 Soft: recorded image evidence lists three runtime paths (≠ MHARD-06 grep only)', () => {
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    assertEvidencePaths(text);
    const mhard06 = fs.readFileSync(MHARD06_TEST, 'utf8');
    expect(mhard06).to.not.match(/docker build|docker run/);
    expect(text).to.match(/sha256:[a-f0-9]+/i);
  });

  it('t04 Soft: parser rejects evidence missing a runtime path', () => {
    const bad = '# stub\n/app/config/debt-limits.json only\n';
    expect(() => assertEvidencePaths(bad)).to.throw();
  });

  it('t02+t04 Soft: live docker image has runtime paths when docker reachable', function liveDocker() {
    if (!dockerReachable()) {
      this.skip();
    }
    for (const p of REQUIRED_IMAGE_PATHS) {
      const out = execSync(
        `docker run --rm ${IMAGE_TAG} test -f ${p} && echo ok`,
        { encoding: 'utf8' },
      );
      expect(out.trim()).to.equal('ok');
    }
    const noEnv = execSync(
      `docker run --rm ${IMAGE_TAG} sh -c 'test ! -f /app/.env && echo no_env_ok'`,
      { encoding: 'utf8' },
    );
    expect(noEnv.trim()).to.equal('no_env_ok');
  });

  it('t05 Soft: manuals/arch cross-reference MHARD-10 image proof honesty', () => {
    const manual = fs.readFileSync(HOST_MANUAL, 'utf8');
    expect(manual).to.match(/MHARD-10/);
    expect(manual).to.match(/docker build|image inspect|mhard10-image-bake-runtime-proof-evidence/i);
    expect(manual).to.match(/≠ invent Live Pass/);
    const arch = fs.readFileSync(ARCH04, 'utf8');
    expect(arch).to.match(/mhard10-image-bake-runtime-proof-evidence/);
    expect(arch).to.match(/Git bake.*Railway|may lag Git/i);
  });
});