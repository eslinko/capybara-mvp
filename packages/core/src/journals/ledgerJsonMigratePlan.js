'use strict';

/**
 * LPOST-02 — pure JSON → §4 row plan (no DB; standalone family SSOT).
 * Soft≠Live · ≠ invent Live migrate Pass / REQ-17 Done.
 */

const TOKEN_SCALE = 10n ** 8n;

const TRIAL_LEDGER_ADDRESSES = new Set(
  [
    '0x2222222222222222222222222222222222222222',
    '0x3333333333333333333333333333333333333333',
    '0x4444444444444444444444444444444444444444',
  ].map((a) => a.toLowerCase()),
);

/** REQ §6 — duplicated here (standalone; no journal remigrate import). */
const LEDGER_FAMILY_SSOT = Object.freeze({
  familyId: 'fam-4f20746e4f2cb41c',
  parent: Object.freeze({
    membershipId: 'm-founder-a78ca2622522',
    userId: 'd2b7aaf1-d740-468c-b1a2-ddaead205716',
    address: '0xbd9a51792c36d21dc203320d7055ed8e305e41ef',
    legacyAddress: '0x12dc497c4f65c275ee13e385bb67fdd6c689a8f4',
  }),
  children: Object.freeze({
    tristan: Object.freeze({
      membershipId: 'm-invitee-1-1795812745973',
      userId: 'cf55d781-8637-40b9-9dda-1f449a042094',
      address: '0x9dd219af48085f2455e1403efa91755798df34e3',
    }),
    bastian: Object.freeze({
      membershipId: 'm-invitee-2-1795812814598',
      userId: 'b71ee25e-b099-479e-8522-bcaaa91f99d2',
      address: '0x749ebb1791e33b1bbbecab8a7af4eb7c4f080867',
    }),
  }),
});

const CHILD_NAMES = new Set(['tristan', 'bastian']);
const SKIP_TYPES = new Set(['token_minted', 'token_deployed']);
const MONEY_TYPES = new Set([
  'payment',
  'payout',
  'sweep',
  'charge',
  'repay-settled',
  'issue',
  'settle',
]);

function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

function isTrialLedgerAddress(addr) {
  return TRIAL_LEDGER_ADDRESSES.has(lower(addr));
}

function childNameFromBasename(fileBasename) {
  const base = lower((fileBasename || '').replace(/\.ndjson$/i, ''));
  if (CHILD_NAMES.has(base)) return base;
  return null;
}

function childNameFromTransferSideAddress(addr) {
  const a = lower(addr);
  if (!a || isTrialLedgerAddress(a)) return null;
  for (const [name, row] of Object.entries(LEDGER_FAMILY_SSOT.children)) {
    if (a === row.address) return name;
  }
  return null;
}

function resolveChildName(json, fileBasename) {
  const w = lower(json.wallet || json.child);
  if (CHILD_NAMES.has(w)) return w;
  const fromFile = childNameFromBasename(fileBasename);
  if (fromFile) return fromFile;
  const addr = lower(json.wallet || json.child);
  for (const [name, row] of Object.entries(LEDGER_FAMILY_SSOT.children)) {
    if (addr === row.address) return name;
  }
  const type = lower(json.type);
  let side = null;
  if (type === 'payment' || type === 'payout') {
    side = json.to;
  } else if (type === 'charge' || type === 'sweep') {
    side = json.from;
  }
  if (side) {
    return childNameFromTransferSideAddress(side);
  }
  return null;
}

function paymentTxHash(json) {
  const h = json.txHash ?? json.tx_hash;
  if (h == null || !String(h).trim()) return null;
  return String(h).trim();
}

function resolveMembershipIdForAddress(address) {
  const a = lower(address);
  if (a === LEDGER_FAMILY_SSOT.parent.address || a === LEDGER_FAMILY_SSOT.parent.legacyAddress) {
    return LEDGER_FAMILY_SSOT.parent.membershipId;
  }
  for (const row of Object.values(LEDGER_FAMILY_SSOT.children)) {
    if (a === row.address) return row.membershipId;
  }
  return null;
}

function resolvePoolParent(poolAddr) {
  const a = lower(poolAddr);
  const p = LEDGER_FAMILY_SSOT.parent;
  if (a === p.address || a === p.legacyAddress) return p.membershipId;
  return null;
}

/**
 * @param {{ json: object, pathMock?: boolean, fileBasename?: string }} ctx
 */
function resolveLedgerEventMode(ctx) {
  const { json, pathMock, fileBasename } = ctx;
  if (pathMock || json.mock === true) return 'mock';
  if (typeof json.mode === 'string' && json.mode.trim()) return json.mode.trim();
  if (json.scope && typeof json.scope.mode === 'string' && json.scope.mode.trim()) {
    return json.scope.mode.trim();
  }
  const type = lower(json.type);
  if (MONEY_TYPES.has(type)) {
    throw new Error(`LPOST-02: missing mode for monetary type ${type}`);
  }
  return json.mode || (json.scope && json.scope.mode) || 'mock';
}

function resolveRecordedAt(json) {
  const ts =
    (json.timestamps && json.timestamps.recorded_at) ||
    json.timestamp ||
    json.ts;
  if (!ts) throw new Error('LPOST-02: missing recorded time');
  return new Date(ts).toISOString();
}

function parseTokenRawString(value) {
  const s = String(value ?? '').trim();
  if (!s || !/^-?\d+$/.test(s)) throw new Error(`LPOST-02: invalid token_raw ${value}`);
  const n = BigInt(s);
  if (n <= 0n) throw new Error('LPOST-02: amount must be positive');
  return n;
}

/** Allowance day `actual` may be zero. */
function parseNonNegativeTokenRaw(value) {
  const s = String(value ?? '').trim();
  if (!s || !/^-?\d+$/.test(s)) throw new Error(`LPOST-02: invalid token_raw ${value}`);
  const n = BigInt(s);
  if (n < 0n) throw new Error('LPOST-02: amount must be non-negative');
  return n;
}

function humanAmountToRaw(human) {
  const s = String(human ?? '').trim();
  if (!s) throw new Error('LPOST-02: empty human amount');
  const parts = s.split('.');
  const whole = parts[0] || '0';
  const frac = (parts[1] || '').padEnd(8, '0').slice(0, 8);
  const raw = BigInt(whole) * TOKEN_SCALE + BigInt(frac.padEnd(8, '0'));
  if (raw <= 0n) throw new Error('LPOST-02: human amount must be positive');
  return raw;
}

function rawToHuman(raw) {
  const s = raw.toString().padStart(9, '0');
  const whole = s.slice(0, -8) || '0';
  const frac = s.slice(-8);
  return `${whole}.${frac}`;
}

function postingRow(partial) {
  return {
    purpose: partial.purpose,
    from_membership_id: partial.from_membership_id,
    to_membership_id: partial.to_membership_id,
    amount_raw: partial.amount_raw.toString(),
    amount_human: rawToHuman(partial.amount_raw),
    tx_hash: partial.tx_hash ?? null,
    block_no: partial.block_no ?? null,
    status: 'posted',
    posted_at: partial.posted_at,
    mode: partial.mode,
    comment: partial.comment ?? null,
    batch_id: partial.batch_id ?? null,
    _key: partial._key || null,
  };
}

function eventDayKey(childName, day) {
  return `day:${childName}:${day}`;
}

function eventPaymentTxKey(childName, txHash) {
  return `paytx:${childName}:${lower(txHash)}`;
}

function eventSubmissionKey(submissionId) {
  return `sub:${submissionId}`;
}

function eventDebtAdvanceKey(eventId) {
  return `evt:${eventId}`;
}

function computeEventKey(json, childName, fileBasename) {
  const type = lower(json.type);
  if (type === 'day') {
    const day = json.date || json.day;
    if (!childName || !day) throw new Error('LPOST-02: day key incomplete');
    return eventDayKey(childName, day);
  }
  if (type === 'payment' || type === 'payout' || type === 'sweep' || type === 'charge') {
    if (type === 'payment') {
      const tx = paymentTxHash(json);
      if (tx) {
        if (!childName) throw new Error('LPOST-02: payment txHash without child');
        return eventPaymentTxKey(childName, tx);
      }
    }
    if (json.submission_id) return eventSubmissionKey(json.submission_id);
  }
  if (json.submission_id && (type === 'activity_validated' || type === 'payout')) {
    return eventSubmissionKey(json.submission_id);
  }
  if (json.event_id) return eventDebtAdvanceKey(json.event_id);
  if (json.id) return `id:${json.id}`;
  return `anon:${type}:${JSON.stringify(json).slice(0, 80)}`;
}

/**
 * Merge file + payload events; payload wins on same key (AC-LPOST-02a).
 * @param {Array<{ source: 'file'|'payload', fileBasename?: string, pathMock?: boolean, json: object }>} events
 */
function mergeLedgerEventsByKey(events) {
  const map = new Map();
  const order = [];
  for (const entry of events) {
    const childName = resolveChildName(entry.json, entry.fileBasename);
    const key = computeEventKey(entry.json, childName, entry.fileBasename);
    if (!map.has(key)) order.push(key);
    const prev = map.get(key);
    if (entry.source === 'payload') {
      map.set(key, { ...entry, childName, _key: key });
    } else if (!prev) {
      map.set(key, { ...entry, childName, _key: key });
    }
  }
  return order.map((k) => map.get(k));
}

function transferTouchesTrial(json) {
  return (
    isTrialLedgerAddress(json.from) ||
    isTrialLedgerAddress(json.to) ||
    isTrialLedgerAddress(json.wallet)
  );
}

function assertKnownTransferEndpoints(json, childName) {
  const from = lower(json.from);
  const to = lower(json.to);
  if (from && !isTrialLedgerAddress(from) && !resolveMembershipIdForAddress(from)) {
    throw new Error(`LPOST-02: unknown from address ${from}`);
  }
  if (to && !isTrialLedgerAddress(to) && !resolveMembershipIdForAddress(to)) {
    throw new Error(`LPOST-02: unknown to address ${to}`);
  }
  if (!childName && !resolveChildName(json, null)) {
    throw new Error('LPOST-02: unknown child');
  }
}

/**
 * @param {Array<{ source: 'file'|'payload', fileBasename?: string, pathMock?: boolean, json: object }>} events
 */
function nextCalendarDay(ymd) {
  const d = new Date(`${ymd}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function planFail(partial, error) {
  return {
    ok: false,
    error,
    skipped: partial.skipped,
    postings: partial.postings,
    allowances: partial.allowances,
    allowanceLines: partial.allowanceLines,
    assessments: partial.assessments,
    debts: partial.debts,
    debtEvents: partial.debtEvents,
    debtSanctionDays: partial.debtSanctionDays,
    advances: partial.advances,
  };
}

/**
 * @param {unknown} d payment.days element (date string or day-shaped object)
 * @returns {string|null}
 */
function paymentDayYmd(d) {
  if (typeof d === 'string') {
    const trimmed = d.trim();
    return trimmed || null;
  }
  if (d && typeof d === 'object') {
    const ymd = d.date || d.day;
    return typeof ymd === 'string' && ymd.trim() ? ymd.trim() : null;
  }
  return null;
}

/**
 * @param {Array<{ childName?: string, fileBasename?: string, json: object }>} merged
 * @returns {Map<string, object>}
 */
function buildDayRowIndex(merged) {
  const index = new Map();
  for (const entry of merged) {
    if (lower(entry.json.type) !== 'day') continue;
    const childName = entry.childName || resolveChildName(entry.json, entry.fileBasename);
    const dayYmd = entry.json.date || entry.json.day;
    if (!childName || !dayYmd) continue;
    index.set(`${childName}:${dayYmd}`, entry.json);
  }
  return index;
}

function collectPaymentDaysByChild(merged, partial) {
  const paymentDaysByChild = new Map();
  for (const entry of merged) {
    if (lower(entry.json.type) !== 'payment') continue;
    const childName = entry.childName || resolveChildName(entry.json, entry.fileBasename);
    if (!childName) continue;
    const days = Array.isArray(entry.json.days) ? entry.json.days : [];
    for (const d of days) {
      const day = paymentDayYmd(d);
      if (!day) continue;
      const set = paymentDaysByChild.get(childName) || new Set();
      if (set.has(day)) {
        return { ok: false, error: 'LPOST-02: duplicate day across payments for child' };
      }
      set.add(day);
      paymentDaysByChild.set(childName, set);
    }
  }
  return { ok: true, paymentDaysByChild };
}

function assertNoDuplicatePaymentTxHash(events) {
  /** @type {Map<string, 'file'|'payload'|'merged-pair'>} */
  const seen = new Map();
  for (const entry of events) {
    const tx = paymentTxHash(entry.json);
    if (lower(entry.json.type) !== 'payment' || !tx) continue;
    const childName = resolveChildName(entry.json, entry.fileBasename);
    if (!childName) continue;
    const eventKey = computeEventKey(entry.json, childName, entry.fileBasename);
    const prev = seen.get(eventKey);
    if (prev === 'file' && entry.source === 'payload') {
      seen.set(eventKey, 'merged-pair');
      continue;
    }
    if (prev === 'merged-pair' && entry.source === 'file') {
      continue;
    }
    if (prev) {
      throw new Error('LPOST-02: duplicate payment txHash for child');
    }
    seen.set(eventKey, entry.source === 'payload' ? 'payload' : 'file');
  }
}

function buildLedgerMigratePlan(events) {
  try {
    assertNoDuplicatePaymentTxHash(events);
  } catch (err) {
    return {
      ok: false,
      error: err.message,
      skipped: [],
      postings: [],
      allowances: [],
      allowanceLines: [],
      assessments: [],
      debts: [],
      debtEvents: [],
      debtSanctionDays: [],
      advances: [],
    };
  }

  const skipped = [];
  const postings = [];
  const allowances = [];
  const allowanceLines = [];
  const assessments = [];
  const debts = [];
  const debtEvents = [];
  const debtSanctionDays = [];
  const advances = [];

  const merged = mergeLedgerEventsByKey(events);
  const partial = {
    skipped,
    postings,
    allowances,
    allowanceLines,
    assessments,
    debts,
    debtEvents,
    debtSanctionDays,
    advances,
  };

  const paymentDaysCollect = collectPaymentDaysByChild(merged, partial);
  if (!paymentDaysCollect.ok) {
    return planFail(partial, paymentDaysCollect.error);
  }
  const paymentDaysByChild = paymentDaysCollect.paymentDaysByChild;
  const dayRowIndex = buildDayRowIndex(merged);
  const orphanDayEntries = [];

  for (const entry of merged) {
    const json = entry.json;
    const type = lower(json.type);
    if (SKIP_TYPES.has(type)) continue;

    if (transferTouchesTrial(json)) {
      skipped.push({ reason: 'trial-address', type, key: entry._key });
      continue;
    }

    const childName = entry.childName || resolveChildName(json, entry.fileBasename);
    if (!childName && type !== 'issue' && type !== 'settle' && type !== 'forgive' && !json.event_id) {
      if (type === 'sweep' || type === 'charge' || type === 'payment') {
        throw new Error('LPOST-02: unknown child for transfer event');
      }
    }

    let mode;
    try {
      mode = resolveLedgerEventMode(entry);
    } catch (err) {
      return { ok: false, error: err.message, skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
    }

  /** @type {string|null} */
    let postedAt;
    if (type === 'day') {
      const dayYmd = json.date || json.day;
      const paySet = childName && paymentDaysByChild.get(childName);
      if (paySet && dayYmd && paySet.has(dayYmd)) {
        continue;
      }
      postedAt = null;
    } else {
      postedAt = resolveRecordedAt(json);
    }
    let handled = false;

    if (type === 'sweep' || type === 'charge') {
      try {
        assertKnownTransferEndpoints(json, childName);
      } catch (err) {
        return planFail(partial, err.message);
      }
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const parentM = LEDGER_FAMILY_SSOT.parent.membershipId;
      const amountRaw = parseTokenRawString(json.amount);
      postings.push(
        postingRow({
          purpose: type === 'sweep' ? 'sweep' : 'pool_charge',
          from_membership_id: childM,
          to_membership_id: parentM,
          amount_raw: amountRaw,
          tx_hash: json.txHash || null,
          block_no: json.block ?? null,
          posted_at: postedAt,
          mode,
          batch_id: type === 'charge' ? json.batch_id || null : null,
          _key: entry._key,
        }),
      );
      handled = true;
      continue;
    }

    if (type === 'payment') {
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const parentM = LEDGER_FAMILY_SSOT.parent.membershipId;
      const paidTotal = parseTokenRawString(json.paid_total);
      const days = Array.isArray(json.days) ? json.days : [];
      let rateRaw = null;
      let debtSum = 0n;
      for (const d of days) {
        const dayYmd = paymentDayYmd(d);
        if (!dayYmd) {
          return planFail(partial, 'LPOST-02: payment days entry missing date');
        }
        let exp;
        let act;
        if (typeof d === 'string') {
          const dayJson = dayRowIndex.get(`${childName}:${dayYmd}`);
          if (!dayJson) {
            return planFail(partial, 'LPOST-02: payment day missing matching day row');
          }
          exp = parseTokenRawString(dayJson.expected);
          act = parseNonNegativeTokenRaw(dayJson.actual);
        } else {
          exp = parseTokenRawString(d.expected);
          act = parseNonNegativeTokenRaw(d.actual);
        }
        if (rateRaw === null) rateRaw = exp;
        else if (rateRaw !== exp) {
          return {
            ok: false,
            error: 'LPOST-02: mixed expected in one payment',
            skipped,
            postings,
            allowances,
            allowanceLines,
            assessments,
            debts,
            debtEvents,
            debtSanctionDays,
            advances,
          };
        }
        const owed = exp > act ? exp - act : 0n;
        debtSum += owed;
        allowanceLines.push({
          allowance_key: `pay:${entry._key}`,
          day: dayYmd,
          expected_raw: exp.toString(),
          actual_raw: act.toString(),
        });
      }
      if (debtSum !== paidTotal) {
        return { ok: false, error: 'LPOST-02: day debts do not match paid_total', skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
      }
      const rateForAllowance = rateRaw ?? 0n;
      const posting =
        paidTotal > 0n
          ? postingRow({
              purpose: 'daily_payout',
              from_membership_id: parentM,
              to_membership_id: childM,
              amount_raw: paidTotal,
              tx_hash: paymentTxHash(json),
              block_no: json.block ?? null,
              posted_at: postedAt,
              mode,
              _key: `posting:${entry._key}`,
            })
          : null;
      if (posting) postings.push(posting);
      allowances.push({
        _key: entry._key,
        child_membership_id: childM,
        mode,
        period_from: json.period?.from || json.period_from,
        period_to: json.period?.to || json.period_to,
        rate_raw: rateForAllowance.toString(),
        posting_key: posting ? `posting:${entry._key}` : null,
        created_at: postedAt,
      });
      handled = true;
      continue;
    }

    if (type === 'payout') {
      try {
        assertKnownTransferEndpoints(json, childName);
      } catch (err) {
        return planFail(partial, err.message);
      }
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const parentM = LEDGER_FAMILY_SSOT.parent.membershipId;
      const amountRaw = humanAmountToRaw(json.amount);
      postings.push(
        postingRow({
          purpose: 'activity_payout',
          from_membership_id: parentM,
          to_membership_id: childM,
          amount_raw: amountRaw,
          tx_hash: json.txHash || null,
          posted_at: postedAt,
          mode,
          _key: entry._key,
        }),
      );
      handled = true;
      continue;
    }

    if (type === 'activity_validated') {
      const sys = lower(json.system);
      const actType = lower(json.activityType || json.activity_type);
      if (sys !== 'ru' && sys !== 'cidead') {
        return { ok: false, error: 'LPOST-02: unsupported assessment system', skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
      }
      if (actType !== 'control' && actType !== 'exam') {
        return { ok: false, error: 'LPOST-02: unsupported activity_type', skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
      }
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const parentM = LEDGER_FAMILY_SSOT.parent.membershipId;
      let postingKey = null;
      const submissionId = json.submission_id;
      const hasPayoutSibling = merged.some(
        (e) => lower(e.json.type) === 'payout' && e.json.submission_id === submissionId,
      );
      const payoutAmountOnAssessment = json.payout?.amount ?? json.amount;
      if (!hasPayoutSibling && payoutAmountOnAssessment != null && payoutAmountOnAssessment !== '') {
        const amountRaw = humanAmountToRaw(payoutAmountOnAssessment);
        postingKey = `posting:assess:${entry._key}`;
        postings.push(
          postingRow({
            purpose: 'activity_payout',
            from_membership_id: parentM,
            to_membership_id: childM,
            amount_raw: amountRaw,
            tx_hash: null,
            posted_at: postedAt,
            mode,
            _key: postingKey,
          }),
        );
      }
      assessments.push({
        _key: entry._key,
        child_membership_id: childM,
        system_code: sys,
        level: json.level,
        metric: json.metricDef?.id || json.metric,
        score: String(json.value ?? json.score ?? ''),
        subject: json.subject || null,
        activity_type: actType,
        subtype: json.subtype,
        mode,
        period_label: json.period || json.period_label || null,
        comment: json.comment || null,
        created_at: postedAt,
        posting_key: postingKey,
        advance_id: json.advance_id || null,
      });
      handled = true;
      continue;
    }

    if (json.event_id && json.debt_id != null) {
      if (json.scope?.pool && !resolvePoolParent(json.scope.pool)) {
        return { ok: false, error: 'LPOST-02: unknown scope.pool', skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
      }
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const kindMap = {
        create: 'create',
        'set-due': 'set_due',
        fine: 'fine',
        'cancel-fine': 'cancel_fine',
        forgive: 'forgive',
        'repay-intent': 'repay_intent',
        'repay-pending': 'repay_pending',
        'repay-failed': 'repay_failed',
        'repay-settled': 'repay',
        'sanction-add': 'sanction_add',
        'sanction-cancel': 'sanction_cancel',
        'closure-resolve': 'closure_resolve',
      };
      const kind = kindMap[type];
      if (!kind) {
        return { ok: false, error: `LPOST-02: unknown debt type ${type}`, skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
      }
      if (type === 'create') {
        const principal = parseTokenRawString(json.amounts?.amount ?? json.amount);
        debts.push({
          id: json.debt_id,
          child_membership_id: childM,
          mode,
          principal_raw: principal.toString(),
          comment: json.comment || null,
          status: 'open',
          opened_at: postedAt,
          due_on: null,
        });
      }
      if (type === 'set-due') {
        const dueOn =
          json.due === null || json.due === undefined || json.due === ''
            ? null
            : String(json.due);
        const debtRow = debts.find((d) => d.id === json.debt_id);
        if (debtRow) debtRow.due_on = dueOn;
      }
      if (type === 'sanction-add' && lower(json.sanction_type || '') === 'gadget') {
        const dates = Array.isArray(json.dates) ? json.dates : [];
        for (const rawDay of dates) {
          const day =
            typeof rawDay === 'string' ? rawDay : rawDay?.date || rawDay?.day || null;
          if (!day) continue;
          debtSanctionDays.push({
            debt_event_id: json.event_id,
            day,
          });
        }
      }
      let repayPostingKey = null;
      if (type === 'repay-settled') {
        const amountRaw = parseTokenRawString(json.amounts?.amount ?? json.amount);
        repayPostingKey = `posting:debt:${entry._key}`;
        postings.push(
          postingRow({
            purpose: 'debt_repay',
            from_membership_id: childM,
            to_membership_id: LEDGER_FAMILY_SSOT.parent.membershipId,
            amount_raw: amountRaw,
            tx_hash: json.tx_hash || json.txHash || null,
            posted_at: postedAt,
            mode,
            _key: repayPostingKey,
          }),
        );
      }
      const amountPart =
        json.amounts?.amount != null || json.amount != null
          ? parseTokenRawString(json.amounts?.amount ?? json.amount).toString()
          : null;
      debtEvents.push({
        _key: entry._key,
        debt_id: json.debt_id,
        kind,
        amount_raw: amountPart,
        posting_key: repayPostingKey,
        operation_id: json.operation_id || null,
        created_at: postedAt,
      });
      handled = true;
      continue;
    }

    if (type === 'issue' || type === 'settle' || type === 'forgive') {
      const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
      const parentM = LEDGER_FAMILY_SSOT.parent.membershipId;
      const advanceId = json.advance_id || json.id;
      if (type === 'issue') {
        const principal = parseTokenRawString(json.amounts?.amount ?? json.amount);
        const issueKey = `posting:adv-issue:${entry._key}`;
        postings.push(
          postingRow({
            purpose: 'advance_issue',
            from_membership_id: parentM,
            to_membership_id: childM,
            amount_raw: principal,
            tx_hash: json.txHash || json.tx_hash || null,
            posted_at: postedAt,
            mode,
            _key: issueKey,
          }),
        );
        advances.push({
          id: advanceId,
          child_membership_id: childM,
          mode,
          principal_raw: principal.toString(),
          status: 'open',
          issue_posting_key: issueKey,
          settle_posting_key: null,
          opened_at: postedAt,
        });
      } else if (type === 'settle') {
        const openAdv = advances.find((a) => a.id === advanceId);
        const principal = openAdv
          ? BigInt(openAdv.principal_raw)
          : parseTokenRawString(json.amounts?.amount ?? json.amount);
        const settleAmount = parseTokenRawString(json.amounts?.amount ?? json.amount);
        if (settleAmount !== principal) {
          return { ok: false, error: 'LPOST-02: partial advance settle not allowed', skipped, postings, allowances, allowanceLines, assessments, debts, debtEvents, debtSanctionDays, advances };
        }
        const settleKey = `posting:adv-settle:${entry._key}`;
        postings.push(
          postingRow({
            purpose: 'advance_settle',
            from_membership_id: childM,
            to_membership_id: parentM,
            amount_raw: settleAmount,
            tx_hash: json.txHash || json.tx_hash || null,
            posted_at: postedAt,
            mode,
            _key: settleKey,
          }),
        );
        if (openAdv) {
          openAdv.status = 'settled';
          openAdv.settle_posting_key = settleKey;
        } else {
          advances.push({
            id: advanceId,
            child_membership_id: childM,
            mode,
            principal_raw: principal.toString(),
            status: 'settled',
            issue_posting_key: `unknown-issue:${advanceId}`,
            settle_posting_key: settleKey,
            opened_at: postedAt,
          });
        }
      } else if (type === 'forgive') {
        const adv = advances.find((a) => a.id === advanceId);
        if (adv) adv.status = 'forgiven';
        else {
          advances.push({
            id: advanceId,
            child_membership_id: childM,
            mode,
            principal_raw: parseTokenRawString(json.amounts?.amount ?? json.amount).toString(),
            status: 'forgiven',
            issue_posting_key: `unknown-issue:${advanceId}`,
            settle_posting_key: null,
            opened_at: postedAt,
          });
        }
      }
      handled = true;
      continue;
    }

    if (type === 'day') {
      orphanDayEntries.push({ entry, childName, mode, postedAt });
      handled = true;
      continue;
    }

    if (!handled) {
      return planFail(partial, `LPOST-02: unknown event type ${type}`);
    }
  }

  const orphanByChild = new Map();
  for (const row of orphanDayEntries) {
    const { entry, childName, mode, postedAt } = row;
    const json = entry.json;
    if (!childName) {
      return planFail(partial, 'LPOST-02: unknown child for day event');
    }
    const day = json.date || json.day;
    if (!day) {
      return planFail(partial, 'LPOST-02: day event missing date');
    }
    const paySet = paymentDaysByChild.get(childName);
    if (paySet && paySet.has(day)) {
      continue;
    }
    const exp = parseTokenRawString(json.expected);
    const act = parseNonNegativeTokenRaw(json.actual);
    const owed = exp > act ? exp - act : 0n;
    if (owed > 0n) {
      return planFail(partial, 'LPOST-02: orphan day with positive debt');
    }
    if (!orphanByChild.has(childName)) orphanByChild.set(childName, []);
    orphanByChild.get(childName).push({ day, exp, act, mode, postedAt });
  }

  for (const [childName, rows] of orphanByChild) {
    rows.sort((a, b) => a.day.localeCompare(b.day));
    const childM = LEDGER_FAMILY_SSOT.children[childName].membershipId;
    let i = 0;
    while (i < rows.length) {
      let j = i;
      const rateRaw = rows[i].exp;
      while (
        j + 1 < rows.length &&
        nextCalendarDay(rows[j].day) === rows[j + 1].day &&
        rows[j + 1].exp === rateRaw
      ) {
        j += 1;
      }
      const slice = rows.slice(i, j + 1);
      const periodFrom = slice[0].day;
      const periodTo = slice[slice.length - 1].day;
      const allowanceKey = `orphan:${childName}:${periodFrom}:${periodTo}`;
      allowances.push({
        _key: allowanceKey,
        child_membership_id: childM,
        mode: slice[0].mode,
        period_from: periodFrom,
        period_to: periodTo,
        rate_raw: rateRaw.toString(),
        posting_key: null,
        created_at: `${periodTo}T00:00:00.000Z`,
      });
      for (const r of slice) {
        allowanceLines.push({
          allowance_key: allowanceKey,
          day: r.day,
          expected_raw: r.exp.toString(),
          actual_raw: r.act.toString(),
        });
      }
      i = j + 1;
    }
  }

  return {
    ok: true,
    skipped,
    postings,
    allowances,
    allowanceLines,
    assessments,
    debts,
    debtEvents,
    debtSanctionDays,
    advances,
  };
}

module.exports = {
  buildLedgerMigratePlan,
  mergeLedgerEventsByKey,
  resolveLedgerEventMode,
  humanAmountToRaw,
  isTrialLedgerAddress,
  LEDGER_FAMILY_SSOT,
  computeEventKey,
};