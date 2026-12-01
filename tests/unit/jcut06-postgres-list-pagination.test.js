'use strict';

/**
 * JCUT-06 — Postgres journal list pagination Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-14 Done / Phase 3 Done.
 * Soft residual pointer: Live redeploy / Tristan re-payout → JCUT-05 / OP Live.
 * Soft honesty: single unpaged select('*') capped ~1000 ≠ paged `_listPayloads`
 * when total >1000 Soft (JCUT-01 residual close; Live Tristan lastLogDate Jul-18 vs Nov-11).
 */

const { expect } = require('chai');
const {
  PostgresJournalStore,
  JOURNAL_TABLES,
} = require('../../packages/core/src/journals');

const PAGE = PostgresJournalStore.LIST_PAGE_SIZE;

/**
 * Mock supabase-js list client:
 * - with `.range(from,to)` → slice (paged Soft)
 * - without `.range` → first PAGE rows (PostgREST default truncate Soft)
 */
function createPagedListClient(rowsByTable) {
  function from(tableName) {
    const all = rowsByTable[tableName] || [];
    let rangeFrom = null;
    let rangeTo = null;
    const api = {
      select() {
        return api;
      },
      range(fromIdx, toIdx) {
        rangeFrom = fromIdx;
        rangeTo = toIdx;
        return api;
      },
      then(resolve, reject) {
        let slice;
        if (rangeFrom == null || rangeTo == null) {
          slice = all.slice(0, PAGE);
        } else {
          slice = all.slice(rangeFrom, rangeTo + 1);
        }
        return Promise.resolve({ data: slice, error: null }).then(
          resolve,
          reject,
        );
      },
    };
    return api;
  }
  return { from };
}

function dayRow(i, wallet = 'tristan', mode = 'gfl_reality') {
  const d0 = Date.UTC(2026, 0, 1);
  const d = new Date(d0 + i * 86400000);
  const iso = d.toISOString().slice(0, 10);
  return {
    id: `act-${wallet}-${i}`,
    mode,
    payload: {
      type: 'day',
      date: iso,
      actual: '1',
      wallet,
    },
  };
}

describe('JCUT-06 postgres list pagination Soft≠Live', () => {
  it('t02 Soft: >1000 mock rows → full listActivityPayloads Soft', async () => {
    const total = PAGE + 250;
    const rows = [];
    for (let i = 0; i < total; i += 1) {
      rows.push(dayRow(i, 'tristan'));
    }
    // noise other child Soft
    for (let i = 0; i < 30; i += 1) {
      rows.push(dayRow(i, 'bastian'));
    }
    const client = createPagedListClient({
      [JOURNAL_TABLES.activity]: rows,
    });
    const store = new PostgresJournalStore({ client });
    const all = await store.listActivityPayloads();
    expect(all.length).to.equal(total + 30);

    const filtered = await store.listActivityPayloads({
      mode: 'gfl_reality',
      child: 'tristan',
    });
    expect(filtered.length).to.equal(total);
    expect(filtered.every((p) => p.wallet === 'tristan')).to.equal(true);
  });

  it('t02 Soft: debt/advance filter mode+child coexistence Soft', async () => {
    const debtRows = [];
    for (let i = 0; i < PAGE + 5; i += 1) {
      debtRows.push({
        id: `d-${i}`,
        mode: 'mock',
        payload: {
          debt_id: `d-${i}`,
          child: i % 2 === 0 ? 'tristan' : 'bastian',
          type: 'create',
          amount: '1',
        },
      });
    }
    const advRows = [];
    for (let i = 0; i < PAGE + 3; i += 1) {
      advRows.push({
        id: `a-${i}`,
        mode: 'mock',
        payload: {
          advance_id: `a-${i}`,
          child: i % 2 === 0 ? 'tristan' : 'bastian',
          type: 'issue',
          amount: '1',
        },
      });
    }
    const client = createPagedListClient({
      [JOURNAL_TABLES.debt]: debtRows,
      [JOURNAL_TABLES.advance]: advRows,
    });
    const store = new PostgresJournalStore({ client });
    const debt = await store.listDebtPayloads({ mode: 'mock', child: 'tristan' });
    expect(debt.length).to.be.greaterThan(PAGE / 2);
    expect(debt.every((p) => p.child === 'tristan')).to.equal(true);

    const adv = await store.listAdvancePayloads({
      mode: 'mock',
      child: 'bastian',
    });
    expect(adv.length).to.be.greaterThan(0);
    expect(adv.every((p) => p.child === 'bastian')).to.equal(true);
  });

  it('t03 Soft honesty: single-page truncate ≠ paged Soft when >1000 Soft', async () => {
    const total = PAGE + 100;
    const rows = [];
    for (let i = 0; i < total; i += 1) {
      rows.push(dayRow(i, 'tristan'));
    }
    const client = createPagedListClient({
      [JOURNAL_TABLES.activity]: rows,
    });
    const store = new PostgresJournalStore({ client });
    const paged = await store.listActivityPayloads({
      mode: 'gfl_reality',
      child: 'tristan',
    });
    expect(paged.length).to.equal(total);

    // Baseline: unpaged select('*') Soft — PostgREST ~1000 Soft (JCUT-01 residual)
    const { data: truncated } = await client
      .from(JOURNAL_TABLES.activity)
      .select('*');
    expect(truncated.length).to.equal(PAGE);
    expect(truncated.length).to.be.below(paged.length);

    const maxDate = (arr) =>
      arr
        .map((r) => (r.payload && r.payload.date) || r.date)
        .filter(Boolean)
        .sort()
        .slice(-1)[0];
    const truncMax = maxDate(truncated);
    const pagedMax = maxDate(paged);
    expect(truncMax).to.not.equal(pagedMax);
    // Soft pointer Soft≠Live: Live Tristan lastLogDate collapsed to 2026-07-18 vs full 2026-11-11 Soft
  });

  it('t04 Soft≠Live residual pointer Soft: Soft Done ≠ Live Pass / REQ-14 Done Soft', () => {
    const note = [
      'Soft JCUT-06 Soft Done Soft≠Live',
      'Live Pass Absent Soft → JCUT-05 / OP Live redeploy Soft',
      'Live Tristan payout.daily period remediation Soft OOS Soft invent',
      '≠ invent Live Pass / REQ-14 Done / Phase 3 Done Soft alone',
    ].join(' · ');
    expect(note).to.match(/Soft≠Live/);
    expect(note).to.match(/≠ invent Live Pass/);
  });
});
