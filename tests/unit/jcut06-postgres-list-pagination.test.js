'use strict';

/**
 * JCUT-06 — Postgres journal list pagination Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-14 Done · Live redeploy → incident plan / JCUT-05.
 */

const { expect } = require('chai');
const {
  PostgresJournalStore,
  JOURNAL_TABLES,
  LIST_PAGE_SIZE,
} = require('../../packages/core/src/journals/PostgresJournalStore');

/**
 * Mock supabase `.from` that pages via `.range` Soft.
 * Soft t03: `truncateFirstPageOnly` simulates pre-JCUT-06 single select Soft.
 * @param {object[]} rows
 */
function createPagingClient(rows) {
  /** @type {{ rangeCalls: Array<{ from: number, to: number }> }} */
  const meta = { rangeCalls: [] };

  function from(tableName) {
    if (tableName !== JOURNAL_TABLES.activity) {
      throw new Error(`unexpected table ${tableName}`);
    }
    let rangeFrom = 0;
    let rangeTo = rows.length - 1;
    let usedRange = false;
    const api = {
      select() {
        return api;
      },
      range(fromIdx, toIdx) {
        usedRange = true;
        rangeFrom = fromIdx;
        rangeTo = toIdx;
        meta.rangeCalls.push({ from: fromIdx, to: toIdx });
        return api;
      },
      then(resolve, reject) {
        // Soft t03 honesty: unpaged select('*') Soft truncates at LIST_PAGE_SIZE Soft.
        const slice = usedRange
          ? rows.slice(rangeFrom, rangeTo + 1)
          : rows.slice(0, LIST_PAGE_SIZE);
        return Promise.resolve({ data: slice, error: null }).then(
          resolve,
          reject,
        );
      },
    };
    return api;
  }

  return { from, _meta: meta, _rows: rows };
}

function dayRow(wallet, date, id) {
  return {
    id: id || `imp:${wallet}:${date}`,
    mode: 'gfl_reality',
    payload: { type: 'day', date, wallet, expected: '1', actual: '0', owed: '1' },
  };
}

describe('JCUT-06 postgres list pagination Soft≠Live', () => {
  it('t01+t02 page-range: >1000 rows → full list Soft; filter Soft', async () => {
    const total = LIST_PAGE_SIZE + 37;
    const rows = [];
    for (let i = 0; i < total; i += 1) {
      const wallet = i % 3 === 0 ? 'tristan' : 'bastian';
      const date = `2026-06-${String((i % 28) + 1).padStart(2, '0')}`;
      rows.push(dayRow(wallet, date, `row-${i}`));
    }
    // Ensure Tristan has a late day outside first page Soft (incident shape Soft).
    rows[LIST_PAGE_SIZE + 10] = dayRow('tristan', '2026-11-11', 'tri-late');

    const client = createPagingClient(rows);
    const store = new PostgresJournalStore({ client });
    const all = await store.listActivityPayloads();
    expect(all).to.have.length(total);
    expect(client._meta.rangeCalls.length).to.be.at.least(2);
    expect(client._meta.rangeCalls[0]).to.deep.equal({
      from: 0,
      to: LIST_PAGE_SIZE - 1,
    });

    const tri = await store.listActivityPayloads({
      mode: 'gfl_reality',
      child: 'tristan',
    });
    expect(tri.every((p) => p.wallet === 'tristan' || p.child === 'tristan')).to
      .be.true;
    expect(tri.some((p) => p.date === '2026-11-11')).to.equal(true);
  });

  it('t03 truncate-baseline honesty Soft: single page ≠ paged Soft', async () => {
    const total = LIST_PAGE_SIZE + 5;
    const rows = [];
    for (let i = 0; i < total; i += 1) {
      rows.push(
        dayRow(
          'tristan',
          `2026-07-${String((i % 28) + 1).padStart(2, '0')}`,
          `t-${i}`,
        ),
      );
    }
    rows[LIST_PAGE_SIZE + 2] = dayRow('tristan', '2026-11-11', 'late');

    // Soft baseline: unpaged then() truncates Soft (pre-JCUT-06 residual Soft).
    const client = createPagingClient(rows);
    const unpaged = await client.from(JOURNAL_TABLES.activity).select('*');
    expect(unpaged.data).to.have.length(LIST_PAGE_SIZE);
    const truncMax = unpaged.data
      .map((r) => r.payload.date)
      .sort()
      .at(-1);

    const store = new PostgresJournalStore({ client: createPagingClient(rows) });
    const paged = await store.listActivityPayloads({
      mode: 'gfl_reality',
      child: 'tristan',
    });
    expect(paged).to.have.length(total);
    const pagedMax = paged.map((p) => p.date).sort().at(-1);
    expect(pagedMax).to.equal('2026-11-11');
    expect(pagedMax).to.not.equal(truncMax);
    // Soft≠Live: documents why Live Tristan lastLogDate collapsed Soft · Live Pass ≠ Soft invent
  });

  it('t04 Soft≠Live redeploy pointer Soft residual Soft', () => {
    // Soft Done JCUT-06 ≠ invent Live Pass Soft — Live proof = redeploy + incident Tristan re-payout Soft.
    expect(LIST_PAGE_SIZE).to.equal(1000);
  });
});
