'use strict';

/**
 * Soft≠Live JNORM-02 — NDJSON remigrate dry-run/apply + remap completeness.
 * Soft≠Live ≠ invent Live Pass / REQ-16 Done · Live remigrate Pass → JNORM-05.
 * Arch: 03-remap-remigrate-completeness Q2–Q5 · Q7.
 */

const fs = require('fs/promises');
const path = require('path');
const { assertJournalMode } = require('./journalMode');
const { hasUsefulNormalizedColumns } = require('./dualReadPreferColumns');
const { resolveIdempotentJournalId } = require('./importJournalId');
const {
  readNdjsonLines,
  isDuplicateError,
} = require('./importJournalsRunner');

const IN_SCOPE_WALLETS = Object.freeze(['tristan', 'bastian']);

const DEFAULT_ADDRESS_MAP = Object.freeze({
  tristan: '0x9dD219AF48085f2455E1403efA91755798DF34E3',
  bastian: '0x749ebB1791e33b1BBbEcAb8A7aF4Eb7C4f080867',
});

/**
 * @param {unknown} value
 * @returns {string}
 */
function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

/**
 * @param {string} dir
 * @returns {Promise<boolean>}
 */
async function isDir(dir) {
  try {
    const st = await fs.stat(dir);
    return st.isDirectory();
  } catch {
    return false;
  }
}

/**
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
async function listDirSafe(dir) {
  try {
    return await fs.readdir(dir);
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }
}

/**
 * Resolve address map Soft: env overrides DEFAULT Soft≠Live Soft.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {Record<string, string>}
 */
function resolveAddressMap(env = process.env) {
  const out = { ...DEFAULT_ADDRESS_MAP };
  const t =
    typeof env.TRISTAN_ADDRESS === 'string' ? env.TRISTAN_ADDRESS.trim() : '';
  const b =
    typeof env.BASTIAN_ADDRESS === 'string' ? env.BASTIAN_ADDRESS.trim() : '';
  if (t) out.tristan = t;
  if (b) out.bastian = b;
  return out;
}

/**
 * Build address → memberships[] Soft (case-insensitive).
 * @param {Array<{ address?: string, user_id?: string|null, family_id?: string|null }>} memberships
 * @returns {Map<string, Array<object>>}
 */
function indexMembershipsByAddress(memberships) {
  /** @type {Map<string, Array<object>>} */
  const map = new Map();
  for (const row of memberships || []) {
    const addr = lower(row.address);
    if (!addr) continue;
    const list = map.get(addr) || [];
    list.push(row);
    map.set(addr, list);
  }
  return map;
}

/**
 * Q4 Soft — discover in-scope remigrate sources Soft≠Live Soft.
 * Absent child file = listed with exists:false Soft (0 rows ≠ unmapped Soft).
 * @param {string} logsRoot
 * @returns {Promise<Array<{
 *   kind: 'activity'|'debt'|'advance',
 *   wallet: string,
 *   filePath: string,
 *   relativePath: string,
 *   exists: boolean,
 * }>>}
 */
async function discoverRemigrateSources(logsRoot) {
  const root = path.resolve(logsRoot);
  /** @type {Array<object>} */
  const sources = [];

  for (const wallet of IN_SCOPE_WALLETS) {
    const rel = `${wallet}.ndjson`;
    const abs = path.join(root, rel);
    let exists = false;
    try {
      const st = await fs.stat(abs);
      exists = st.isFile();
    } catch {
      exists = false;
    }
    sources.push({
      kind: 'activity',
      wallet,
      filePath: abs,
      relativePath: rel,
      exists,
    });
  }

  /**
   * @param {'debt'|'advance'} kind
   */
  async function addScoped(kind) {
    const kindRoot = path.join(root, kind);
    if (!(await isDir(kindRoot))) {
      for (const wallet of IN_SCOPE_WALLETS) {
        sources.push({
          kind,
          wallet,
          filePath: path.join(kindRoot, `(no-gfl_reality)/${wallet}.ndjson`),
          relativePath: `${kind}/(no-gfl_reality)/${wallet}.ndjson`,
          exists: false,
        });
      }
      return;
    }
    const dirs = (await listDirSafe(kindRoot)).filter((n) =>
      n.startsWith('gfl_reality--'),
    );
    if (dirs.length === 0) {
      for (const wallet of IN_SCOPE_WALLETS) {
        sources.push({
          kind,
          wallet,
          filePath: path.join(kindRoot, `(no-gfl_reality)/${wallet}.ndjson`),
          relativePath: `${kind}/(no-gfl_reality)/${wallet}.ndjson`,
          exists: false,
        });
      }
      return;
    }
    for (const dirName of dirs.sort()) {
      for (const wallet of IN_SCOPE_WALLETS) {
        const rel = `${kind}/${dirName}/${wallet}.ndjson`;
        const abs = path.join(root, rel);
        let exists = false;
        try {
          const st = await fs.stat(abs);
          exists = st.isFile();
        } catch {
          exists = false;
        }
        sources.push({
          kind,
          wallet,
          filePath: abs,
          relativePath: rel,
          exists,
        });
      }
    }
  }

  await addScoped('debt');
  await addScoped('advance');
  return sources;
}

/**
 * Q3 Soft — subject bind Soft≠Live Soft.
 * @param {{
 *   payload: object,
 *   filenameWallet: string,
 *   addressMap: Record<string, string>,
 *   membershipsByAddress: Map<string, Array<object>>,
 * }} args
 * @returns {{
 *   mapped: boolean,
 *   reason?: string,
 *   walletKey?: string,
 *   address?: string,
 *   user_id?: string,
 *   family_id?: string,
 * }}
 */
function resolveSubjectBind(args) {
  const { payload, filenameWallet, addressMap, membershipsByAddress } = args;
  /** @type {string|null} */
  let walletKey = null;
  /** @type {string|null} */
  let address = null;

  const fileKey = lower(filenameWallet);
  if (fileKey === 'tristan' || fileKey === 'bastian') {
    walletKey = fileKey;
    address = addressMap[fileKey] || null;
  }

  if (!walletKey) {
    const fromPayload = lower(payload.child ?? payload.wallet);
    if (fromPayload === 'tristan' || fromPayload === 'bastian') {
      walletKey = fromPayload;
      address = addressMap[fromPayload] || null;
    }
  }

  if (!walletKey) {
    const candidates = [payload.to, payload.from, payload.to_addr, payload.from_addr]
      .map(lower)
      .filter(Boolean);
    for (const cand of candidates) {
      for (const [key, addr] of Object.entries(addressMap)) {
        if (lower(addr) === cand) {
          walletKey = key;
          address = addr;
          break;
        }
      }
      if (walletKey) break;
    }
    if (!walletKey && candidates.length) {
      // direct membership lookup by chain address Soft
      for (const cand of candidates) {
        const hits = membershipsByAddress.get(cand) || [];
        const withUser = hits.filter(
          (m) => typeof m.user_id === 'string' && m.user_id.trim(),
        );
        if (withUser.length === 1) {
          return {
            mapped: true,
            walletKey: undefined,
            address: cand,
            user_id: String(withUser[0].user_id).trim(),
            family_id: String(withUser[0].family_id || '').trim() || undefined,
          };
        }
        if (withUser.length > 1) {
          return {
            mapped: false,
            reason: 'multi-family-address-collision',
            address: cand,
          };
        }
      }
    }
  }

  if (!walletKey || !address) {
    return { mapped: false, reason: 'subject-unresolved' };
  }

  const hits = membershipsByAddress.get(lower(address)) || [];
  const withUser = hits.filter(
    (m) => typeof m.user_id === 'string' && m.user_id.trim(),
  );
  if (withUser.length === 0) {
    return {
      mapped: false,
      reason: 'membership-user-id-absent',
      walletKey,
      address,
    };
  }
  if (withUser.length > 1) {
    const families = new Set(withUser.map((m) => String(m.family_id || '')));
    if (families.size > 1) {
      return {
        mapped: false,
        reason: 'multi-family-address-collision',
        walletKey,
        address,
      };
    }
  }
  const m = withUser[0];
  return {
    mapped: true,
    walletKey,
    address,
    user_id: String(m.user_id).trim(),
    family_id: String(m.family_id || '').trim() || undefined,
  };
}

/**
 * @param {object} payload
 * @returns {string|null}
 */
function resolveRecordedAt(payload) {
  const timestamps =
    payload.timestamps && typeof payload.timestamps === 'object'
      ? payload.timestamps
      : null;
  const raw =
    payload.timestamp ??
    payload.ts ??
    payload.date ??
    payload.recorded_at ??
    timestamps?.recorded_at ??
    null;
  if (raw == null || raw === '') return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const ms = raw < 1e12 ? raw * 1000 : raw;
    return new Date(ms).toISOString();
  }
  const s = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return `${s}T00:00:00.000Z`;
  }
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

/**
 * JNORM-09 Soft≠Live — residual key inventory → `attrs` jsonb Soft.
 * Contract G-COL-01 Soft≠Live: residual lives in `attrs` · ≠ invent per-type tables Soft≠Live.
 * SSOT inventory: story STORY-SCR-CAPY-JNORM-09 · arch-02 Soft≠Live.
 * Writers Soft≠Live: ndjsonLogWriter.js · activityJournal.js · debtWriter.js · advanceWriter.js.
 */
const ACTIVITY_ATTRS_KEYS_BY_TYPE = Object.freeze({
  day: Object.freeze(['expected', 'actual', 'match', 'owed', 'wallet', 'child']),
  payment: Object.freeze([
    'period',
    'days',
    'confirmed',
    'mock',
    'launched_by',
    'wallet',
  ]),
  activity_validated: Object.freeze([
    'system',
    'level',
    'subject',
    'activityType',
    'subtype',
    'templateId',
    'metricDef',
    'value',
    'direction',
    'validatedBy',
    'period',
    'wallet',
  ]),
  payout: Object.freeze(['mock', 'wallet']),
  charge: Object.freeze([
    'requested',
    'shortfall',
    'split',
    'batch_id',
    'launched_by',
    'mock',
    'wallet',
  ]),
  sweep: Object.freeze(['launched_by', 'mock', 'wallet']),
});

/** Payload keys consumed by flat activity columns (JNORM-14 fallback Soft≠Live). */
const ACTIVITY_FLAT_PAYLOAD_KEYS = Object.freeze(
  new Set([
    'type',
    'amount',
    'amount_human',
    'paid_total',
    'from',
    'to',
    'from_addr',
    'to_addr',
    'txHash',
    'tx_hash',
    'block',
    'submission_id',
    'date',
    'timestamp',
    'recorded_at',
    'timestamps',
    'mode',
  ]),
);

/** Debt / advance sanction-style + obligation residual Soft≠Live (not flat columns Soft). */
const DEBT_ADVANCE_ATTRS_KEYS = Object.freeze([
  'sanction_id',
  'sanction_type',
  'override',
  'override_reason',
  'violated_rules',
  'dates',
  'gadget_minutes',
  'decisions',
  'event_id',
  'child',
  'amount_unit',
  'schema_version',
]);

/**
 * Pick residual keys from payload into attrs Soft≠Live.
 * @param {object} payload
 * @param {readonly string[]} keys
 * @returns {object|null} null when no residual Soft≠Live
 */
function pickAttrsKeys(payload, keys) {
  if (!payload || typeof payload !== 'object' || !keys || keys.length === 0) {
    return null;
  }
  /** @type {Record<string, unknown>} */
  const out = {};
  let found = false;
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(payload, key) && payload[key] != null) {
      out[key] = payload[key];
      found = true;
    }
  }
  return found ? out : null;
}

/**
 * Unknown activity entry_type → copy unconsumed payload keys into attrs Soft≠Live.
 * @param {object} payload
 * @returns {object|null}
 */
function pickActivityAttrsFallback(payload) {
  if (!payload || typeof payload !== 'object') return null;
  /** @type {Record<string, unknown>} */
  const out = {};
  let found = false;
  for (const key of Object.keys(payload)) {
    if (ACTIVITY_FLAT_PAYLOAD_KEYS.has(key)) continue;
    const val = payload[key];
    if (val == null) continue;
    out[key] = val;
    found = true;
  }
  return found ? out : null;
}

/**
 * Build attrs residual Soft≠Live for remigrate / columnar write Soft.
 * @param {{ kind: 'activity'|'debt'|'advance', payload: object }} args
 * @returns {object|null}
 */
function buildAttrsResidual(args) {
  const { kind, payload } = args;
  if (!payload || typeof payload !== 'object') return null;
  if (kind === 'activity') {
    const entryType =
      typeof payload.type === 'string' ? payload.type.trim() : '';
    const keys = ACTIVITY_ATTRS_KEYS_BY_TYPE[entryType] || null;
    if (keys) return pickAttrsKeys(payload, keys);
    return pickActivityAttrsFallback(payload);
  }
  if (kind === 'debt' || kind === 'advance') {
    return pickAttrsKeys(payload, DEBT_ADVANCE_ATTRS_KEYS);
  }
  return null;
}

/**
 * Build normalized column patch Soft≠Live Soft (dual-write forever forbidden Soft —
 * remigrate sets columns Soft; payload kept for dual-read Soft).
 * @param {{
 *   kind: 'activity'|'debt'|'advance',
 *   payload: object,
 *   mode: string,
 *   bind: { user_id: string, family_id?: string },
 * }} args
 * @returns {object}
 */
function buildNormalizedColumns(args) {
  const { kind, payload, mode, bind } = args;
  const entryType =
    typeof payload.type === 'string' ? payload.type.trim() : null;
  const base = {
    mode,
    family_id: bind.family_id || null,
    user_id: bind.user_id,
    entry_type: entryType,
    recorded_at: resolveRecordedAt(payload),
  };

  const txHashCol =
    payload.txHash != null
      ? String(payload.txHash)
      : payload.tx_hash != null
        ? String(payload.tx_hash)
        : null;

  const attrs = buildAttrsResidual({ kind, payload });

  if (kind === 'activity') {
    return {
      ...base,
      amount_raw:
        payload.amount != null
          ? String(payload.amount)
          : payload.paid_total != null
            ? String(payload.paid_total)
            : null,
      amount_human:
        payload.amount_human != null ? String(payload.amount_human) : null,
      from_addr: payload.from != null ? String(payload.from) : null,
      to_addr: payload.to != null ? String(payload.to) : null,
      tx_hash: txHashCol,
      block: payload.block != null ? String(payload.block) : null,
      submission_id:
        payload.submission_id != null ? String(payload.submission_id) : null,
      attrs,
    };
  }

  const scope = payload.scope && typeof payload.scope === 'object' ? payload.scope : {};
  const amounts =
    payload.amounts && typeof payload.amounts === 'object' ? payload.amounts : null;
  const flat = {
    ...base,
    amount_raw:
      payload.amount != null
        ? String(payload.amount)
        : payload.amount_raw != null
          ? String(payload.amount_raw)
          : amounts?.amount != null
            ? String(amounts.amount)
            : null,
    remainder_before:
      payload.remainder_before != null ? String(payload.remainder_before) : null,
    remainder_after:
      payload.remainder_after != null ? String(payload.remainder_after) : null,
    tx_hash: txHashCol,
    comment: payload.comment != null ? String(payload.comment) : null,
    operation_id:
      payload.operation_id != null ? String(payload.operation_id) : null,
    scope_chain_id:
      scope.chain_id != null
        ? String(scope.chain_id)
        : scope.chainId != null
          ? String(scope.chainId)
          : null,
    scope_token: scope.token != null ? String(scope.token) : null,
    scope_pool: scope.pool != null ? String(scope.pool) : null,
    attrs,
  };
  if (kind === 'debt') {
    return {
      ...flat,
      debt_id: payload.debt_id != null ? String(payload.debt_id) : null,
    };
  }
  return {
    ...flat,
    advance_id: payload.advance_id != null ? String(payload.advance_id) : null,
  };
}

/**
 * @param {{
 *   kind: string,
 *   store: object,
 *   id: string,
 *   mode: string,
 *   payload: object,
 *   columns: object,
 * }} args
 */
async function upsertNormalized(args) {
  const { kind, store, id, mode, payload, columns } = args;
  const col = columns && typeof columns === 'object' ? { ...columns } : {};
  const columnsPrimary =
    hasUsefulNormalizedColumns(col) && col.user_id != null;
  const upsertPayload = columnsPrimary ? null : payload;
  if (typeof store.upsertNormalizedActivity === 'function') {
    if (kind === 'activity') {
      return store.upsertNormalizedActivity({
        id,
        mode,
        payload: upsertPayload,
        columns: col,
      });
    }
    if (kind === 'debt') {
      return store.upsertNormalizedDebt({
        id,
        mode,
        payload: upsertPayload,
        columns: col,
      });
    }
    if (kind === 'advance') {
      return store.upsertNormalizedAdvance({
        id,
        mode,
        payload: upsertPayload,
        columns: col,
      });
    }
  }
  // Fallback Soft: append-or-skip Soft then updateNormalized Soft if Present Soft
  if (typeof store.updateNormalizedColumns === 'function') {
    try {
      return await store.updateNormalizedColumns({ kind, id, columns: col });
    } catch (err) {
      if (err && err.code === 'EJOURNAL_NOT_FOUND') {
        const { prepareColumnsPrimaryJournalAppend } = require('./columnsPrimaryWrite');
        const appendInput = columnsPrimary
          ? prepareColumnsPrimaryJournalAppend({
              kind,
              id,
              mode,
              payload,
              user_id: col.user_id,
              family_id: col.family_id,
              columns: col,
            })
          : { id, mode, payload };
        if (kind === 'activity') await store.appendActivity(appendInput);
        else if (kind === 'debt') await store.appendDebt(appendInput);
        else await store.appendAdvance(appendInput);
        return store.updateNormalizedColumns({ kind, id, columns: col });
      }
      throw err;
    }
  }
  const err = new Error(
    'journalStore missing upsertNormalized* / updateNormalizedColumns Soft≠Live',
  );
  err.code = 'EREMIGRATE_NO_STORE';
  throw err;
}

/**
 * Soft remigrate runner Soft≠Live Soft.
 * @param {{
 *   logsRoot: string,
 *   memberships: Array<object>,
 *   addressMap?: Record<string, string>,
 *   journalStore?: object,
 *   apply?: boolean,
 *   dryRun?: boolean,
 *   reconcilePg?: boolean,
 * }} opts
 */
async function runRemigrateNormalized(opts) {
  if (!opts || typeof opts.logsRoot !== 'string' || !opts.logsRoot.trim()) {
    const err = new Error('logsRoot required');
    err.code = 'EREMIGRATE_BAD_ROOT';
    throw err;
  }
  if (!Array.isArray(opts.memberships)) {
    const err = new Error('memberships array required (read-only Soft)');
    err.code = 'EREMIGRATE_NO_MEMBERSHIPS';
    throw err;
  }

  const effectiveDryRun =
    opts.apply === true ? false : opts.dryRun === false ? false : true;
  const addressMap = opts.addressMap || resolveAddressMap();
  const membershipsByAddress = indexMembershipsByAddress(opts.memberships);

  const sources = await discoverRemigrateSources(opts.logsRoot);
  const byKind = {
    activity: { read: 0, mapped: 0, unmapped: 0, applied: 0, skipped: 0 },
    debt: { read: 0, mapped: 0, unmapped: 0, applied: 0, skipped: 0 },
    advance: { read: 0, mapped: 0, unmapped: 0, applied: 0, skipped: 0 },
  };
  /** @type {Array<object>} */
  const unmappedSamples = [];
  /** @type {Array<object>} */
  const mappedRows = [];

  for (const src of sources) {
    if (!src.exists) continue;
    const lines = await readNdjsonLines(src.filePath);
    for (const payload of lines) {
      if (src.kind === 'activity') {
        // Q4 Soft: Soft activity Soft Soft Soft requires Soft Soft payload.mode Soft Soft = Soft Soft gfl_reality Soft Soft Soft≠Live Soft Soft
        if (payload.mode !== 'gfl_reality') continue;
      } else if (
        payload.mode != null &&
        payload.mode !== '' &&
        payload.mode !== 'gfl_reality'
      ) {
        // debt/advance Soft under Soft gfl_reality--* Soft Soft Soft · Soft Soft null Soft Soft mode Soft Soft OK Soft Soft Soft≠Live Soft Soft
        continue;
      }

      const mode = assertJournalMode('gfl_reality');
      byKind[src.kind].read += 1;

      const bind = resolveSubjectBind({
        payload,
        filenameWallet: src.wallet,
        addressMap,
        membershipsByAddress,
      });
      const id = resolveIdempotentJournalId(payload, {
        wallet: bind.walletKey || src.wallet,
        mode,
      });

      if (!bind.mapped || !bind.user_id) {
        byKind[src.kind].unmapped += 1;
        if (unmappedSamples.length < 25) {
          unmappedSamples.push({
            kind: src.kind,
            id,
            relativePath: src.relativePath,
            reason: bind.reason || 'unmapped',
            type: payload.type || null,
          });
        }
        continue;
      }

      byKind[src.kind].mapped += 1;
      const columns = buildNormalizedColumns({
        kind: src.kind,
        payload,
        mode,
        bind: { user_id: bind.user_id, family_id: bind.family_id },
      });
      mappedRows.push({
        kind: src.kind,
        id,
        mode,
        payload,
        columns,
        walletKey: bind.walletKey || src.wallet,
        user_id: bind.user_id,
        family_id: bind.family_id || null,
      });
    }
  }

  const totalRead =
    byKind.activity.read + byKind.debt.read + byKind.advance.read;
  const totalMapped =
    byKind.activity.mapped + byKind.debt.mapped + byKind.advance.mapped;
  const totalUnmapped =
    byKind.activity.unmapped + byKind.debt.unmapped + byKind.advance.unmapped;

  const matrix = {
    sources: sources.map((s) => ({
      kind: s.kind,
      wallet: s.wallet,
      relativePath: s.relativePath,
      exists: s.exists,
    })),
    byKind,
    totalRead,
    totalMapped,
    totalUnmapped,
    unmappedSamples,
  };

  if (effectiveDryRun) {
    return {
      dryRun: true,
      hardFail: false,
      matrix,
      Soft_ne_Live: true,
      live_pass: false,
      residual: 'Live remigrate Pass → JNORM-05',
    };
  }

  if (totalUnmapped > 0) {
    const err = new Error(
      `remigrate apply hard fail Soft: unmapped=${totalUnmapped} Soft≠Live (AC-N05 / Q2)`,
    );
    err.code = 'EREMIGRATE_UNMAPPED';
    err.matrix = matrix;
    throw err;
  }

  const store = opts.journalStore;
  if (!store) {
    const err = new Error('journalStore required for --apply Soft≠Live');
    err.code = 'EREMIGRATE_NO_STORE';
    throw err;
  }

  for (const row of mappedRows) {
    try {
      await upsertNormalized({
        kind: row.kind,
        store,
        id: row.id,
        mode: row.mode,
        payload: row.payload,
        columns: row.columns,
      });
      byKind[row.kind].applied += 1;
    } catch (err) {
      if (isDuplicateError(err)) {
        // idempotent Soft: treat as skip Soft after columns update Soft retry Soft
        try {
          if (typeof store.updateNormalizedColumns === 'function') {
            await store.updateNormalizedColumns({
              kind: row.kind,
              id: row.id,
              columns: row.columns,
            });
            byKind[row.kind].applied += 1;
            continue;
          }
        } catch {
          // fall through Soft
        }
        byKind[row.kind].skipped += 1;
        continue;
      }
      throw err;
    }
  }

  /** @type {object|null} */
  let reconcile = null;
  if (opts.reconcilePg && typeof store.countByKind === 'function') {
    reconcile = await store.countByKind();
  }

  return {
    dryRun: false,
    hardFail: false,
    matrix: {
      ...matrix,
      byKind,
      totalApplied:
        byKind.activity.applied + byKind.debt.applied + byKind.advance.applied,
      totalSkipped:
        byKind.activity.skipped + byKind.debt.skipped + byKind.advance.skipped,
    },
    reconcile,
    Soft_ne_Live: true,
    live_pass: false,
    residual: 'Live remigrate Pass → JNORM-05',
  };
}

/**
 * Soft Tristan user_id Soft from sql-pack Soft≠Live Soft (AC-N06 Soft).
 * Soft≠Live ≠ invent Live Pass Soft.
 */
const SOFT_TRISTAN_USER_ID = 'cf55d781-8637-40b9-9dda-1f449a042094';

/**
 * Soft Tristan SQL Soft by user_id Soft≠Live Soft (not Soft payload Soft child Soft filter Soft).
 * @param {string} [userId]
 * @returns {string}
 */
function softTristanUserIdSql(userId = SOFT_TRISTAN_USER_ID) {
  const uid = String(userId || SOFT_TRISTAN_USER_ID).replace(/'/g, "''");
  return [
    `-- Soft≠Live JNORM-02 AC-N06 Soft Tristan filter by user_id column only`,
    `select id, mode, entry_type, recorded_at, family_id, user_id`,
    `from public.activity_journal_entries`,
    `where user_id = '${uid}' and mode = 'gfl_reality'`,
    `order by recorded_at nulls last`,
    `limit 20;`,
    ``,
    `select id, mode, entry_type, recorded_at, family_id, user_id, debt_id`,
    `from public.debt_journal_entries`,
    `where user_id = '${uid}' and mode = 'gfl_reality'`,
    `order by recorded_at nulls last`,
    `limit 20;`,
    ``,
    `select id, mode, entry_type, recorded_at, family_id, user_id, advance_id`,
    `from public.advance_journal_entries`,
    `where user_id = '${uid}' and mode = 'gfl_reality'`,
    `order by recorded_at nulls last`,
    `limit 20;`,
  ].join('\n');
}

/**
 * Soft read memberships Soft (read-only Soft · AC-N04 Soft).
 * @param {{ from: Function }} client
 * @returns {Promise<Array<object>>}
 */
async function loadMembershipsReadonly(client) {
  if (!client || typeof client.from !== 'function') {
    const err = new Error('supabase client required for memberships Soft');
    err.code = 'EREMIGRATE_NO_CLIENT';
    throw err;
  }
  const { data, error } = await client
    .from('memberships')
    .select('id,family_id,role,address,user_id');
  if (error) {
    const err = new Error(error.message || 'memberships read failed Soft');
    err.code = 'EREMIGRATE_MEMBERSHIPS_READ';
    throw err;
  }
  return data || [];
}

module.exports = {
  IN_SCOPE_WALLETS,
  DEFAULT_ADDRESS_MAP,
  SOFT_TRISTAN_USER_ID,
  resolveAddressMap,
  indexMembershipsByAddress,
  discoverRemigrateSources,
  resolveSubjectBind,
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_ATTRS_KEYS_BY_TYPE,
  ACTIVITY_FLAT_PAYLOAD_KEYS,
  pickActivityAttrsFallback,
  DEBT_ADVANCE_ATTRS_KEYS,
  runRemigrateNormalized,
  loadMembershipsReadonly,
  resolveRecordedAt,
  softTristanUserIdSql,
};
