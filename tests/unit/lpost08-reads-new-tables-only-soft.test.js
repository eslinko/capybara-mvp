'use strict';

/**
 * LPOST-08 — §4 read paths Soft≠Live · no live PG.
 */

const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const { expect } = require('chai');
const {
  readLastLogDate,
  actualByDayFromJournal,
} = require('../../packages/core/src/daily-payments/ndjsonLogReader');
const { PostgresJournalStore } = require('../../packages/core/src/journals/PostgresJournalStore');
const {
  collectLegacyJournalStoreWriteHits,
} = require('../../packages/core/src/journals/ledgerMigrateDropOld');
const { projectDebtRemainder } = require('../../packages/core/src/debt/debtProjection');
const { projectAdvanceRemainder } = require('../../packages/core/src/advance/advanceProjection');
const { checkNewDebt } = require('../../packages/core/src/debt/debtAvailability');
const { checkNewAdvance } = require('../../packages/core/src/advance/advanceAvailability');
const { DebtLedgerAction } = require('../../packages/core/src/actions/DebtLedgerAction');
const { AdvanceLedgerAction } = require('../../packages/core/src/actions/AdvanceLedgerAction');
const { LEDGER_FAMILY_SSOT } = require('../../packages/core/src/journals/ledgerJsonMigratePlan');

const SCOPE = {
  mode: 'mock',
  chainId: '31337',
  token: '0x1111111111111111111111111111111111111111',
  pool: '0x2222222222222222222222222222222222222222',
};

const TRISTAN_MEMBERSHIP =
  LEDGER_FAMILY_SSOT.children.tristan.membershipId || 'tristan-membership';

function createMockSection4Client(tables) {
  return {
    from(table) {
      const rows = tables[table] || [];
      return {
        select() {
          return this;
        },
        range(_from, _to) {
          this._range = true;
          return Promise.resolve({ data: rows, error: null });
        },
        eq() {
          return this;
        },
        maybeSingle() {
          return Promise.resolve({ data: null, error: null });
        },
        insert() {
          return { select: () => ({ single: () => Promise.resolve({ data: {}, error: null }) }) };
        },
        upsert() {
          return Promise.resolve({ data: null, error: null });
        },
        update() {
          return { eq: () => ({ select: () => ({ maybeSingle: () => Promise.resolve({ data: {}, error: null }) }) }) };
        },
        delete() {
          return { eq: () => Promise.resolve({ error: null }) };
        },
      };
    },
  };
}

describe('LPOST-08 reads new tables only Soft≠Live', () => {
  it('t01 AC-LPOST-08a cursor and actual from allowance_line without file', async () => {
    const journalStore = {
      listAllowanceLines: async () => [
        { day: '2026-10-01', actual_raw: '100', child_membership_id: TRISTAN_MEMBERSHIP, mode: 'mock' },
        { day: '2026-10-03', actual_raw: '200', child_membership_id: TRISTAN_MEMBERSHIP, mode: 'mock' },
      ],
    };
  const last = await readLastLogDate('tristan', undefined, {
      journalStore,
      mode: 'mock',
    });
    expect(last).to.equal('2026-10-03');
    const actual = await actualByDayFromJournal(
      'tristan',
      ['2026-10-01', '2026-10-02'],
      undefined,
      { journalStore, mode: 'mock' },
    );
    expect(actual['2026-10-01']).to.equal(100n);
    expect(actual['2026-10-02']).to.equal(0n);

    const logPath = path.join(os.tmpdir(), `lpost08-${Date.now()}.ndjson`);
    await fs.writeFile(logPath, '{"type":"day","date":"2099-01-01","actual":"999"}\n');
    await expect(
      readLastLogDate('tristan', path.dirname(logPath), { journalStore: null }),
    ).to.be.rejected;
  });

  it('t02 AC-LPOST-08b debt and advance reads from §4 tables', async () => {
    const client = createMockSection4Client({
      debt_event: [
        {
          id: 'e1',
          debt_id: 'd1',
          kind: 'create',
          amount_raw: 50,
          mode: 'mock',
          created_at: '2026-10-01T00:00:00Z',
          _source_event_id: 'evt-1',
        },
      ],
      debt: [
        {
          id: 'd1',
          child_membership_id: TRISTAN_MEMBERSHIP,
          mode: 'mock',
          principal_raw: 50,
          status: 'open',
        },
      ],
      advance: [
        {
          id: 'a1',
          child_membership_id: TRISTAN_MEMBERSHIP,
          mode: 'mock',
          principal_raw: 80,
          status: 'open',
          opened_at: '2026-10-01T00:00:00Z',
        },
      ],
    });
    const store = new PostgresJournalStore({ client });
    const debtEvents = await store.listDebtPayloads({ mode: 'mock', child: 'tristan' });
    expect(debtEvents).to.have.length(1);
    expect(debtEvents[0].type).to.equal('create');
    expect(projectDebtRemainder(debtEvents, 'd1')).to.equal(50n);

    const advEvents = await store.listAdvancePayloads({ mode: 'mock', child: 'tristan' });
    expect(advEvents.some((e) => e.type === 'issue')).to.equal(true);
    expect(projectAdvanceRemainder(advEvents, 'a1')).to.equal(80n);
  });

  it('t03 AC-LPOST-08c/d drop-old store write gate empty', () => {
    const hits = collectLegacyJournalStoreWriteHits();
    expect(hits).to.deep.equal([]);
    const src = require('fs').readFileSync(
      require('path').join(
        __dirname,
        '../../packages/core/src/journals/PostgresJournalStore.js',
      ),
      'utf8',
    );
    expect(src).to.not.match(/\.from\(['"]activity_journal_entries['"]\)/);
    expect(src).to.not.match(/\.from\(['"]debt_journal_entries['"]\)/);
    expect(src).to.not.include('upsertNormalized(');
    expect(src).to.not.include('updateNormalizedColumns');
    expect(src).to.not.match(/async _append\(/);
  });

  it('t06/t07 fail-closed availability and eventsFor without journalStore', async () => {
    const debtAction = new DebtLedgerAction({
      env: { CAPYBARA_CHILD: 'tristan', CAPYBARA_MODE: 'mock' },
      journalStore: null,
    });
    await expect(debtAction.eventsFor('tristan')).to.be.rejected;

    const advanceAction = new AdvanceLedgerAction({
      env: { CAPYBARA_CHILD: 'tristan', CAPYBARA_MODE: 'mock' },
      journalStore: null,
    });
    await expect(advanceAction.eventsFor('tristan')).to.be.rejected;

    await expect(
      checkNewDebt({
        child: 'tristan',
        scope: SCOPE,
        mode: 'mock',
        newDebtId: 'd-new',
        newAmount: '10',
        limits: {
          maxOutstanding: { kind: 'disabled' },
          maxOpenDebts: { kind: 'disabled' },
          blockOnOverdue: false,
        },
        now: new Date(),
      }),
    ).to.be.rejectedWith(/journalStore listDebtPayloads/);

    await expect(
      checkNewAdvance({
        child: 'tristan',
        scope: SCOPE,
        mode: 'mock',
        newAdvanceId: 'a-new',
        newAmount: '10',
        limits: {
          maxOutstanding: { kind: 'disabled' },
          maxOpenAdvances: { kind: 'disabled' },
        },
      }),
    ).to.be.rejectedWith(/journalStore listAdvancePayloads/);

    const legacyOnlyStore = {
      listActivityPayloads: async () => [{ day: '2026-10-01', actual_raw: '1' }],
    };
    await expect(
      readLastLogDate('tristan', undefined, {
        journalStore: legacyOnlyStore,
        mode: 'mock',
      }),
    ).to.be.rejected;
  });

  it('t06 checkNewDebt and checkNewAdvance read from journalStore lists', async () => {
    const journalStore = {
      listDebtPayloads: async () => [
        { type: 'create', debt_id: 'd1', amount_raw: '50' },
      ],
      listAdvancePayloads: async () => [
        { type: 'issue', advance_id: 'a1', amount_raw: '20' },
      ],
    };
    const debtOk = await checkNewDebt({
      child: 'tristan',
      scope: SCOPE,
      mode: 'mock',
      newDebtId: 'd2',
      newAmount: '5',
      limits: {
        maxOutstanding: { kind: 'amount', amount: 100n },
        maxOpenDebts: { kind: 'amount', amount: 5n },
        blockOnOverdue: false,
      },
      now: new Date(),
      journalStore,
    });
    expect(debtOk.allowed).to.equal(true);

    const advDenied = await checkNewAdvance({
      child: 'tristan',
      scope: SCOPE,
      mode: 'mock',
      newAdvanceId: 'a2',
      newAmount: '90',
      limits: {
        maxOutstanding: { kind: 'amount', amount: 100n },
        maxOpenAdvances: { kind: 'disabled' },
      },
      journalStore,
    });
    expect(advDenied.allowed).to.equal(false);
    expect(advDenied.reasons.some((r) => r.code === 'outstanding')).to.equal(true);
  });
});