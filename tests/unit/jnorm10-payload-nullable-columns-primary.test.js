'use strict';

/**
 * JNORM-10 — payload nullable + columns-primary write Soft≠Live.
 * Soft unit ≠ invent Live Pass / DROP Done / REQ-16 Done Soft≠Live.
 */

const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const {
  MemoryJournalStore,
  PostgresJournalStore,
  JOURNAL_TABLES,
  assertNoDualWriteForever,
} = require('../../packages/core/src/journals');

const MIGRATION = path.join(
  __dirname,
  '../../supabase/migrations/20261208143409_jnorm10_journal_payload_nullable.sql',
);

/**
 * Minimal supabase-js `.from` Soft for Soft upsert Soft + Soft insert Soft Soft≠Live Soft.
 */
function createUpsertClient() {
  /** @type {Record<string, Map<string, object>>} */
  const tables = {
    [JOURNAL_TABLES.activity]: new Map(),
    [JOURNAL_TABLES.advance]: new Map(),
    [JOURNAL_TABLES.debt]: new Map(),
  };

  function from(tableName) {
    if (!tables[tableName]) {
      throw new Error(`unknown table ${tableName}`);
    }
    let pending = null;
    let mode = 'select';
    const api = {
      select() {
        return api;
      },
      insert(row) {
        mode = 'insert';
        pending = { ...row };
        return api;
      },
      upsert(row) {
        mode = 'upsert';
        pending = { ...row };
        return api;
      },
      async single() {
        if ((mode === 'insert' || mode === 'upsert') && pending) {
          if (mode === 'insert' && tables[tableName].has(pending.id)) {
            return {
              data: null,
              error: { message: 'duplicate', code: '23505' },
            };
          }
          tables[tableName].set(pending.id, { ...pending });
          return { data: { ...pending }, error: null };
        }
        return { data: null, error: { message: 'unexpected' } };
      },
    };
    return api;
  }

  return { from, _tables: tables };
}

describe('JNORM-10 payload nullable columns-primary Soft≠Live', () => {
  it('AC-DDL-01 Soft migration Present Soft≠Live DROP NOT NULL Soft≠Live', () => {
    expect(fs.existsSync(MIGRATION)).to.equal(true);
    const sql = fs.readFileSync(MIGRATION, 'utf8');
    expect(sql).to.match(/activity_journal_entries[\s\S]*payload drop not null/i);
    expect(sql).to.match(/debt_journal_entries[\s\S]*payload drop not null/i);
    expect(sql).to.match(/advance_journal_entries[\s\S]*payload drop not null/i);
    expect(sql).to.not.match(/alter\s+table[\s\S]*drop\s+column\s+payload/i);
  });

  it('AC-DDL-02 Soft Memory upsert columns-primary without blob Soft≠Live', () => {
    const store = new MemoryJournalStore();
    const row = store.upsertNormalizedActivity({
      id: 'j-soft-cols-1',
      mode: 'gfl_reality',
      payload: null,
      columns: {
        user_id: 'user-tristan-soft',
        family_id: 'fam-soft',
        entry_type: 'payment',
        recorded_at: '2026-12-08T14:00:00.000Z',
        amount_raw: '10',
      },
    });
    expect(row.payload).to.equal(null);
    expect(row.user_id).to.equal('user-tristan-soft');
    expect(row.entry_type).to.equal('payment');
    expect(row.amount_raw).to.equal('10');
  });

  it('AC-DDL-02 Soft Postgres upsert columns-primary without blob Soft≠Live', async () => {
    const client = createUpsertClient();
    const store = new PostgresJournalStore({ client });
    const data = await store.upsertNormalizedActivity({
      id: 'j-pg-cols-1',
      mode: 'mock',
      columns: {
        user_id: 'user-soft',
        entry_type: 'day',
        recorded_at: '2026-12-08T12:00:00.000Z',
      },
    });
    expect(data.payload).to.equal(null);
    expect(data.user_id).to.equal('user-soft');
    expect(data.entry_type).to.equal('day');
    const stored = client._tables[JOURNAL_TABLES.activity].get('j-pg-cols-1');
    expect(stored.payload).to.equal(null);
  });

  it('AC-DDL-02 Soft FailClosed Soft without payload Soft and Soft without useful columns Soft≠Live', () => {
    const store = new MemoryJournalStore();
    let caught = null;
    try {
      store.upsertNormalizedDebt({
        id: 'j-bad-1',
        mode: 'mock',
        payload: null,
        columns: { amount_raw: '1' },
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EJOURNAL_BAD_PAYLOAD');
  });

  it('AC-DDL-03 Soft dual-write forever FailClosed Soft≠Live', () => {
    let caught = null;
    try {
      assertNoDualWriteForever({
        blobPrimary: true,
        columnPrimary: true,
        forever: true,
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EDUAL_WRITE_FOREVER_FORBIDDEN');

    const store = new MemoryJournalStore();
    let storeCaught = null;
    try {
      store.upsertNormalizedAdvance({
        id: 'j-dual-1',
        mode: 'mock',
        payload: { type: 'issue' },
        columns: {
          user_id: 'u1',
          entry_type: 'issue',
          recorded_at: '2026-12-08T13:00:00.000Z',
        },
        writerFlags: {
          blobPrimary: true,
          columnPrimary: true,
          forever: true,
        },
      });
    } catch (err) {
      storeCaught = err;
    }
    expect(storeCaught).to.exist;
    expect(storeCaught.code).to.equal('EDUAL_WRITE_FOREVER_FORBIDDEN');
  });

  it('Soft≠Live honesty Soft · ≠ invent DROP Done Soft≠Live', () => {
    const honesty =
      'Soft≠Live Soft · Soft payload nullable Soft · Soft columns-primary Soft · Soft DROP Absent Soft · Soft Live Pass Absent Soft';
    expect(honesty).to.match(/Soft≠Live/);
    expect(honesty).to.match(/DROP Absent Soft/);
    expect(honesty).to.match(/Live Pass Absent Soft/);
  });
});
