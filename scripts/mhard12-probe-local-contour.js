'use strict';

/**
 * MHARD-12 Soft≠Live — live local contour probe E00–E71 (no Bearer values logged).
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { mintLocalBearer, loadEnvFile } = require('./mhard12-local-auth-mint');
const { runFullMatrix, HOST_DEFAULT } = require('./mhard12-matrix-e2e');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md',
);
const HOST = HOST_DEFAULT;
const MATRIX_ORDER = [
  'E00',
  'E01',
  'E02',
  'E03',
  'E04',
  'E05',
  'E10',
  'E11',
  'E12',
  'E13',
  'E14',
  'E15',
  'E16',
  'E17',
  'E20',
  'E21',
  'E22',
  'E23',
  'E24',
  'E25',
  'E26',
  'E30',
  'E31',
  'E32',
  'E33',
  'E34',
  'E35',
  'E36',
  'E37',
  'E38',
  'E39',
  'E40',
  'E41',
  'E50',
  'E51',
  'E52',
  'E53',
  'E54',
  'E60',
  'E61',
  'E62',
  'E70',
  'E71',
];

async function pathExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/**
 * @param {string[]} args
 */
async function curl(args) {
  const { stdout } = await execFileAsync('curl', args, { timeout: 12000 });
  return stdout;
}

async function curlCode(url) {
  const code = await curl(['-sS', '-o', '/dev/null', '-w', '%{http_code}', url]);
  return String(code).trim();
}

async function curlHealthBody() {
  const raw = await curl(['-sS', `${HOST}/health`]);
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function supabaseRuntime() {
  try {
    const { stdout } = await execFileAsync(
      'supabase',
      ['status', '-o', 'json'],
      { cwd: ROOT, timeout: 12000 },
    );
    const j = JSON.parse(stdout);
    const apiPort = j?.API_URL || '';
    return {
      ok: true,
      api: apiPort.includes('55321') ? '55321' : apiPort || 'up',
    };
  } catch (error) {
    const msg = error.stderr || error.message || 'supabase status failed';
    return { ok: false, error: String(msg).split('\n')[0] };
  }
}

async function dbCounts() {
  try {
    const { stdout } = await execFileAsync(
      'psql',
      [
        '-h',
        '127.0.0.1',
        '-p',
        '55322',
        '-U',
        'postgres',
        '-d',
        'postgres',
        '-tAc',
        "select 'memberships',count(*) from memberships union all select 'posting',count(*) from posting union all select 'allowance_line',count(*) from allowance_line union all select 'allowance',count(*) from allowance;",
      ],
      { env: { ...process.env, PGPASSWORD: 'postgres' }, timeout: 8000 },
    );
    const map = {};
    for (const line of stdout.trim().split('\n')) {
      const [k, v] = line.split('|');
      if (k) map[k] = v;
    }
    return { ok: true, ...map };
  } catch (error) {
    return { ok: false, error: error.message?.split('\n')[0] };
  }
}

/**
 * @param {import('./mhard12-matrix-e2e').runFullMatrix extends (...args: infer A) => Promise<infer R> ? R : never} matrix
 */
function summarize(matrix) {
  const byId = Object.fromEntries(matrix.rows.map((r) => [r.id, r]));
  const p0 = MATRIX_ORDER.slice(0, 6).filter((id) => byId[id]?.result === 'pass')
    .length;
  const executed = MATRIX_ORDER.filter((id) => byId[id]).length;
  const fails = MATRIX_ORDER.filter((id) =>
    ['fail', 'blocked'].includes(byId[id]?.result || ''),
  );
  const e24 = byId.E24;
  let overall = 'BLOCKED';
  let overallNote = 'Soft≠Live';
  if (matrix.e24Residual) {
    overallNote = 'P1/E24 residual documented · ≠ product Pass';
  } else if (fails.length > 0) {
    overallNote = `matrix fails: ${fails.join(', ')}`;
  } else if (p0 === 6 && executed === MATRIX_ORDER.length) {
    overallNote = 'P0+P1 matrix executed · await VAL P4';
  }
  if (e24?.result === 'residual' || matrix.e24Residual) {
    overall = 'BLOCKED';
    overallNote = 'E24 residual · ≠ product Pass';
  } else if (fails.length > 0 || p0 < 6) {
    overall = 'BLOCKED';
  }
  return { p0, executed, fails, overall, overallNote, byId };
}

/**
 * @param {Date} now
 */
async function writeEvidence(now) {
  const utc = now.toISOString();
  const configToml = path.join(ROOT, 'supabase/config.toml');
  const envExample = path.join(ROOT, '.env.local-e2e.example');
  const envLocal = path.join(ROOT, '.env.local-e2e');
  const [hasConfig, hasExample, hasLocal, supa, counts] = await Promise.all([
    pathExists(configToml),
    pathExists(envExample),
    pathExists(envLocal),
    supabaseRuntime(),
    dbCounts(),
  ]);

  let healthCode = '000';
  let healthBody = null;
  let bearerMint = 'not attempted';
  let toolCount = 0;
  /** @type {import('./mhard12-matrix-e2e').runFullMatrix extends (...args: infer _A) => Promise<infer R> ? R : { rows: [], e24Residual: false }} */
  let matrix = { rows: [], e24Residual: false, childMembershipId: '' };

  if (supa.ok) {
    healthCode = await curlCode(`${HOST}/health`);
    if (healthCode === '200') {
      healthBody = await curlHealthBody();
    }
  }

  let env = {};
  let capyMode = '';
  if (hasLocal) {
    env = await loadEnvFile(envLocal);
    capyMode = env.CAPY_MODE || '';
  }

  let token = '';
  if (hasLocal && healthCode === '200' && supa.ok) {
    const mint = await mintLocalBearer({ host: HOST, envPath: envLocal });
    if (mint.ok && mint.token) {
      bearerMint = 'local challenge→verify ok (token redacted)';
      token = mint.token;
      matrix = await runFullMatrix({
        host: HOST,
        bearer: token,
        capyMode,
        healthCode,
        healthBody: healthBody || {},
        hostLocal: HOST.includes('127.0.0.1'),
        familyId: 'fam-4f20746e4f2cb41c',
      });
      const e01 = matrix.rows.find((r) => r.id === 'E01');
      const m = /(\d+) tools/.exec(e01?.note || '');
      if (m) toolCount = Number(m[1]);
    } else {
      bearerMint = `BLOCKED: ${mint.error || 'no token'}`;
    }
  }

  if (!token && matrix.rows.length === 0) {
    for (const id of MATRIX_ORDER) {
      matrix.rows.push({
        id,
        result: 'blocked',
        note: bearerMint.startsWith('BLOCKED') ? bearerMint : 'host/Bearer unavailable',
      });
    }
  }

  const summary = summarize(matrix);
  const stackUp = supa.ok;
  const hostUp = healthCode === '200';
  const ac01 = stackUp ? 'pass' : 'blocked';
  const ac02 = hostUp && hasLocal ? 'pass' : 'blocked';

  const countLine = counts.ok
    ? `memberships=${counts.memberships} posting=${counts.posting} allowance_line=${counts.allowance_line} allowance=${counts.allowance || '?'}`
    : `BLOCKED: ${counts.error}`;

  const failDumps = [];
  for (const id of MATRIX_ORDER) {
    const row = summary.byId[id];
    if (row?.raw) {
      const dumpPath = `/tmp/mhard12-fail-${id}-${utc.replace(/[:.]/g, '')}.json`;
      try {
        await fs.writeFile(dumpPath, row.raw, 'utf8');
        failDumps.push(`${id} → ${dumpPath}`);
      } catch {
        /* /tmp only best-effort */
      }
    }
  }

  const matrixLines = MATRIX_ORDER.map((id) => {
    const row = summary.byId[id] || { result: 'missing', note: 'not recorded' };
    const failRef = failDumps.find((d) => d.startsWith(`${id} `));
    const notes = failRef ? `${row.note} · dump ${failRef.split('→ ')[1]}` : row.note;
    return `| ${id} | ${row.result} | ${notes} |`;
  }).join('\n');

  const body = `# MHARD-12 local mock MCP e2e — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

| Field | Value |
|-------|-------|
| UTC probe | ${utc} |
| Overall | **${summary.overall}** (${summary.overallNote}) |
| AC-H12-01 stack | ${ac01} |
| AC-H12-02 host+env | ${ac02} |
| Local journal SoT | ${countLine} |
| Supabase config | ${hasConfig ? 'Present' : 'Absent'} api **55321** · Amanita **untouched** |
| \`.env.local-e2e\` | ${hasLocal ? 'Present' : 'Absent'} (gitignored) |
| Supabase runtime | ${stackUp ? `up (${supa.api})` : `BLOCKED: ${supa.error}`} |
| Host ${HOST}/health | HTTP ${healthCode} |
| Bearer logged | **no** (this file) |
| Bearer mint | ${bearerMint} |
| Prod DB / Railway | **not mutated** |
| tools/list count | ${toolCount || '—'} |
| Child membership (E16) | ${matrix.childMembershipId || '—'} |
| Matrix P0 pass | ${summary.p0}/6 |
| Matrix rows recorded | ${summary.executed}/${MATRIX_ORDER.length} |

## Runthrough §5 matrix (live host)

| ID | Result | Notes |
|----|--------|-------|
${matrixLines}

## E24 residual honesty

- E24 **residual** (${matrix.e24Residual ? 'yes' : 'no'}) ≠ product Pass · feeds MHARD-13 disposition
- Checklist SSOT: \`docs/manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md\`
- Restore from local dump in \`/tmp\` only — not committed
- Host left **up** for VAL P4 re-probe
`;

  await fs.writeFile(EVIDENCE, body, 'utf8');
  return {
    overall: summary.overall,
    utc,
    stackUp,
    hostUp,
    e24Residual: matrix.e24Residual,
    p0: summary.p0,
    failCount: summary.fails.length,
  };
}

async function main() {
  const result = await writeEvidence(new Date());
  console.log(JSON.stringify(result));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});