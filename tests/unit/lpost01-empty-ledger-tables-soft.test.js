'use strict';

/**
 * LPOST-01 Soft≠Live — empty ledger DDL migration fidelity.
 * Soft unit ≠ invent Live migrate Pass / REQ-17 Done.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');

const migrationPath = path.join(
  __dirname,
  '../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql',
);

const TABLES = [
  'posting',
  'allowance',
  'allowance_line',
  'assessment',
  'debt',
  'debt_event',
  'debt_sanction_day',
  'advance',
];

describe('LPOST-01 empty ledger tables Soft≠Live', () => {
  it('AC-LPOST-01a migration Present · eight §4 tables · no family_id Soft≠Live', () => {
    const sql = fs.readFileSync(migrationPath, 'utf8');
    for (const table of TABLES) {
      expect(sql).to.match(new RegExp(`create\\s+table\\s+if\\s+not\\s+exists\\s+public\\.${table}\\b`, 'i'));
    }
    expect(sql).to.not.match(/\bfamily_id\b/);
    expect(sql).to.include('references public.memberships (id)');
  });

  it('AC-LPOST-01b schema constraints in migration Soft≠Live', () => {
    const sql = fs.readFileSync(migrationPath, 'utf8');
    expect(sql).to.include('posting_distinct_memberships');
    expect(sql).to.match(/amount_raw\s+bigint\s+not\s+null\s+check\s*\(\s*amount_raw\s*>\s*0\s*\)/i);
    expect(sql).to.include('debt_event_repay_requires_posting');
    expect(sql).to.include('advance_issue_posting_id_unique');
  });
});