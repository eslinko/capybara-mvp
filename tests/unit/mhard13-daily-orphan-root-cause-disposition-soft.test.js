'use strict';

/**
 * MHARD-13 Soft≠Live — inventory honesty · persist-path · disposition · gate lock.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { execFileSync } = require('child_process');
const {
  writeActivityJournalPayload,
} = require('../../packages/core/src/journals/ledgerWriterFromJournalPayload');
const { buildLedgerMigratePlan } = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const ROOT = path.join(__dirname, '../..');
const EVIDENCE = path.join(
  ROOT,
  'docs/manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md',
);
const MHARD12 = path.join(
  ROOT,
  'docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md',
);
const PROBE = path.join(ROOT, 'scripts/mhard13-probe-journal-inventory.js');
const PLAN = path.join(ROOT, 'packages/core/src/journals/ledgerJsonMigratePlan.js');
const ARCH04 = path.join(
  ROOT,
  'docs/architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md',
);

const TS = '2026-10-07T12:00:00.000Z';

describe('MHARD-13 daily orphan root-cause disposition Soft≠Live', () => {
  it('t02 Soft: persist-path hits LPOST-02 via writer (AC-H13-03)', async () => {
    try {
      await writeActivityJournalPayload(null, {
        mode: 'mock',
        payload: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-07',
          expected: '500',
          actual: '100',
          timestamp: TS,
          mode: 'mock',
        },
      });
      expect.fail('expected persist fail');
    } catch (err) {
      expect(err.code).to.equal('EJOURNAL_PERSIST_FAILED');
      expect(String(err.message)).to.match(/orphan day with positive debt/i);
    }
    const mapperOnly = buildLedgerMigratePlan([
      {
        source: 'file',
        fileBasename: 'tristan.ndjson',
        json: {
          type: 'day',
          wallet: 'tristan',
          date: '2026-10-07',
          expected: '500',
          actual: '100',
          timestamp: TS,
          mode: 'mock',
        },
      },
    ]);
    expect(mapperOnly.ok).to.equal(false);
  });

  it('t01/t03/t04 Soft: probe evidence inventory BLOCKED · disposition data · gate unchanged (AC-H13-01/02/04/05)', () => {
    execFileSync(process.execPath, [PROBE], {
      cwd: ROOT,
      stdio: 'pipe',
      env: { ...process.env, PGPASSWORD: 'postgres' },
    });
    const text = fs.readFileSync(EVIDENCE, 'utf8');
    expect(text).to.match(/Overall \| \*\*BLOCKED\*\*/);
    expect(text).to.match(
      /Journal inventory \| \*\*(BLOCKED empty SoT|recorded \(postgres \+ archive LPOST payment days\))\*\*/,
    );
    expect(text).to.match(/Archive NDJSON \|/);
    expect(text).to.match(/child \| period \| day rows \| payment days/);
    expect(text).to.match(/\| tristan \| 2026-09-30\.\.2026-10-23 \| 24 \| 24 \|/);
    expect(text).to.match(/Disposition \| \*\*data/);
    expect(text).to.match(/Code fix t04 \| \*\*waived\*\*/);
    expect(text).to.match(/LPOST-02 gate \| \*\*unchanged\*\*/);
    expect(text).to.match(/Prod dump \/ Railway \| \*\*not used\*\*/);
    expect(text).to.match(/E24 bind \(MHARD-12\) \| Present — MHARD-12 E24 residual row/);
    const m12 = fs.readFileSync(MHARD12, 'utf8');
    expect(m12).to.match(/\|\s*E24\s*\|\s*residual\s*\|/);
    const planSrc = fs.readFileSync(PLAN, 'utf8');
    expect(planSrc).to.match(/orphan day with positive debt/);
    expect(planSrc).to.not.match(/silent.*disable.*LPOST-02/i);
  });

  it('t05 Soft: arch MHARD-13 seam documented (AC-H13-05)', () => {
    const arch = fs.readFileSync(ARCH04, 'utf8');
    expect(arch).to.match(/MHARD-13/);
    expect(arch).to.match(/mhard13-daily-orphan-root-cause-disposition/);
    expect(arch).to.match(/Silent disable of LPOST-02 is forbidden/);
  });
});