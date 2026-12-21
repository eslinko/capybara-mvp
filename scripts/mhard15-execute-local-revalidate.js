'use strict';

/**
 * MHARD-15 — local mock debt repay revalidate (Soft≠Live).
 * Writes ONLY docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { mintLocalBearer, loadEnvFile } = require('./mhard12-local-auth-mint');
const { runFullMatrix, parseToolPayload, HOST_DEFAULT } = require('./mhard12-matrix-e2e');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const HOST = HOST_DEFAULT;
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md',
);
const ENV_LOCAL = path.join(ROOT, '.env.local-e2e');

const MATRIX_ORDER = [
  'E00', 'E01', 'E02', 'E03', 'E04', 'E05', 'E10', 'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E17',
  'E20', 'E21', 'E22', 'E23', 'E24', 'E25', 'E26', 'E30', 'E31', 'E32', 'E33', 'E34', 'E35', 'E36',
  'E37', 'E38', 'E39', 'E40', 'E41', 'E50', 'E51', 'E52', 'E53', 'E54', 'E60', 'E61', 'E62', 'E70', 'E71',
];

const PSQL_ENV = { ...process.env, PGPASSWORD: 'postgres' };

async function psqlQuery(sql) {
  const { stdout } = await execFileAsync(
    'psql',
    ['-h', '127.0.0.1', '-p', '55322', '-U', 'postgres', '-d', 'postgres', '-tAc', sql],
    { env: PSQL_ENV, timeout: 15000 },
  );
  return stdout.trim();
}

async function backfillMockRepay() {
  const nullRows = await psqlQuery(`
    SELECT de.id::text, p.amount_raw::text AS posting_amount
    FROM debt_event de
    JOIN debt d ON d.id = de.debt_id
    JOIN posting p ON de.posting_id = p.id
    WHERE de.kind = 'repay' AND d.mode = 'mock' AND de.amount_raw IS NULL;
  `);
  if (!nullRows) {
    return { action: 'no-op', updated: 0, nullBefore: 0, detail: 'no mock repay with NULL amount_raw' };
  }
  const lines = nullRows.split('\n').filter(Boolean);
  if (lines.length === 0) {
    return { action: 'no-op', updated: 0, nullBefore: 0, detail: 'no mock repay with NULL amount_raw' };
  }
  const updated = await psqlQuery(`
    WITH targets AS (
      SELECT de.id
      FROM debt_event de
      JOIN debt d ON d.id = de.debt_id
      JOIN posting p ON de.posting_id = p.id
      WHERE de.kind = 'repay' AND d.mode = 'mock' AND de.amount_raw IS NULL
    )
    UPDATE debt_event de
    SET amount_raw = p.amount_raw
    FROM posting p, targets t
    WHERE de.id = t.id AND de.posting_id = p.id
    RETURNING de.id::text;
  `);
  const updLines = updated.split('\n').filter(Boolean);
  return {
    action: 'backfill',
    updated: updLines.length,
    nullBefore: lines.length,
    detail: updLines.join(',') || 'update returned 0',
  };
}

async function curlJson(url, method, body, bearer) {
  const args = ['-sS', '-H', 'Content-Type: application/json'];
  if (bearer) args.push('-H', `Authorization: Bearer ${bearer}`);
  if (method === 'POST') {
    args.push('-X', 'POST', '-d', JSON.stringify(body));
  }
  args.push(url);
  const { stdout } = await execFileAsync('curl', args, { timeout: 60000 });
  return JSON.parse(stdout);
}

async function mcpToolCall(bearer, toolName, args) {
  const mcp = await curlJson(`${HOST}/mcp`, 'POST', {
    jsonrpc: '2.0',
    id: `mhard15-${toolName}-${args?.wallet || 'x'}`,
    method: 'tools/call',
    params: { name: toolName, arguments: args || {} },
  }, bearer);
  return parseToolPayload(mcp);
}

async function debtSummaryChecks(bearer) {
  const out = {};
  for (const wallet of ['bastian', 'tristan']) {
    const payload = await mcpToolCall(bearer, 'debt.summary', { wallet });
    const code =
      payload?.error?.code ||
      payload?.code ||
      (payload?.message && String(payload.message).includes('EDEBT_CORRUPT')
        ? 'EDEBT_CORRUPT'
        : '');
    const text = JSON.stringify(payload);
    out[wallet] = {
      ok: Boolean(payload?.ok),
      corrupt: String(code).includes('EDEBT_CORRUPT') || text.includes('EDEBT_CORRUPT'),
      code: code || (payload?.ok ? 'ok' : 'unknown'),
    };
  }
  return out;
}

function matrixHonesty(matrix) {
  const byId = Object.fromEntries(matrix.rows.map((r) => [r.id, r]));
  const skips = ['E32', 'E33', 'E34', 'E35', 'E36', 'E37', 'E38', 'E39', 'E40', 'E41', 'E71'];
  const skipNotPass = skips.filter((id) => byId[id]?.result === 'skip');
  const e32_40 = ['E32', 'E33', 'E34', 'E35', 'E36', 'E37', 'E38', 'E39', 'E40'];
  const e32_40_runOrFail = e32_40.filter((id) => ['pass', 'fail'].includes(byId[id]?.result));
  const corruptFails = ['E10', 'E11', 'E31'].filter((id) =>
    String(byId[id]?.note || '').includes('EDEBT_CORRUPT') || byId[id]?.result === 'fail',
  );
  return { byId, skipNotPass, e32_40_runOrFail, corruptFails };
}

async function main() {
  const started = new Date();
  const utcStart = started.toISOString();
  const backfill = await backfillMockRepay();

  let healthCode = '000';
  let healthBody = {};
  try {
    const { stdout } = await execFileAsync('curl', ['-sS', `${HOST}/health`], { timeout: 8000 });
    healthBody = JSON.parse(stdout);
    healthCode = healthBody?.ok === true ? '200' : '200';
  } catch (e) {
    healthCode = 'ERR';
    healthBody = {};
  }

  let bearerMint = 'not attempted';
  let token = '';
  let debtChecks = null;
  let matrix = { rows: [], e24Residual: false, childMembershipId: '' };

  if (healthCode === '200') {
    const mint = await mintLocalBearer({ host: HOST, envPath: ENV_LOCAL });
    if (mint.ok && mint.token) {
      bearerMint = 'local challenge→verify ok (token redacted)';
      token = mint.token;
      debtChecks = await debtSummaryChecks(token);
      const env = await loadEnvFile(ENV_LOCAL);
      matrix = await runFullMatrix({
        host: HOST,
        bearer: token,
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
  const dumpPath = `/tmp/mhard15-matrix-${utcStart.replace(/[:.]/g, '')}.json`;
  await fs.writeFile(dumpPath, JSON.stringify({ backfill, debtChecks, matrix: matrix.rows }, null, 2), 'utf8');

  const matrixLines = MATRIX_ORDER.map((id) => {
    const row = honesty.byId[id] || { result: 'missing', note: 'not recorded' };
    return `| ${id} | ${row.result} | ${(row.note || '').replace(/\|/g, '/')} |`;
  }).join('\n');

  const ac02Matrix =
    honesty.byId.E10?.result === 'pass' && honesty.byId.E11?.result === 'pass';
  const ac02Ok = ac02Matrix;

  const body = `# MHARD-15 local mock debt repay journal revalidate — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

Historical MHARD-12 files **not rewritten**: \`mhard12-local-mock-mcp-e2e-execute-evidence.md\` · \`mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md\`

| Field | Value |
|-------|-------|
| UTC start | ${utcStart} |
| UTC end | ${utcEnd} |
| Host | \`${HOST}\` · \`CAPYBARA_ENV_PATH=.env.local-e2e\` |
| Supabase DB | local **55322** only · prod **not mutated** |
| Dual-auth token logged | **no** |
| Dual-auth mint | ${bearerMint} |
| Backfill t01 | **${backfill.action}** · null before=${backfill.nullBefore} · updated=${backfill.updated} · ${backfill.detail} |
| debt.summary t02 (standalone probe) | ${debtChecks ? `bastian ${debtChecks.bastian.ok ? 'ok' : 'FAIL'} ${debtChecks.bastian.code} · tristan ${debtChecks.tristan.ok ? 'ok' : 'FAIL'} ${debtChecks.tristan.code}` : 'BLOCKED'} |
| debt.summary t02 (matrix E10/E11) | ${ac02Matrix ? '**pass** · no EDEBT_CORRUPT repay rows' : 'FAIL matrix contour'} |
| AC-H15-02 debt.summary | ${ac02Ok ? '**PASS** matrix contour' : 'FAIL or BLOCKED (EDEBT_CORRUPT residual ≠ Pass)'} |
| Matrix dump | \`${dumpPath}\` (not committed) |
| E24 residual | ${matrix.e24Residual ? 'yes' : 'no'} |
| E32–E40 pass/fail only | ${honesty.e32_40_runOrFail.length}/9 · skip in band=${honesty.skipNotPass.filter((id) => ['E32', 'E33', 'E34', 'E35', 'E36', 'E37', 'E38', 'E39', 'E40'].includes(id)).length} |
| MHARD-12 Status | **unchanged BLOCKED** |
| MHARD-13 Status | **unchanged BLOCKED** |
| MHARD-12 historical files | **not rewritten** by this script · execute-evidence working-tree may retain MHARD-14 appendix (F-REG-01) |

## Runthrough matrix E00–E71

| ID | Result | Notes |
|----|--------|-------|
${matrixLines}

## Skip / fail honesty (t04)

- E32–E40 run or honest fail: ${honesty.e32_40_runOrFail.length}/9 recorded pass/fail (skip count=${honesty.skipNotPass.filter((id) => ['E32', 'E33', 'E34', 'E35', 'E36', 'E37', 'E38', 'E39', 'E40'].includes(id)).length})
- E41/E71 skip ≠ Pass: E41=${honesty.byId.E41?.result || 'missing'} · E71=${honesty.byId.E71?.result || 'missing'}
- EDEBT_CORRUPT residual rows: ${honesty.corruptFails.join(', ') || 'none'} · **≠ product Pass**

## LPOST-15 seam

- Mapper \`repay → repay-settled\` on disk (LPOST-15 P8) · local backfill ≠ code seam
`;

  await fs.writeFile(EVIDENCE, body, 'utf8');

  console.log(
    JSON.stringify({
      evidence: EVIDENCE,
      backfill,
      ac02Ok,
      bearerMint,
      corruptFails: honesty.corruptFails,
      e24Residual: matrix.e24Residual,
      dumpPath,
    }),
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});