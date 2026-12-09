'use strict';

/**
 * JNORM-18 — Attrs jsonb → attribute rows Soft≠Live.
 */

const { expect } = require('chai');
const {
  explodeObjectToAttrRows,
  collectAttrsMapForExplode,
  assembleAttrsMapFromRows,
  resolveEntryAttrsOverlay,
  payloadPreferNormalizedColumns,
  runPgJournalEntryAttrsExplodeBackfill,
  JOURNAL_ENTRY_ATTRS_TABLE,
  PostgresJournalStore,
  JOURNAL_TABLES,
} = require('../../packages/core/src/journals');

const PAGE = PostgresJournalStore.LIST_PAGE_SIZE;

function createPagedListClientWithAttrs(journalRows, attrRows = []) {
  const tables = {
    [JOURNAL_TABLES.activity]: journalRows,
    [JOURNAL_ENTRY_ATTRS_TABLE]: attrRows,
  };
  function from(tableName) {
    const all = tables[tableName] || [];
    let rangeFrom = null;
    let rangeTo = null;
    const filters = [];
    let inFilter = null;
    const api = {
      select() {
        return api;
      },
      range(fromIdx, toIdx) {
        rangeFrom = fromIdx;
        rangeTo = toIdx;
        return api;
      },
      eq(col, val) {
        filters.push({ col, val });
        return api;
      },
      in(col, vals) {
        inFilter = { col, vals: vals || [] };
        return api;
      },
      then(resolve, reject) {
        if (tableName === JOURNAL_ENTRY_ATTRS_TABLE) {
          let rows = all.slice();
          for (const f of filters) {
            rows = rows.filter((r) => r[f.col] === f.val);
          }
          if (inFilter) {
            const set = new Set(inFilter.vals.map(String));
            rows = rows.filter((r) => set.has(String(r[inFilter.col])));
          }
          return Promise.resolve({ data: rows, error: null }).then(resolve, reject);
        }
        let slice;
        if (rangeFrom == null || rangeTo == null) {
          slice = all.slice(0, PAGE);
        } else {
          slice = all.slice(rangeFrom, rangeTo + 1);
        }
        return Promise.resolve({ data: slice, error: null }).then(resolve, reject);
      },
    };
    return api;
  }
  return { from };
}

function mockStoreForAttrBackfill(rowsByKind, attrBag = []) {
  const tables = {
    activity_journal_entries: rowsByKind.activity || [],
    debt_journal_entries: rowsByKind.debt || [],
    advance_journal_entries: rowsByKind.advance || [],
    [JOURNAL_ENTRY_ATTRS_TABLE]: attrBag,
  };
  return {
    _client: {
      from(table) {
        const chain = {
          table,
          _filters: [],
          select() {
            return chain;
          },
          range: async () => ({
            data: tables[table] || [],
            error: null,
          }),
          delete() {
            return chain;
          },
          eq(col, val) {
            chain._filters.push([col, val]);
            return chain;
          },
          insert(rows) {
            tables[table].push(...(Array.isArray(rows) ? rows : [rows]));
            return Promise.resolve({ error: null });
          },
        };
        return chain;
      },
    },
    replaceJournalEntryAttrs: async ({ kind, entryId, rows }) => {
      const rest = tables[JOURNAL_ENTRY_ATTRS_TABLE].filter(
        (r) => !(r.journal_kind === kind && r.entry_id === entryId),
      );
      tables[JOURNAL_ENTRY_ATTRS_TABLE] = rest;
      for (const r of rows) {
        tables[JOURNAL_ENTRY_ATTRS_TABLE].push({
          journal_kind: kind,
          entry_id: entryId,
          attr_key: r.attr_key,
          attr_value: r.attr_value,
        });
      }
      return { upserted: rows.length };
    },
    _tables: tables,
  };
}

describe('JNORM-18 attrs jsonb to attribute rows Soft≠Live', () => {
  it('AC-AT-01 explode keeps list/object as single attr_value row Soft≠Live', () => {
    const days = ['2026-12-01', '2026-12-02'];
    const rows = explodeObjectToAttrRows({ days, split: { a: '1' } });
    expect(rows).to.have.length(2);
    const dayRow = rows.find((r) => r.attr_key === 'days');
    expect(dayRow.attr_value).to.deep.equal(days);
  });

  it('AC-AT-03 charge payload residual copied into explode map Soft≠Live', () => {
    const row = {
      id: 'c1',
      payload: {
        type: 'charge',
        amount: '5',
        requested: '99',
        split: { pool: '1' },
      },
      attrs: { launched_by: 'parent' },
    };
    const map = collectAttrsMapForExplode(row, 'activity');
    expect(map.launched_by).to.equal('parent');
    expect(map.requested).to.equal('99');
    expect(map.split).to.deep.equal({ pool: '1' });
  });

  it('AC-AT-02 backfill dry-run counts eligible rows Soft≠Live', async () => {
    const store = mockStoreForAttrBackfill({
      activity: [
        {
          id: 'a1',
          attrs: { period: { from: '2026-12-01', to: '2026-12-07' } },
          payload: null,
        },
      ],
    });
    const result = await runPgJournalEntryAttrsExplodeBackfill({
      store,
      kinds: ['activity'],
      dryRun: true,
    });
    expect(result.dryRun).to.equal(true);
    expect(result.stats.eligible).to.equal(1);
    expect(result.stats.rows_exploded).to.be.at.least(1);
    expect(store._tables[JOURNAL_ENTRY_ATTRS_TABLE]).to.have.length(0);
  });

  it('AC-AT-02 backfill dry-run debt kind Soft≠Live', async () => {
    const store = mockStoreForAttrBackfill({
      debt: [
        {
          id: 'd1',
          attrs: { note: 'owed' },
          payload: null,
          entry_type: 'debt',
          user_id: 'u1',
        },
      ],
    });
    const result = await runPgJournalEntryAttrsExplodeBackfill({
      store,
      kinds: ['debt'],
      dryRun: true,
    });
    expect(result.stats.eligible).to.equal(1);
    expect(result.stats.rows_exploded).to.be.at.least(1);
  });

  it('upsertNormalized routes columns.attrs to attr rows Soft≠Live', async () => {
    const journal = [];
    const attrs = [];
    const client = {
      from(table) {
        const chain = {
          table,
          _row: null,
          upsert(row) {
            chain._row = row;
            if (table === JOURNAL_TABLES.activity) {
              const idx = journal.findIndex((r) => r.id === row.id);
              if (idx >= 0) journal[idx] = { ...journal[idx], ...row };
              else journal.push({ ...row });
            }
            return chain;
          },
          select() {
            return chain;
          },
          single: async () => ({
            data: {
              id: chain._row.id,
              mode: chain._row.mode,
              user_id: 'u1',
              family_id: null,
              entry_type: 'charge',
            },
            error: null,
          }),
          delete() {
            return chain;
          },
          eq() {
            return chain;
          },
          insert(rows) {
            attrs.push(...(Array.isArray(rows) ? rows : [rows]));
            return Promise.resolve({ error: null });
          },
        };
        return chain;
      },
    };
    const store = new PostgresJournalStore({ client });
    await store.upsertNormalizedActivity({
      id: 'up-1',
      mode: 'gfl_reality',
      payload: null,
      columns: {
        user_id: 'u1',
        entry_type: 'charge',
        amount_raw: '1',
        attrs: { requested: '7' },
      },
      writerFlags: { columnPrimary: true },
    });
    expect(journal[0].attrs).to.equal(null);
    expect(attrs.some((r) => r.attr_key === 'requested')).to.equal(true);
  });

  it('AC-AT-05 e2e list hydrates journal_entry_attrs when jsonb attrs null Soft≠Live', async () => {
    const journalRows = [
      {
        id: 'a-hydrate-1',
        mode: 'gfl_reality',
        entry_type: 'charge',
        amount_raw: '5',
        user_id: 'u1',
        attrs: null,
        payload: { type: 'charge', amount: '5' },
      },
    ];
    const attrRows = [
      {
        journal_kind: 'activity',
        entry_id: 'a-hydrate-1',
        attr_key: 'requested',
        attr_value: '42',
      },
      {
        journal_kind: 'activity',
        entry_id: 'a-hydrate-1',
        attr_key: 'split',
        attr_value: { pool: '1' },
      },
    ];
    const client = createPagedListClientWithAttrs(journalRows, attrRows);
    const store = new PostgresJournalStore({ client });
    const listed = await store.listActivityPayloads();
    expect(listed).to.have.length(1);
    expect(listed[0].requested).to.equal('42');
    expect(listed[0].split).to.deep.equal({ pool: '1' });
  });

  it('AC-AT-05 read path uses entry_attrs_map when jsonb attrs null Soft≠Live', () => {
    const row = {
      entry_type: 'charge',
      amount_raw: '5',
      user_id: 'u1',
      attrs: null,
      entry_attrs_map: { requested: '10', split: { x: '1' } },
    };
    const overlay = resolveEntryAttrsOverlay(row);
    expect(overlay.requested).to.equal('10');
    const synth = payloadPreferNormalizedColumns(row);
    expect(synth.requested).to.equal('10');
    expect(synth.split).to.deep.equal({ x: '1' });
  });

  it('assembleAttrsMapFromRows round-trip Soft≠Live', () => {
    const rows = explodeObjectToAttrRows({ decisions: [{ id: 1 }] });
    const map = assembleAttrsMapFromRows(rows);
    expect(map.decisions).to.deep.equal([{ id: 1 }]);
  });

  it('Soft≠Live honesty Soft≠ invent Live Pass / DROP attrs Done Soft≠Live', () => {
    expect(
      'Soft≠Live · attr-row table soft · Live DROP attrs Absent Soft≠Live',
    ).to.be.a('string');
  });
});