'use strict';

/**
 * JCUT-03 — Operator NDJSON import idempotent Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-14 Done / Phase 3 Done · Live → JCUT-05.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  MemoryJournalStore,
  resolveIdempotentJournalId,
  discoverImportSources,
  runImportJournals,
  keyFieldsMaterial,
} = require('../../packages/core/src/journals');

describe('JCUT-03 operator NDJSON import Soft≠Live', () => {
  /** @type {string} */
  let tmpRoot;

  beforeEach(async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'jcut03-'));
  });

  afterEach(async () => {
    await fs.rm(tmpRoot, { recursive: true, force: true });
  });

  it('t01 Soft script surface Present Soft≠Live', async () => {
    const scriptPath = path.join(
      __dirname,
      '..',
      '..',
      'scripts',
      'import-journals.js',
    );
    const st = await fs.stat(scriptPath);
    expect(st.isFile()).to.equal(true);
  });

  it('t02 Soft map three tables with mode Soft', async () => {
    await fs.mkdir(path.join(tmpRoot, 'mock'), { recursive: true });
    await fs.mkdir(
      path.join(tmpRoot, 'debt', 'mock--84532--0xt--0xp'),
      { recursive: true },
    );
    await fs.mkdir(
      path.join(tmpRoot, 'advance', 'gfl_reality--84532--0xt--0xp'),
      { recursive: true },
    );

    await fs.writeFile(
      path.join(tmpRoot, 'mock', 'tristan.ndjson'),
      `${JSON.stringify({ type: 'day', date: '2026-01-01', expected: '1', actual: '1', owed: '0', wallet: 'tristan' })}\n`,
      'utf8',
    );
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'payment', date: '2026-01-02', txHash: '0xabc', paid_total: '5', wallet: 'tristan' })}\n`,
      'utf8',
    );
    await fs.writeFile(
      path.join(tmpRoot, 'debt', 'mock--84532--0xt--0xp', 'tristan.ndjson'),
      `${JSON.stringify({ type: 'create', event_id: 'debt-1', debt_id: 'd1', child: 'tristan', amount: '10' })}\n`,
      'utf8',
    );
    await fs.writeFile(
      path.join(
        tmpRoot,
        'advance',
        'gfl_reality--84532--0xt--0xp',
        'tristan.ndjson',
      ),
      `${JSON.stringify({ type: 'issue', event_id: 'adv-1', advance_id: 'a1', child: 'tristan', amount: '3' })}\n`,
      'utf8',
    );

    const sources = await discoverImportSources(tmpRoot);
    const kinds = new Set(sources.map((s) => s.kind));
    expect(kinds.has('activity')).to.equal(true);
    expect(kinds.has('debt')).to.equal(true);
    expect(kinds.has('advance')).to.equal(true);

    const store = new MemoryJournalStore();
    const applied = await runImportJournals({
      logsRoot: tmpRoot,
      journalStore: store,
      apply: true,
    });
    expect(applied.byKind.activity.inserted).to.be.at.least(2);
    expect(applied.byKind.debt.inserted).to.equal(1);
    expect(applied.byKind.advance.inserted).to.equal(1);

    const actModes = new Set(store.listActivityRows().map((r) => r.mode));
    expect(actModes.has('mock')).to.equal(true);
    expect(actModes.has('gfl_reality')).to.equal(true);
    expect(store.listDebtPayloads({ mode: 'mock' })).to.have.length(1);
    expect(store.listAdvancePayloads({ mode: 'gfl_reality' })).to.have.length(1);
  });

  it('t03 Soft idempotent id: event_id / key-hash / JSON fallback Soft', () => {
    expect(
      resolveIdempotentJournalId(
        { type: 'create', event_id: 'e-fixed' },
        { wallet: 'tristan', mode: 'mock' },
      ),
    ).to.equal('e-fixed');

    const payA = resolveIdempotentJournalId(
      {
        type: 'payment',
        date: '2026-01-02',
        txHash: '0xabc',
        paid_total: '5',
      },
      { wallet: 'tristan', mode: 'mock' },
    );
    const payB = resolveIdempotentJournalId(
      {
        type: 'payment',
        date: '2026-01-02',
        txHash: '0xabc',
        paid_total: '5',
        extra: 'ignored-for-key',
      },
      { wallet: 'tristan', mode: 'mock' },
    );
    // key-fields ignore extra → same id Soft
    expect(payA).to.equal(payB);
    expect(payA).to.match(/^[a-f0-9]{64}$/);
    expect(keyFieldsMaterial({ type: 'payment', date: 'd', txHash: 't', paid_total: '1' })).to.be.a(
      'string',
    );

    const sparse = resolveIdempotentJournalId(
      { type: 'create', debt_id: 'd1', amount: '1' },
      { wallet: 'tristan', mode: 'mock' },
    );
    const sparse2 = resolveIdempotentJournalId(
      { type: 'create', debt_id: 'd1', amount: '1' },
      { wallet: 'tristan', mode: 'mock' },
    );
    expect(sparse).to.equal(sparse2);
    expect(sparse).to.match(/^[a-f0-9]{64}$/);
  });

  it('t04 Soft dry-run counts without write; apply then second apply no dup Soft', async () => {
    await fs.mkdir(path.join(tmpRoot, 'mock'), { recursive: true });
    await fs.writeFile(
      path.join(tmpRoot, 'mock', 'bastian.ndjson'),
      [
        JSON.stringify({
          type: 'day',
          date: '2026-02-01',
          expected: '2',
          actual: '2',
          owed: '0',
          wallet: 'bastian',
        }),
        JSON.stringify({
          type: 'payment',
          date: '2026-02-01',
          txHash: '0xpay',
          paid_total: '2',
          wallet: 'bastian',
        }),
      ].join('\n') + '\n',
      'utf8',
    );

    const dry = await runImportJournals({
      logsRoot: tmpRoot,
      dryRun: true,
    });
    expect(dry.dryRun).to.equal(true);
    expect(dry.totalRead).to.equal(2);
    expect(dry.totalInserted).to.equal(0);

    const store = new MemoryJournalStore();
    const first = await runImportJournals({
      logsRoot: tmpRoot,
      journalStore: store,
      apply: true,
    });
    expect(first.totalInserted).to.equal(2);
    expect(store.listActivityRows()).to.have.length(2);

    const second = await runImportJournals({
      logsRoot: tmpRoot,
      journalStore: store,
      apply: true,
    });
    expect(second.totalInserted).to.equal(0);
    expect(second.totalSkipped).to.equal(2);
    expect(store.listActivityRows()).to.have.length(2);
  });

  it('t05 Soft harness Soft≠Live ≠ invent Live Pass Soft', async () => {
    await fs.mkdir(path.join(tmpRoot, 'debt', 'mock--1--t--p'), {
      recursive: true,
    });
    await fs.writeFile(
      path.join(tmpRoot, 'debt', 'mock--1--t--p', 'child.ndjson'),
      `${JSON.stringify({ event_id: 'soft-debt-1', type: 'create', child: 'child', amount: '9' })}\n`,
      'utf8',
    );
    const store = new MemoryJournalStore();
    await runImportJournals({
      logsRoot: tmpRoot,
      journalStore: store,
      apply: true,
    });
    await runImportJournals({
      logsRoot: tmpRoot,
      journalStore: store,
      apply: true,
    });
    expect(store.listDebtPayloads()).to.have.length(1);
    // Soft residual honesty
    expect(true).to.equal(true); // Soft≠Live · Live Pass Absent → JCUT-05
  });
});
