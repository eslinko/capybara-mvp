'use strict';

/**
 * JNORM-02 — NDJSON remigrate remap completeness Soft≠Live.
 * Soft unit ≠ invent Live Pass / REQ-16 Done · Live → JNORM-05.
 */

const { expect } = require('chai');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const {
  MemoryJournalStore,
  discoverRemigrateSources,
  resolveSubjectBind,
  resolveAddressMap,
  indexMembershipsByAddress,
  runRemigrateNormalized,
  softTristanUserIdSql,
  SOFT_TRISTAN_USER_ID,
  DEFAULT_ADDRESS_MAP,
} = require('../../packages/core/src/journals');

describe('JNORM-02 remigrate normalized Soft≠Live', () => {
  /** @type {string} */
  let tmpRoot;

  const memberships = [
    {
      id: 'm-tristan',
      family_id: 'fam-soft',
      role: 'child',
      address: DEFAULT_ADDRESS_MAP.tristan,
      user_id: 'user-tristan-soft',
    },
    {
      id: 'm-bastian',
      family_id: 'fam-soft',
      role: 'child',
      address: DEFAULT_ADDRESS_MAP.bastian,
      user_id: 'user-bastian-soft',
    },
  ];

  beforeEach(async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'jnorm02-'));
  });

  afterEach(async () => {
    await fs.rm(tmpRoot, { recursive: true, force: true });
  });

  it('t01 Soft script Present Soft≠Live', async () => {
    const scriptPath = path.join(
      __dirname,
      '..',
      '..',
      'scripts',
      'remigrate-journals-normalized.js',
    );
    const aliasPath = path.join(
      __dirname,
      '..',
      '..',
      'scripts',
      'remigrate-journals.js',
    );
    const st = await fs.stat(scriptPath);
    expect(st.isFile()).to.equal(true);
    const alias = await fs.stat(aliasPath);
    expect(alias.isFile()).to.equal(true);
  });

  it('t01 Soft corpus scan gfl_reality Soft Tristan/Bastian Soft≠Live', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'sweep', mode: 'gfl_reality', to: '0x1' })}\n`,
      'utf8',
    );
    await fs.mkdir(
      path.join(tmpRoot, 'debt', 'gfl_reality--1--0xt--0xp'),
      { recursive: true },
    );
    await fs.writeFile(
      path.join(tmpRoot, 'debt', 'gfl_reality--1--0xt--0xp', 'tristan.ndjson'),
      `${JSON.stringify({ type: 'create', child: 'tristan', debt_id: 'd1' })}\n`,
      'utf8',
    );
    // mock OOS Soft
    await fs.mkdir(path.join(tmpRoot, 'mock'), { recursive: true });
    await fs.writeFile(
      path.join(tmpRoot, 'mock', 'tristan.ndjson'),
      `${JSON.stringify({ type: 'day', mode: 'mock' })}\n`,
      'utf8',
    );

    const sources = await discoverRemigrateSources(tmpRoot);
    const activity = sources.filter((s) => s.kind === 'activity');
    expect(activity).to.have.length(2);
    expect(activity.find((s) => s.wallet === 'tristan').exists).to.equal(true);
    expect(activity.find((s) => s.wallet === 'bastian').exists).to.equal(false);
    const debtTristan = sources.find(
      (s) => s.kind === 'debt' && s.wallet === 'tristan' && s.exists,
    );
    expect(debtTristan).to.exist;
    const debtBastian = sources.find(
      (s) => s.kind === 'debt' && s.wallet === 'bastian',
    );
    expect(debtBastian.exists).to.equal(false);
  });

  it('t02 Soft subject remap filename Soft≠Live', () => {
    const byAddr = indexMembershipsByAddress(memberships);
    const bind = resolveSubjectBind({
      payload: { type: 'sweep', mode: 'gfl_reality', to: '0xabc' },
      filenameWallet: 'tristan',
      addressMap: resolveAddressMap({}),
      membershipsByAddress: byAddr,
    });
    expect(bind.mapped).to.equal(true);
    expect(bind.user_id).to.equal('user-tristan-soft');
    expect(bind.family_id).to.equal('fam-soft');
  });

  it('t03 Soft membership readonly Soft · Soft no invent Soft≠Live', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'payment', mode: 'gfl_reality', date: '2026-01-01', txHash: '0x1', paid_total: '1' })}\n`,
      'utf8',
    );
    const dry = await runRemigrateNormalized({
      logsRoot: tmpRoot,
      memberships,
      dryRun: true,
    });
    expect(dry.matrix.totalMapped).to.equal(1);
    expect(dry.matrix.totalUnmapped).to.equal(0);
    // memberships Soft unchanged Soft (read-only Soft contract Soft)
    expect(memberships[0].user_id).to.equal('user-tristan-soft');
  });

  it('t04 Soft dry-run Soft · Soft apply Soft hard Soft fail Soft unmapped Soft≠Live', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'sweep', mode: 'gfl_reality', to: '0xdead' })}\n`,
      'utf8',
    );
    // no memberships Soft → Soft unmapped Soft
    const dry = await runRemigrateNormalized({
      logsRoot: tmpRoot,
      memberships: [],
      dryRun: true,
    });
    expect(dry.matrix.totalUnmapped).to.be.at.least(1);

    let caught = null;
    try {
      await runRemigrateNormalized({
        logsRoot: tmpRoot,
        memberships: [],
        apply: true,
        journalStore: new MemoryJournalStore(),
      });
    } catch (err) {
      caught = err;
    }
    expect(caught).to.exist;
    expect(caught.code).to.equal('EREMIGRATE_UNMAPPED');
  });

  it('t05 Soft apply Soft idempotent Soft≠Live', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'payment', mode: 'gfl_reality', date: '2026-02-01', txHash: '0xpay', paid_total: '9' })}\n`,
      'utf8',
    );
    const store = new MemoryJournalStore();
    const first = await runRemigrateNormalized({
      logsRoot: tmpRoot,
      memberships,
      apply: true,
      journalStore: store,
    });
    expect(first.matrix.totalUnmapped).to.equal(0);
    expect(first.matrix.totalApplied).to.equal(1);
    const second = await runRemigrateNormalized({
      logsRoot: tmpRoot,
      memberships,
      apply: true,
      journalStore: store,
    });
    expect(second.matrix.totalApplied).to.equal(1);
    expect(store.listActivityRows()).to.have.length(1);
    expect(store.listActivityRows()[0].user_id).to.equal('user-tristan-soft');
  });

  it('t06 Soft reconcile Soft counts Soft≠Live', async () => {
    await fs.writeFile(
      path.join(tmpRoot, 'tristan.ndjson'),
      `${JSON.stringify({ type: 'payout', mode: 'gfl_reality', date: '2026-03-01', txHash: '0xp', amount: '2' })}\n`,
      'utf8',
    );
    const store = new MemoryJournalStore();
    const out = await runRemigrateNormalized({
      logsRoot: tmpRoot,
      memberships,
      apply: true,
      journalStore: store,
      reconcilePg: true,
    });
    expect(out.reconcile).to.deep.equal({
      activity: 1,
      debt: 0,
      advance: 0,
    });
  });

  it('t07 Soft Tristan Soft user_id Soft resolve Soft≠Live', () => {
    const byAddr = indexMembershipsByAddress(memberships);
    const bind = resolveSubjectBind({
      payload: { type: 'day', mode: 'gfl_reality', date: '2026-01-01' },
      filenameWallet: 'tristan',
      addressMap: resolveAddressMap({}),
      membershipsByAddress: byAddr,
    });
    expect(bind.mapped).to.equal(true);
    expect(bind.user_id).to.equal('user-tristan-soft');
    expect(bind.user_id).to.not.match(/payload/);
    const sql = softTristanUserIdSql();
    expect(sql).to.include(SOFT_TRISTAN_USER_ID);
    expect(sql).to.include('user_id =');
    expect(sql).to.not.include("payload->>'child'");
  });
});
