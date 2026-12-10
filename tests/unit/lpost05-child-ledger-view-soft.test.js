'use strict';

/**
 * LPOST-05 Soft≠Live — v_child_ledger_columns posting migration fidelity.
 * Scope: repo SQL file scan ≠ Live PG query. Soft unit ≠ invent Live Pass / REQ-17 Done / DROP Done.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const migrationsDir = path.join(__dirname, '../../supabase/migrations');

function readMigration(globPart) {
  const name = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.includes(globPart))
    .sort()
    .pop();
  expect(name, `migration *${globPart}* Present`).to.be.a('string');
  return fs.readFileSync(path.join(migrationsDir, name), 'utf8');
}

const lpost05Sql = readMigration('lpost05_v_child_ledger_columns');
const jnorm13Path = path.join(
  migrationsDir,
  '20261208152533_jnorm13_v_child_ledger_columns.sql',
);
const jnorm13Sql = fs.readFileSync(jnorm13Path, 'utf8');

const LEGACY_JOURNALS = [
  'activity_journal_entries',
  'debt_journal_entries',
  'advance_journal_entries',
];

describe('LPOST-05 child ledger view Soft≠Live', () => {
  it('AC-LPOST-05a migration Present · v_child_ledger_columns · posting · gfl_reality child Soft≠Live', () => {
    expect(lpost05Sql).to.match(
      /create\s+or\s+replace\s+view\s+public\.v_child_ledger_columns/i,
    );
    expect(lpost05Sql).to.match(/\bfrom\s+public\.posting\s+p\b/i);
    expect(lpost05Sql).to.include("m.role = 'child'");
    expect(lpost05Sql).to.include("p.mode = 'gfl_reality'");
  });

  it('AC-LPOST-05b captions from allowance and assessment Soft≠Live', () => {
    expect(lpost05Sql).to.match(
      /left\s+join\s+public\.allowance\s+alw[\s\S]*alw\.posting_id\s*=\s*p\.id/i,
    );
    expect(lpost05Sql).to.match(
      /when\s+p\.purpose\s*=\s*'daily_payout'\s+then\s+alw\.comment/i,
    );
    expect(lpost05Sql).to.match(
      /left\s+join\s+public\.assessment\s+asm[\s\S]*asm\.posting_id\s*=\s*p\.id/i,
    );
    expect(lpost05Sql).to.match(
      /when\s+p\.purpose\s*=\s*'activity_payout'\s+then\s+asm\.comment/i,
    );
    expect(lpost05Sql).to.not.match(/\ballowance_line\b/i);
  });

  it('AC-LPOST-05c no legacy journal table names in LPOST-05 migration Soft≠Live', () => {
    for (const table of LEGACY_JOURNALS) {
      expect(lpost05Sql).to.not.include(table);
    }
    for (const table of LEGACY_JOURNALS) {
      expect(jnorm13Sql).to.include(table);
    }
  });

  it('t01 jnorm13 history migration untouched Soft≠Live', () => {
    expect(jnorm13Sql).to.match(
      /create\s+or\s+replace\s+view\s+public\.v_child_ledger_columns/i,
    );
    expect(jnorm13Sql).to.include('activity_journal_entries');
  });

  it('AC-LPOST-05b exclusion · no allowance_line / bare assessment in FROM Soft≠Live', () => {
    expect(lpost05Sql).to.not.match(/\bfrom\s+public\.allowance_line\b/i);
    expect(lpost05Sql).to.not.match(/\bfrom\s+public\.assessment\b/i);
    expect(lpost05Sql).to.match(/\bfrom\s+public\.posting\s+p\b/i);
    expect(lpost05Sql).to.match(/left\s+join\s+public\.assessment\s+asm/i);
  });
});