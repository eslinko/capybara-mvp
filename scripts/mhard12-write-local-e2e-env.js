'use strict';

/**
 * Write gitignored `.env.local-e2e` from `supabase status` (MHARD-12). Does not print secrets.
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, '.env.local-e2e');

const LOCAL_BEARER =
  'local-mhard12-bearer-signing-secret-32';

async function main() {
  const { stdout } = await execFileAsync(
    'supabase',
    ['status', '-o', 'env'],
    { cwd: ROOT },
  );
  const map = {};
  for (const line of stdout.split('\n')) {
    const m = /^([A-Z0-9_]+)="?(.*)"?$/.exec(line.trim());
    if (m) map[m[1]] = m[2].replace(/^"|"$/g, '');
  }
  const url = map.API_URL || map.SUPABASE_URL || 'http://127.0.0.1:55321';
  const secret =
    map.SERVICE_ROLE_KEY || map.SUPABASE_SERVICE_ROLE_KEY || map.SECRET_KEY;
  if (!secret) {
    throw new Error('supabase status missing service role key (stack down?)');
  }
  const body = `# MHARD-12 generated — gitignored · Soft≠Live · do not commit
PORT=18080
CAPY_MODE=mock
CAPY_MCP_ENABLED=1
SUPABASE_URL=${url}
SUPABASE_SECRET_KEY=${secret}
CAPY_BEARER_SECRET=${LOCAL_BEARER}
CAPY_RPC_URL=http://127.0.0.1:8545
CAPY_CHAIN_ID=84532
CAPY_TOKEN_ADDRESS=0x0000000000000000000000000000000000000001
CAPY_POOL_ADDRESS=0x0000000000000000000000000000000000000002
`;
  await fs.writeFile(OUT, body, 'utf8');
  console.log(JSON.stringify({ ok: true, path: OUT, supabaseUrl: url }));
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});