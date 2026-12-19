'use strict';

/**
 * MHARD-14 Soft≠Live — targeted payout.daily Phase A/B on local host (Bearer never logged).
 * Out of scope: full E00–E71 matrix re-run.
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { mintLocalBearer } = require('./mhard12-local-auth-mint');
const { HOST_DEFAULT, parseToolPayload } = require('./mhard12-matrix-e2e');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const HOST = process.env.MHARD_HOST || HOST_DEFAULT;
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard14-payout-daily-phase-b-persist-evidence.md',
);
const MCP_ACCEPT = 'application/json, text/event-stream';

async function curl(args) {
  const { stdout } = await execFileAsync('curl', args, { timeout: 90000 });
  return stdout;
}

async function mcpJson(body, bearer) {
  const headers = [
    '-H',
    `Accept: ${MCP_ACCEPT}`,
    '-H',
    'Content-Type: application/json',
  ];
  if (bearer) {
    headers.push('-H', `Authorization: Bearer ${bearer}`);
  }
  const raw = await curl([
    '-sS',
    ...headers,
    '-X',
    'POST',
    `${HOST}/mcp`,
    '-d',
    JSON.stringify(body),
  ]);
  return JSON.parse(raw);
}

function errCode(payload) {
  if (!payload || payload.ok !== false) return '';
  return String(payload.error || payload.code || '');
}

function redactPayload(payload) {
  const s = JSON.stringify(payload);
  return s
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')
    .slice(0, 2000);
}

async function toolCall(name, args, bearer, rpcId) {
  const mcpResp = await mcpJson(
    {
      jsonrpc: '2.0',
      id: rpcId,
      method: 'tools/call',
      params: { name, arguments: args || {} },
    },
    bearer,
  );
  return parseToolPayload(mcpResp);
}

async function main() {
  const started = new Date().toISOString();
  const envPath = path.join(ROOT, process.env.CAPYBARA_ENV_PATH || '.env.local-e2e');
  const dumpPath = path.join(
    '/tmp',
    `mhard14-payout-daily-probe-${started.replace(/[:.]/g, '-')}.json`,
  );

  const healthCode = String(
    await curl(['-sS', '-o', '/dev/null', '-w', '%{http_code}', `${HOST}/health`]),
  ).trim();

  const auth = await mintLocalBearer({ host: HOST, envPath });
  const summary = {
    started,
    host: HOST,
    healthCode,
    authOk: auth.ok,
    phaseA: null,
    phaseB: null,
    e24: null,
  };

  let rpcId = 9100;
  if (!auth.ok) {
    summary.blocked = auth.error || 'DualAuth unavailable';
  } else {
    const phaseA = await toolCall('payout.daily', { wallet: 'bastian' }, auth.token, rpcId++);
    summary.phaseA = {
      needs_confirm: !!phaseA.needs_confirm,
      has_token: !!phaseA.confirm_token,
      ok: phaseA.ok !== false,
      error: errCode(phaseA) || null,
    };

    if (phaseA.needs_confirm && phaseA.confirm_token) {
      const phaseB = await toolCall(
        'payout.daily',
        { wallet: 'bastian', confirmToken: phaseA.confirm_token },
        auth.token,
        rpcId++,
      );
      const code = errCode(phaseB);
      const msg = String(phaseB.message || '');
      let e24;
      if (phaseB.ok && !code) {
        e24 = 'pass';
      } else if (code === 'EJOURNAL_PERSIST_FAILED' || msg.includes('LPOST-02')) {
        e24 = 'residual';
      } else {
        e24 = 'fail';
      }
      summary.phaseB = {
        ok: phaseB.ok === true,
        error: code || null,
        e24,
        redacted: redactPayload(phaseB),
      };
      summary.e24 = e24;
    } else {
      summary.phaseB = { skipped: true, reason: 'Phase A missing needs_confirm' };
      summary.e24 = 'skip';
    }
  }

  summary.finished = new Date().toISOString();
  await fs.writeFile(dumpPath, JSON.stringify(summary, null, 2), 'utf8');

  const ac01 = summary.phaseA?.needs_confirm ? 'pass' : 'fail';
  const ac02 =
    summary.e24 === 'pass'
      ? 'pass'
      : summary.e24 === 'residual' || summary.e24 === 'fail'
        ? 'fail'
        : 'blocked';
  const overall =
    ac01 === 'pass' && ac02 === 'pass'
      ? 'EXECUTE OK Soft≠Live (≠ product Pass · ≠ REQ-15 Accept)'
      : summary.blocked
        ? `BLOCKED (${summary.blocked})`
        : 'FAIL or residual (honest · ≠ invent Pass)';

  const md = `# MHARD-14 payout.daily Phase B persist — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ flip MHARD-12/13 Status**

| Field | Value |
|-------|-------|
| UTC probe | ${summary.finished} |
| Overall | **${overall}** |
| AC-H14-01 Phase A needs_confirm | ${ac01} |
| AC-H14-02 Phase B persist | ${ac02} |
| Host ${HOST}/health | HTTP ${healthCode} |
| Env | \`${path.basename(envPath)}\` |
| Bearer logged | **no** |
| Bearer mint | ${auth.ok ? 'local challenge→verify ok (token redacted)' : `blocked: ${summary.blocked || auth.error}`} |
| Prod DB / Railway | **not mutated** |
| Matrix full re-run | **out of scope** (targeted probe only) |
| Dump (local) | \`${dumpPath}\` |

## payout.daily targeted run

| Step | Result | Notes |
|------|--------|-------|
| Phase A | ${ac01} | needs_confirm=${summary.phaseA?.needs_confirm ?? 'n/a'} |
| Phase B | ${ac02} | e24=${summary.e24 ?? 'n/a'} · code=${summary.phaseB?.error ?? '—'} |

## E24 honesty (AC-H14-03)

- MHARD-14 probe e24=${summary.e24 ?? 'n/a'} · ${summary.e24 === 'pass' ? '≠ residual Pass path' : 'documented FAIL/residual with host code if present'}
- Prior MHARD-12 matrix E24 residual row @ \`mhard12-local-mock-mcp-e2e-execute-evidence.md\` remains historical unless superseded by honest re-probe note below.

## Disposition recast (AC-H14-04)

| Row | Root | Notes |
|-----|------|-------|
| MHARD-13 historical | **data** | unchanged @ mhard13 evidence L18 |
| MHARD-14 ${summary.finished.slice(0, 10)} | **${summary.e24 === 'pass' ? 'code/persist seam closed on contour' : 'persist seam / code'}** | Phase B ${ac02} · LPOST-14 batch seam on packages · local mock only |

## Re-gate lock (AC-H14-05)

- MHARD-12 / MHARD-13 pipeline Status remain **BLOCKED** this wave · MHARD-12 product re-gate only after live E24 ok (Scope).

## Locks

- F-HYG-01 does not close E24
- Soft≠Live · local mock ≠ \`gfl_reality\` Live Pass
`;

  await fs.writeFile(EVIDENCE, md, 'utf8');
  console.log(
    JSON.stringify({
      ok: ac01 === 'pass' && ac02 === 'pass',
      evidence: path.relative(ROOT, EVIDENCE),
      dump: dumpPath,
      ac01,
      ac02,
      e24: summary.e24,
    }),
  );
  process.exit(ac01 === 'pass' && ac02 === 'pass' ? 0 : 1);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(2);
});