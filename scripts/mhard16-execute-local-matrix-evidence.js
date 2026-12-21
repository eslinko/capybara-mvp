'use strict';

/**
 * MHARD-16 — local mock matrix args + closure coverage (Soft≠Live).
 * Writes docs/manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md only.
 * Does NOT overwrite MHARD-15 / honesty / MHARD-12 historical evidence files.
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { mintLocalBearer, loadEnvFile } = require('./mhard12-local-auth-mint');
const { runFullMatrix, HOST_DEFAULT } = require('./mhard12-matrix-e2e');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const HOST = HOST_DEFAULT;
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md',
);
const ENV_LOCAL = path.join(ROOT, '.env.local-e2e');

const MATRIX_ORDER = [
  'E00', 'E01', 'E02', 'E03', 'E04', 'E05', 'E10', 'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E17',
  'E20', 'E21', 'E22', 'E23', 'E24', 'E25', 'E26', 'E30', 'E31', 'E32', 'E33', 'E34', 'E35', 'E36',
  'E37', 'E38', 'E39', 'E40', 'E41', 'E50', 'E51', 'E52', 'E53', 'E54', 'E60', 'E61', 'E62', 'E70', 'E71',
];

function matrixHonesty(matrix) {
  const byId = Object.fromEntries(matrix.rows.map((r) => [r.id, r]));
  const passes = MATRIX_ORDER.filter((id) => byId[id]?.result === 'pass');
  const fails = MATRIX_ORDER.filter((id) => byId[id]?.result === 'fail');
  const skips = MATRIX_ORDER.filter((id) => byId[id]?.result === 'skip');
  const documentedFails = MATRIX_ORDER.filter((id) => byId[id]?.result === 'documented_fail');
  return { byId, passes, fails, skips, documentedFails };
}

async function main() {
  const utcStart = new Date().toISOString();
  let healthCode = '000';
  let healthBody = {};
  try {
    const { stdout } = await execFileAsync('curl', ['-sS', `${HOST}/health`], { timeout: 8000 });
    healthBody = JSON.parse(stdout);
    healthCode = healthBody?.ok === true ? '200' : 'body-not-ok';
  } catch {
    healthCode = 'ERR';
  }

  let bearerMint = 'not attempted';
  let matrix = { rows: [], e24Residual: false, childMembershipId: '' };

  if (healthCode === '200') {
    const mint = await mintLocalBearer({ host: HOST, envPath: ENV_LOCAL });
    if (mint.ok && mint.token) {
      bearerMint = 'local challenge→verify ok (token redacted)';
      const env = await loadEnvFile(ENV_LOCAL);
      matrix = await runFullMatrix({
        host: HOST,
        bearer: mint.token,
        capyMode: env.CAPY_MODE || 'mock',
        healthCode: '200',
        healthBody,
        hostLocal: true,
        familyId: 'fam-4f20746e4f2cb41c',
      });
    } else {
      bearerMint = `BLOCKED: ${mint.error || 'no token'}`;
    }
  } else {
    bearerMint = `BLOCKED: host health ${healthCode}`;
  }

  const honesty = matrixHonesty(matrix);
  const utcEnd = new Date().toISOString();
  const dumpPath = `/tmp/mhard16-matrix-${utcStart.replace(/[:.]/g, '')}.json`;
  await fs.writeFile(dumpPath, JSON.stringify({ matrix: matrix.rows }, null, 2), 'utf8');

  const matrixLines = MATRIX_ORDER.map((id) => {
    const row = honesty.byId[id] || { result: 'missing', note: 'not recorded' };
    return `| ${id} | ${row.result} | ${(row.note || '').replace(/\|/g, '/')} |`;
  }).join('\n');

  const body = `# MHARD-16 local mock matrix args + closure coverage — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

Historical files **not rewritten**: \`mhard-matrix-current-code-honesty-gap-revalidate-evidence.md\` · \`mhard15-local-mock-debt-repay-journal-revalidate-evidence.md\` · MHARD-12 execute evidence · honesty \`12:20\` · current-code \`12:31\`

| Field | Value |
|-------|-------|
| UTC start | ${utcStart} |
| UTC end | ${utcEnd} |
| Host | \`${HOST}\` · \`CAPYBARA_ENV_PATH=.env.local-e2e\` |
| Supabase DB | local **55322** only · prod **not mutated** |
| Dual-auth token logged | **no** |
| Dual-auth mint | ${bearerMint} |
| Matrix dump | \`${dumpPath}\` (not committed) |
| Matrix ID count | **${MATRIX_ORDER.length}** |
| E24 residual | ${matrix.e24Residual ? 'yes' : 'no'} |
| E39 | ${honesty.byId.E39?.result || 'missing'} · ${honesty.byId.E39?.note || ''} |
| E54 | ${honesty.byId.E54?.result || 'missing'} · ${honesty.byId.E54?.note || ''} |
| E35 | ${honesty.byId.E35?.result || 'missing'} · ${honesty.byId.E35?.note || ''} |
| E41 | ${honesty.byId.E41?.result || 'missing'} · ${honesty.byId.E41?.note || ''} |
| MHARD-12 Status | **unchanged BLOCKED** |
| MHARD-13 Status | **unchanged BLOCKED** |
| Product wire | **unchanged** (runner args only) |

## Runthrough matrix E00–E71

| ID | Result | Notes |
|----|--------|-------|
${matrixLines}

## Honesty

- skip ≠ Pass · documented_fail ≠ pass
- pass ${honesty.passes.length} · fail ${honesty.fails.join(', ') || 'none'} · documented_fail ${honesty.documentedFails.join(', ') || 'none'} · skip ${honesty.skips.join(', ') || 'none'}
`;

  await fs.writeFile(EVIDENCE, body, 'utf8');

  console.log(
    JSON.stringify({
      evidence: EVIDENCE,
      bearerMint,
      e39: honesty.byId.E39,
      e54: honesty.byId.E54,
      e41: honesty.byId.E41,
      e35: honesty.byId.E35,
      idCount: MATRIX_ORDER.length,
      dumpPath,
    }),
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});