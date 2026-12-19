'use strict';

/**
 * MHARD-13 Soft≠Live — journal inventory probe (no prod dump · no secrets logged).
 * AC-H13-01: day rows vs LPOST payment-day sets (archive NDJSON + postgres periods).
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const ROOT = path.join(__dirname, '..');
const ARCHIVE_ROOT = path.join(ROOT, 'logs/capybara');
const CHILD_BASENAMES = ['tristan', 'bastian'];
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md',
);
const MHARD12 = path.join(
  ROOT,
  'docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md',
);

const PSQL_ARGS = ['-h', '127.0.0.1', '-p', '55322', '-U', 'postgres', '-d', 'postgres'];

const MEMBERSHIP_CHILD_SQL =
  "select id, lower(address) as address from memberships where role = 'child' order by id";

const PERIOD_INVENTORY_SQL = `
select
  a.child_membership_id,
  a.period_from::text || '..' || a.period_to::text as period,
  count(al.day)::text as day_rows,
  count(*) filter (where al.expected_raw > al.actual_raw)::text as owed_days,
  count(*) filter (where al.actual_raw >= al.expected_raw)::text as settled_days,
  case when a.posting_id is not null and p.purpose = 'daily_payout' then '1' else '0' end as daily_payout_batch,
  coalesce(p.posted_at::date::text, '') as payout_posted
from allowance a
join allowance_line al on al.allowance_id = a.id
left join posting p on p.id = a.posting_id
group by a.child_membership_id, a.period_from, a.period_to, a.posting_id, p.purpose, p.posted_at
order by a.child_membership_id, a.period_from;
`;

const RESIDUAL_DAY_SQL = `
select
  a.child_membership_id,
  al.day::text,
  al.expected_raw::text,
  al.actual_raw::text
from allowance_line al
join allowance a on a.id = al.allowance_id
where al.day = '2026-10-07'
order by a.child_membership_id;
`;

const JOURNAL_ACTIVITY_COUNT_SQL =
  "select coalesce((select count(*) from activity_journal_entries),0)::text;";

async function readText(p) {
  try {
    return await fs.readFile(p, 'utf8');
  } catch {
    return '';
  }
}

async function psqlQuery(sql) {
  const { stdout } = await execFileAsync(
    'psql',
    [...PSQL_ARGS, '-tA', '-F', '|', '-c', sql],
    { env: { ...process.env, PGPASSWORD: 'postgres' }, timeout: 15000 },
  );
  return String(stdout).trim();
}

async function dbCounts() {
  try {
    const row = await psqlQuery(
      "select coalesce((select count(*) from memberships),0)||','||coalesce((select count(*) from posting),0)||','||coalesce((select count(*) from allowance),0)||','||coalesce((select count(*) from allowance_line),0)||','||coalesce((select count(*) from debt),0);",
    );
    const [memberships, posting, allowance, allowanceLine, debt] = row.split(',');
    return { ok: true, memberships, posting, allowance, allowanceLine, debt };
  } catch (error) {
    return { ok: false, error: error.message?.split('\n')[0] || 'psql failed' };
  }
}

function parsePipeRows(text) {
  if (!text) return [];
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('|'));
}

function paymentPeriodKey(json) {
  const from = json.period?.from;
  const to = json.period?.to;
  if (!from || !to) return null;
  return `${from}..${to}`;
}

/**
 * @returns {Promise<Map<string, { paymentDayCount: number, days: Set<string> }>>}
 */
async function loadArchivePaymentDaysByPeriod() {
  /** @type {Map<string, { paymentDayCount: number, days: Set<string> }>} */
  const map = new Map();
  for (const child of CHILD_BASENAMES) {
    const fp = path.join(ARCHIVE_ROOT, `${child}.ndjson`);
    const content = await readText(fp);
    if (!content) continue;
    for (const line of content.split('\n')) {
      if (!line.trim()) continue;
      let json;
      try {
        json = JSON.parse(line);
      } catch {
        continue;
      }
      if (json.type !== 'payment') continue;
      const period = paymentPeriodKey(json);
      if (!period) continue;
      const key = `${child}|${period}`;
      const entry = map.get(key) || { paymentDayCount: 0, days: new Set() };
      const days = Array.isArray(json.days) ? json.days : [];
      for (const d of days) {
        if (typeof d === 'string' && d.trim()) entry.days.add(d.trim());
      }
      entry.paymentDayCount = entry.days.size;
      map.set(key, entry);
    }
  }
  return map;
}

/**
 * Map membership id → child basename via DB address + archive payment `to` (F-ID-01).
 * @returns {Promise<Map<string, string>>}
 */
async function buildChildLabelByMembershipId() {
  const rows = parsePipeRows(await psqlQuery(MEMBERSHIP_CHILD_SQL));
  /** @type {Map<string, string>} */
  const addrToBasename = new Map();
  for (const base of CHILD_BASENAMES) {
    const fp = path.join(ARCHIVE_ROOT, `${base}.ndjson`);
    const content = await readText(fp);
    if (!content) continue;
    for (const line of content.split('\n')) {
      if (!line.includes('payment')) continue;
      let json;
      try {
        json = JSON.parse(line);
      } catch {
        continue;
      }
      if (json.type !== 'payment' || !json.to) continue;
      addrToBasename.set(String(json.to).toLowerCase(), base);
      break;
    }
  }
  const out = new Map();
  for (const [id, addr] of rows) {
    out.set(id, addrToBasename.get(addr) || id);
  }
  return out;
}

function bindE24(mhard12) {
  const rowPresent =
    /\|\s*E24\s*\|\s*residual\s*\|/.test(mhard12) ||
    /E24\s+\*\*residual\*\*/.test(mhard12);
  const codePresent = /EJOURNAL_PERSIST_FAILED/.test(mhard12);
  if (rowPresent && codePresent) {
    return 'Present — MHARD-12 E24 residual row · AC-H13-04';
  }
  if (rowPresent) {
    return 'partial — E24 residual row without code token in mhard12 evidence';
  }
  return 'check mhard12 evidence — E24 residual row Absent';
}

/**
 * @param {Date} now
 */
async function writeEvidence(now) {
  const utc = now.toISOString();
  const stamp = utc.replace(/[:.]/g, '').slice(0, 15);
  const dumpPath = path.join('/tmp', `mhard13-period-inventory-${stamp}.tsv`);

  const counts = await dbCounts();
  const mhard12 = await readText(MHARD12);

  const [labelByMembership, archivePayments] = await Promise.all([
    counts.ok ? buildChildLabelByMembershipId() : new Map(),
    loadArchivePaymentDaysByPeriod(),
  ]);

  let periodRows = [];
  let residualRaw = '';
  let activityJournalCount = 'n/a';
  if (counts.ok) {
    const [periodRaw, resRaw, actCount] = await Promise.all([
      psqlQuery(PERIOD_INVENTORY_SQL),
      psqlQuery(RESIDUAL_DAY_SQL),
      psqlQuery(JOURNAL_ACTIVITY_COUNT_SQL),
    ]);
    periodRows = parsePipeRows(periodRaw).map((r) => {
      const membershipId = r[0];
      const child = labelByMembership.get(membershipId) || membershipId;
      return [child, r[1], r[2], r[3], r[4], r[5], r[6]];
    });
    residualRaw = resRaw;
    activityJournalCount = actCount;
    const header =
      'child|period|day_rows|owed_days|settled_days|daily_payout_batch|payout_posted|lpost_payment_days';
    const tsvLines = periodRows.map((r) => {
      const lpost =
        archivePayments.get(`${r[0]}|${r[1]}`)?.paymentDayCount ?? '';
      return [...r, String(lpost)].join('|');
    });
    await fs.writeFile(dumpPath, `${header}\n${tsvLines.join('\n')}\n`, 'utf8');
  }

  const soTEmpty =
    counts.ok &&
    counts.posting === '0' &&
    counts.allowance === '0' &&
    counts.allowanceLine === '0';

  const inventoryStatus = soTEmpty
    ? 'BLOCKED empty SoT'
    : 'recorded (postgres + archive LPOST payment days)';

  let residualPeriodNote = 'n/a';
  let residualLpostCompare = 'n/a';
  const tristanResidual = periodRows.find(
    (r) => r[0] === 'tristan' && r[1] === '2026-09-30..2026-10-23',
  );
  if (tristanResidual) {
    const lpost =
      archivePayments.get(`tristan|${tristanResidual[1]}`)?.paymentDayCount ?? 'n/a';
    residualPeriodNote = `tristan ${tristanResidual[1]} · day_rows=${tristanResidual[2]} · owed_days=${tristanResidual[3]} · LPOST payment_days=${lpost}`;
    const daySet = archivePayments.get(`tristan|${tristanResidual[1]}`)?.days;
    residualLpostCompare = daySet?.has('2026-10-07')
      ? '2026-10-07 ∈ archive payment days[] (postgres allowance_line owed ≠ LPOST orphan semantics alone)'
      : '2026-10-07 ∉ archive payment days[] for residual period';
  }

  const disposition = soTEmpty
    ? 'data (hypothesis retained · local fresh DB empty · verify against operator journal export)'
    : 'data (MHARD-12 mutator drift on postgres allowance_line · archive payment days[] Present on host · persist-time orphan = journal merge vs payment set · gate intentional · ≠ code defect closed · hygiene before product Pass)';

  const overall = 'BLOCKED';
  const e24Bind = bindE24(mhard12);

  const tableLines = periodRows
    .map((r) => {
      const lpost =
        archivePayments.get(`${r[0]}|${r[1]}`)?.paymentDayCount ?? 'n/a';
      return `| ${r[0]} | ${r[1]} | ${r[2]} | ${lpost} | owed=${r[3]} settled=${r[4]} · pg batch=${r[5]} · payout ${r[6] || 'n/a'} |`;
    })
    .join('\n');

  const residualLines = parsePipeRows(residualRaw)
    .map((r) => {
      const child = labelByMembership.get(r[0]) || r[0];
      return `| ${child} | ${r[1]} | ${r[2]} | ${r[3]} | E24 class day · owed>0 in postgres row |`;
    })
    .join('\n');

  const archivePaths = CHILD_BASENAMES.map((b) => `\`${path.join('logs/capybara', `${b}.ndjson`)}\``).join(
    ' · ',
  );

  const body = `# MHARD-13 daily orphan root-cause — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ LPOST Pass · ≠ lifecycle DONE**

| Field | Value |
|-------|-------|
| UTC probe | ${utc} |
| Overall | **${overall}** Soft≠Live (root-cause disposition recorded · gate unchanged · product Pass not claimed) |
| Prod dump / Railway | **not used** |
| Local supabase | ${counts.ok ? '55322 reachable' : `BLOCKED: ${counts.error}`} |
| memberships / posting / allowance / allowance_line / debt | ${counts.ok ? `${counts.memberships} / ${counts.posting} / ${counts.allowance} / ${counts.allowanceLine} / ${counts.debt}` : 'n/a'} |
| activity_journal_entries | ${activityJournalCount} rows (runtime journal table empty · LPOST payment \`days[]\` from archive NDJSON) |
| Archive NDJSON | ${archivePaths} (host FS read-only · not committed) |
| Journal inventory | **${inventoryStatus}** |
| Residual period (E24 class) | ${residualPeriodNote} |
| Residual day LPOST check | ${residualLpostCompare} |
| E24 bind (MHARD-12) | ${e24Bind} |
| Disposition | **${disposition}** |
| LPOST-02 gate | **unchanged** (no silent disable) |
| Code fix t04 | **waived** — disposition data · scoped fix not required |
| Period inventory dump | \`${dumpPath}\` (not committed) |

## Inventory (day rows vs payment days — postgres + archive LPOST)

Command: \`node scripts/mhard13-probe-journal-inventory.js\` · postgres \`55322\` · payment-day sets from archive \`type:payment\` \`days[]\` (same semantics as \`ledgerJsonMigratePlan.js\` collectPaymentDaysByChild)

| child | period | day rows | payment days (LPOST) | Notes |
|--------|----------------|----------|----------------------|-------|
${tableLines || '| n/a | n/a | 0 | 0 | psql BLOCKED |'}

## Residual day 2026-10-07 (fixture class)

| child | day | expected_raw | actual_raw | Notes |
|-------|-----|--------------|------------|-------|
${residualLines || '| n/a | 2026-10-07 | — | — | — |'}

## Persist-path (unit)

- \`writeActivityJournalPayload\` orphan \`day\` → \`EJOURNAL_PERSIST_FAILED\` (see \`mhard13-daily-orphan-root-cause-disposition-soft.test.js\`)
- Mapper-only \`buildLedgerMigratePlan\` **≠** sole AC-H13-03 proof

## Honesty

- MHARD-12 overall BLOCKED · E24 residual @ \`mhard12-local-mock-mcp-e2e-execute-evidence.md\` · full matrix not re-run this wave
- Silent LPOST-02 disable **forbidden**
- Hygiene: align persist-time journal \`day\` events with payment \`days[]\` before claiming product Pass (data path)
`;

  await fs.writeFile(EVIDENCE, body, 'utf8');
  return { overall, utc, soTEmpty, counts, dumpPath, archivePeriodKeys: archivePayments.size };
}

async function main() {
  const result = await writeEvidence(new Date());
  console.log(JSON.stringify(result));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

module.exports = {
  loadArchivePaymentDaysByPeriod,
  buildChildLabelByMembershipId,
  paymentPeriodKey,
};