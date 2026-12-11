'use strict';

/**
 * LPOST-03 — apply §4 plan rows (idempotent migrate keys).
 * Soft≠Live · inserts only §4 tables · no DROP legacy.
 */

const MIGRATE_BATCH_PREFIX = 'lpost-migrate:';

function migrateBatchId(key) {
  if (!key) return null;
  return `${MIGRATE_BATCH_PREFIX}${key}`;
}

/**
 * In-memory store for Soft unit tests and recount/idempotency.
 */
class MemoryLedgerMigrateStore {
  constructor() {
    this.postings = [];
    this.allowances = [];
    this.allowanceLines = [];
    this.assessments = [];
    this.debts = [];
    this.debtEvents = [];
    this.debtSanctionDays = [];
    this.advances = [];
    this._postingByBatch = new Map();
    this._allowanceByKey = new Map();
    this._debtEventUuidBySourceEventId = new Map();
  }

  async findPostingIdByMigrateKey(key) {
    return this._postingByBatch.get(migrateBatchId(key)) || null;
  }

  async insertPosting(row) {
    if (row._key) {
      const existing = await this.findPostingIdByMigrateKey(row._key);
      if (existing) return { id: existing, inserted: false };
    }
    const id = `post-${this.postings.length + 1}`;
    const batch_id = migrateBatchId(row._key);
    const record = {
      id,
      purpose: row.purpose,
      from_membership_id: row.from_membership_id,
      to_membership_id: row.to_membership_id,
      amount_raw: row.amount_raw,
      amount_human: row.amount_human,
      tx_hash: row.tx_hash,
      block_no: row.block_no,
      status: row.status,
      posted_at: row.posted_at,
      mode: row.mode,
      comment: row.comment,
      batch_id,
    };
    this.postings.push(record);
    if (batch_id) this._postingByBatch.set(batch_id, id);
    return { id, inserted: true };
  }

  async findAllowanceIdByKey(key) {
    return this._allowanceByKey.get(key) || null;
  }

  async insertAllowance(row) {
    if (row._key) {
      const existing = await this.findAllowanceIdByKey(row._key);
      if (existing) return { id: existing, inserted: false };
    }
    const id = `allow-${this.allowances.length + 1}`;
    this.allowances.push({ id, ...row });
    if (row._key) this._allowanceByKey.set(row._key, id);
    return { id, inserted: true };
  }

  async insertAllowanceLine(row) {
    const dup = this.allowanceLines.some(
      (l) => l.allowance_id === row.allowance_id && l.day === row.day,
    );
    if (dup) return { inserted: false };
    this.allowanceLines.push(row);
    return { inserted: true };
  }

  async findAssessmentByKey(key) {
    return (
      this.assessments.find((a) => a._migrate_key === key)?.id || null
    );
  }

  async insertAssessment(row) {
    if (row._key) {
      const existing = await this.findAssessmentByKey(row._key);
      if (existing) return { id: existing, inserted: false };
    }
    const id = `assess-${this.assessments.length + 1}`;
    this.assessments.push({ id, ...row, _migrate_key: row._key });
    return { id, inserted: true };
  }

  async findDebtById(id) {
    return this.debts.find((d) => d.id === id) || null;
  }

  async insertDebt(row) {
    const existing = await this.findDebtById(row.id);
    if (existing) return { id: row.id, inserted: false };
    this.debts.push(row);
    return { id: row.id, inserted: true };
  }

  async updateDebtDueOn(debtId, dueOn) {
    const row = await this.findDebtById(debtId);
    if (row) {
      row.due_on = dueOn;
      return { updated: true };
    }
    return { updated: false };
  }

  async findDebtEventByMigrateKey(key) {
    return (
      this.debtEvents.find((e) => e._migrate_key === key)?.id || null
    );
  }

  async insertDebtEvent(row) {
    if (row._key) {
      const existing = await this.findDebtEventByMigrateKey(row._key);
      if (existing) return { id: existing, inserted: false, sourceEventId: row._source_event_id };
    }
    const id = `de-${this.debtEvents.length + 1}`;
    const record = { id, ...row, _migrate_key: row._key };
    this.debtEvents.push(record);
    if (row._source_event_id) {
      this._debtEventUuidBySourceEventId.set(row._source_event_id, id);
    }
    return { id, inserted: true, sourceEventId: row._source_event_id };
  }

  async insertDebtSanctionDay(row) {
    const dup = this.debtSanctionDays.some(
      (d) => d.debt_event_id === row.debt_event_id && d.day === row.day,
    );
    if (dup) return { inserted: false };
    this.debtSanctionDays.push(row);
    return { inserted: true };
  }

  async findAdvanceById(id) {
    return this.advances.find((a) => a.id === id) || null;
  }

  async insertAdvance(row) {
    const existing = await this.findAdvanceById(row.id);
    if (existing) return { id: row.id, inserted: false };
    this.advances.push(row);
    return { id: row.id, inserted: true };
  }

  async updateAdvance(id, patch) {
    const row = await this.findAdvanceById(id);
    if (!row) return { updated: false };
    Object.assign(row, patch);
    return { updated: true };
  }

  debtEventUuidForSourceEventId(sourceEventId) {
    return this._debtEventUuidBySourceEventId.get(sourceEventId) || null;
  }
}

/**
 * @param {object} plan — buildLedgerMigratePlan ok result
 * @param {MemoryLedgerMigrateStore|object} store
 */
async function applyLedgerMigratePlan(plan, store) {
  const postingIdByKey = new Map();
  let postingsInserted = 0;
  for (const p of plan.postings) {
    const { id, inserted } = await store.insertPosting(p);
    if (p._key) postingIdByKey.set(p._key, id);
    if (inserted) postingsInserted += 1;
  }

  const allowanceIdByKey = new Map();
  for (const a of plan.allowances) {
    const posting_id = a.posting_key ? postingIdByKey.get(a.posting_key) : null;
    const { id } = await store.insertAllowance({
      _key: a._key,
      child_membership_id: a.child_membership_id,
      mode: a.mode,
      period_from: a.period_from,
      period_to: a.period_to,
      rate_raw: a.rate_raw,
      comment: a.comment || null,
      created_at: a.created_at,
      posting_id,
    });
    if (a._key) {
      allowanceIdByKey.set(a._key, id);
      allowanceIdByKey.set(`pay:${a._key}`, id);
    }
  }

  for (const line of plan.allowanceLines) {
    const allowance_id = allowanceIdByKey.get(line.allowance_key);
    if (!allowance_id) continue;
    await store.insertAllowanceLine({
      allowance_id,
      day: line.day,
      expected_raw: line.expected_raw,
      actual_raw: line.actual_raw,
    });
  }

  for (const row of plan.assessments) {
    const posting_id = row.posting_key ? postingIdByKey.get(row.posting_key) : null;
    await store.insertAssessment({
      _key: row._key,
      child_membership_id: row.child_membership_id,
      system_code: row.system_code,
      level: row.level,
      metric: row.metric,
      score: row.score,
      subject: row.subject,
      activity_type: row.activity_type,
      subtype: row.subtype,
      mode: row.mode,
      period_label: row.period_label,
      comment: row.comment,
      created_at: row.created_at,
      posting_id,
      advance_id: row.advance_id,
    });
  }

  for (const d of plan.debts) {
    await store.insertDebt(d);
  }

  for (const ev of plan.debtEvents) {
    const posting_id = ev.posting_key ? postingIdByKey.get(ev.posting_key) : null;
    const sourceEventId = ev._key?.startsWith('evt:') ? ev._key.slice(4) : null;
    const payload = {
      _key: ev._key,
      debt_id: ev.debt_id,
      kind: ev.kind,
      amount_raw: ev.amount_raw,
      posting_id,
      operation_id: ev.operation_id || (ev._key ? `lpost:${ev._key}` : null),
      sanction_id: ev.sanction_id || null,
      sanction_type: ev.sanction_type || null,
      gadget_minutes: ev.gadget_minutes || null,
      decision: ev.decision || null,
      comment: ev.comment || null,
      created_at: ev.created_at,
      _source_event_id: sourceEventId,
    };
    await store.insertDebtEvent(payload);
  }

  for (const day of plan.debtSanctionDays || []) {
    const uuid = store.debtEventUuidForSourceEventId(day.debt_event_id);
    if (!uuid) continue;
    await store.insertDebtSanctionDay({ debt_event_id: uuid, day: day.day });
  }

  for (const adv of plan.advances) {
    const issue_posting_id = adv.issue_posting_key
      ? postingIdByKey.get(adv.issue_posting_key)
      : null;
    const settle_posting_id = adv.settle_posting_key
      ? postingIdByKey.get(adv.settle_posting_key)
      : null;
    const found = await store.findAdvanceById(adv.id);
    if (!found) {
      if (!issue_posting_id && adv.status !== 'forgiven') {
        throw new Error(`LPOST-03: advance ${adv.id} missing issue posting`);
      }
      await store.insertAdvance({
        id: adv.id,
        child_membership_id: adv.child_membership_id,
        mode: adv.mode,
        principal_raw: adv.principal_raw,
        comment: adv.comment || null,
        status: adv.status,
        issue_posting_id,
        settle_posting_id,
        opened_at: adv.opened_at,
      });
    } else {
      await store.updateAdvance(adv.id, {
        status: adv.status,
        settle_posting_id: settle_posting_id || found.settle_posting_id,
      });
    }
  }

  return {
    postingsInserted,
    postingCount: plan.postings.length,
    allowances: plan.allowances.length,
    assessments: plan.assessments.length,
    debts: plan.debts.length,
    advances: plan.advances.length,
  };
}

/**
 * @param {import('./ledgerJsonMigratePlan').buildLedgerMigratePlan extends Function ? ReturnType<...> : never} plan
 */
function countPostingSourceEvents(plan) {
  const keys = new Set();
  for (const p of plan.postings) {
    if (p._key) keys.add(p._key);
  }
  return keys.size || plan.postings.length;
}

const { isTrialLedgerAddress } = require('./ledgerJsonMigratePlan');

function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

function entryTouchesTrial(json) {
  return (
    isTrialLedgerAddress(json.from) ||
    isTrialLedgerAddress(json.to) ||
    isTrialLedgerAddress(json.wallet)
  );
}

/**
 * REQ §7 / AC-LPOST-03b — merged JSON events that produce a posting (not trial/skip types).
 * @param {Array<{ json: object }>} merged
 */
function countMergedEventsWithPosting(merged) {
  const SKIP_TYPES = new Set(['token_minted', 'token_deployed', 'day']);
  let count = 0;
  for (const entry of merged) {
    const json = entry.json;
    const type = lower(json.type);
    if (SKIP_TYPES.has(type)) continue;
    if (entryTouchesTrial(json)) continue;

    if (type === 'sweep' || type === 'charge' || type === 'payout') {
      count += 1;
      continue;
    }
    if (type === 'payment') {
      const s = String(json.paid_total ?? '').trim();
      if (/^-?\d+$/.test(s) && BigInt(s) > 0n) count += 1;
      continue;
    }
    if (type === 'activity_validated') {
      const submissionId = json.submission_id;
      const hasPayoutSibling = merged.some(
        (e) => lower(e.json.type) === 'payout' && e.json.submission_id === submissionId,
      );
      const payoutAmount = json.payout?.amount ?? json.amount;
      if (hasPayoutSibling || (payoutAmount != null && payoutAmount !== '')) count += 1;
      continue;
    }
    if (type === 'repay-settled' || type === 'issue' || type === 'settle') {
      count += 1;
    }
  }
  return count;
}

/**
 * Postgres apply seam (read payloads from legacy tables elsewhere; write §4 only).
 * @param {import('@supabase/supabase-js').SupabaseClient} client
 */
function createSupabaseLedgerMigrateStore(client) {
  const eventIdMap = new Map();

  return {
    async findPostingIdByMigrateKey(key) {
      const { data, error } = await client
        .from('posting')
        .select('id')
        .eq('batch_id', migrateBatchId(key))
        .maybeSingle();
      if (error) throw new Error(`LPOST-03: posting lookup: ${error.message}`);
      return data?.id || null;
    },

    async insertPosting(row) {
      if (row._key) {
        const existing = await this.findPostingIdByMigrateKey(row._key);
        if (existing) return { id: existing, inserted: false };
      }
      const record = {
        purpose: row.purpose,
        from_membership_id: row.from_membership_id,
        to_membership_id: row.to_membership_id,
        amount_raw: row.amount_raw,
        amount_human: row.amount_human,
        tx_hash: row.tx_hash,
        block_no: row.block_no,
        status: row.status,
        posted_at: row.posted_at,
        mode: row.mode,
        comment: row.comment,
        batch_id: migrateBatchId(row._key),
      };
      const { data, error } = await client.from('posting').insert(record).select('id').single();
      if (error) throw new Error(`LPOST-03: posting insert: ${error.message}`);
      return { id: data.id, inserted: true };
    },

    async findAllowanceIdByKey(key) {
      const { data, error } = await client
        .from('allowance')
        .select('id')
        .eq('comment', `lpost-key:${key}`)
        .maybeSingle();
      if (error) throw new Error(`LPOST-03: allowance lookup: ${error.message}`);
      return data?.id || null;
    },

    async insertAllowance(row) {
      if (row._key) {
        const existing = await this.findAllowanceIdByKey(row._key);
        if (existing) return { id: existing, inserted: false };
      }
      const record = {
        child_membership_id: row.child_membership_id,
        mode: row.mode,
        period_from: row.period_from,
        period_to: row.period_to,
        rate_raw: row.rate_raw,
        comment: row._key ? `lpost-key:${row._key}` : row.comment,
        created_at: row.created_at,
        posting_id: row.posting_id,
      };
      const { data, error } = await client.from('allowance').insert(record).select('id').single();
      if (error) throw new Error(`LPOST-03: allowance insert: ${error.message}`);
      return { id: data.id, inserted: true };
    },

    async insertAllowanceLine(row) {
      const { error } = await client.from('allowance_line').upsert(row, {
        onConflict: 'allowance_id,day',
        ignoreDuplicates: true,
      });
      if (error) throw new Error(`LPOST-03: allowance_line insert: ${error.message}`);
      return { inserted: true };
    },

    async findAssessmentByKey(key) {
      const { data, error } = await client
        .from('assessment')
        .select('id')
        .eq('comment', `lpost-key:${key}`)
        .maybeSingle();
      if (error) throw new Error(`LPOST-03: assessment lookup: ${error.message}`);
      return data?.id || null;
    },

    async insertAssessment(row) {
      if (row._key) {
        const existing = await this.findAssessmentByKey(row._key);
        if (existing) return { id: existing, inserted: false };
      }
      const record = {
        child_membership_id: row.child_membership_id,
        system_code: row.system_code,
        level: row.level,
        metric: row.metric,
        score: row.score,
        subject: row.subject,
        activity_type: row.activity_type,
        subtype: row.subtype,
        mode: row.mode,
        period_label: row.period_label,
        comment: row._key ? `lpost-key:${row._key}` : row.comment,
        created_at: row.created_at,
        posting_id: row.posting_id,
        advance_id: row.advance_id,
      };
      const { data, error } = await client.from('assessment').insert(record).select('id').single();
      if (error) throw new Error(`LPOST-03: assessment insert: ${error.message}`);
      return { id: data.id, inserted: true };
    },

    async findDebtById(id) {
      const { data, error } = await client.from('debt').select('id').eq('id', id).maybeSingle();
      if (error) throw new Error(`LPOST-03: debt lookup: ${error.message}`);
      return data || null;
    },

    async insertDebt(row) {
      const existing = await this.findDebtById(row.id);
      if (existing) return { id: row.id, inserted: false };
      const { error } = await client.from('debt').insert(row);
      if (error) throw new Error(`LPOST-03: debt insert: ${error.message}`);
      return { id: row.id, inserted: true };
    },

    async updateDebtDueOn(debtId, dueOn) {
      const { error } = await client.from('debt').update({ due_on: dueOn }).eq('id', debtId);
      if (error) throw new Error(`LPOST-04: debt due_on update: ${error.message}`);
      return { updated: true };
    },

    async findDebtEventByMigrateKey(key) {
      const { data, error } = await client
        .from('debt_event')
        .select('id')
        .eq('operation_id', `lpost:${key}`)
        .maybeSingle();
      if (error) throw new Error(`LPOST-03: debt_event lookup: ${error.message}`);
      return data?.id || null;
    },

    async insertDebtEvent(row) {
      if (row._key) {
        const existing = await this.findDebtEventByMigrateKey(row._key);
        if (existing) {
          if (row._source_event_id) eventIdMap.set(row._source_event_id, existing);
          return { id: existing, inserted: false };
        }
      }
      const record = {
        debt_id: row.debt_id,
        kind: row.kind,
        amount_raw: row.amount_raw,
        posting_id: row.posting_id,
        operation_id: row.operation_id,
        sanction_id: row.sanction_id,
        sanction_type: row.sanction_type,
        gadget_minutes: row.gadget_minutes,
        decision: row.decision,
        comment: row.comment,
        created_at: row.created_at,
      };
      const { data, error } = await client.from('debt_event').insert(record).select('id').single();
      if (error) throw new Error(`LPOST-03: debt_event insert: ${error.message}`);
      if (row._source_event_id) eventIdMap.set(row._source_event_id, data.id);
      return { id: data.id, inserted: true };
    },

    async insertDebtSanctionDay(row) {
      const { error } = await client.from('debt_sanction_day').upsert(row, {
        onConflict: 'debt_event_id,day',
        ignoreDuplicates: true,
      });
      if (error) throw new Error(`LPOST-03: debt_sanction_day insert: ${error.message}`);
      return { inserted: true };
    },

    async findAdvanceById(id) {
      const { data, error } = await client.from('advance').select('*').eq('id', id).maybeSingle();
      if (error) throw new Error(`LPOST-03: advance lookup: ${error.message}`);
      return data || null;
    },

    async insertAdvance(row) {
      const existing = await this.findAdvanceById(row.id);
      if (existing) return { id: row.id, inserted: false };
      const { error } = await client.from('advance').insert(row);
      if (error) throw new Error(`LPOST-03: advance insert: ${error.message}`);
      return { id: row.id, inserted: true };
    },

    async updateAdvance(id, patch) {
      const { error } = await client.from('advance').update(patch).eq('id', id);
      if (error) throw new Error(`LPOST-03: advance update: ${error.message}`);
      return { updated: true };
    },

    debtEventUuidForSourceEventId(sourceEventId) {
      return eventIdMap.get(sourceEventId) || null;
    },
  };
}

module.exports = {
  MIGRATE_BATCH_PREFIX,
  migrateBatchId,
  MemoryLedgerMigrateStore,
  createSupabaseLedgerMigrateStore,
  applyLedgerMigratePlan,
  countPostingSourceEvents,
  countMergedEventsWithPosting,
};