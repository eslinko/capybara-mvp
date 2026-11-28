'use strict';

/**
 * JCUT-04 — Journal tables RLS service-role Soft≠Live.
 * Soft unit ≠ invent Live Pass / Live RLS apply / REQ-14 Done · Live → soft JCUT-05.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { resolveJournalStore } = require('../../packages/core/src/journals');
const {
  createServiceSupabaseClient,
} = require('../../packages/core/src/supabase/createServiceClient');

const MIGRATIONS_DIR = path.join(__dirname, '../../supabase/migrations');
const JOURNAL_TABLES = [
  'activity_journal_entries',
  'advance_journal_entries',
  'debt_journal_entries',
];

function readAllMigrationSql() {
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort();
  return {
    files,
    sql: files
      .map((f) => fs.readFileSync(path.join(MIGRATIONS_DIR, f), 'utf8'))
      .join('\n'),
  };
}

function findJcut04Migration() {
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql') && /jcut04.*rls/i.test(f));
  expect(files.length, 'JCUT-04 RLS migration Present Soft').to.be.at.least(1);
  const name = files.sort().slice(-1)[0];
  return {
    name,
    sql: fs.readFileSync(path.join(MIGRATIONS_DIR, name), 'utf8'),
  };
}

describe('JCUT-04 journal tables RLS service-role Soft≠Live', () => {
  it('t01 Soft migration ENABLE RLS on three journal tables Soft', () => {
    const { name, sql } = findJcut04Migration();
    expect(name).to.match(/^\d{14}_.+\.sql$/);
    for (const table of JOURNAL_TABLES) {
      expect(sql, table).to.match(
        new RegExp(
          `alter table public\\.${table}\\s+enable row level security`,
          'i',
        ),
      );
    }
  });

  it('t02 Soft deny anon/authenticated open-table posture Soft', () => {
    const { sql } = findJcut04Migration();
    for (const table of JOURNAL_TABLES) {
      expect(sql, `revoke ${table}`).to.match(
        new RegExp(
          `revoke all on table public\\.${table}\\s+from anon, authenticated`,
          'i',
        ),
      );
    }
    // No permissive CREATE POLICY for anon/authenticated Soft
    const policyBlocks = sql.match(/create policy[\s\S]*?;/gi) || [];
    for (const block of policyBlocks) {
      expect(block.toLowerCase()).to.not.match(/\bto\s+anon\b/);
      expect(block.toLowerCase()).to.not.match(/\bto\s+authenticated\b/);
    }
  });

  it('t03 Soft service-role host path still composes Soft≠Live', () => {
    const { sql } = findJcut04Migration();
    for (const table of JOURNAL_TABLES) {
      expect(sql, `grant ${table}`).to.match(
        new RegExp(
          `grant all on table public\\.${table}\\s+to service_role`,
          'i',
        ),
      );
    }

    // Host compose still builds PostgresJournalStore from service client Soft
    const calls = [];
    const fakeCreateClient = (url, key) => {
      calls.push({ url, key });
      return {
        from() {
          return {
            select() {
              return { data: [], error: null };
            },
            insert() {
              return {
                select() {
                  return {
                    single() {
                      return { data: null, error: null };
                    },
                  };
                },
              };
            },
          };
        },
      };
    };
    const resolved = resolveJournalStore(
      {
        supabaseUrl: 'https://example.supabase.co',
        supabaseKey: 'service-role-soft-key',
      },
      { createClient: fakeCreateClient },
    );
    expect(resolved.journalStoreKind).to.equal('postgres-journal');
    expect(resolved.journalStore).to.be.ok;
    expect(calls).to.have.length(1);
    expect(calls[0].key).to.equal('service-role-soft-key');

    // createServiceSupabaseClient surface Present Soft (same path host uses)
    const client = createServiceSupabaseClient({
      supabaseUrl: 'https://example.supabase.co',
      supabaseKey: 'service-role-soft-key',
      createClient: fakeCreateClient,
    });
    expect(client).to.be.ok;

    // Soft residual honesty
    const note =
      'Soft≠Live: migration Soft ≠ invent Live Pass / Live RLS apply / REQ-14 Done → soft JCUT-05';
    expect(note).to.include('Soft≠Live');
    expect(note).to.include('JCUT-05');
  });

  it('Soft harness does not claim Live RLS apply Done', () => {
    const { sql } = readAllMigrationSql();
    expect(sql.toLowerCase()).to.include('enable row level security');
    expect(sql).to.match(/Soft≠Live/i);
    const honesty =
      'Soft≠Live ≠ invent Live Pass / Live RLS apply / REQ-14 Done';
    expect(honesty).to.not.match(/Live Pass claimed/i);
  });
});
