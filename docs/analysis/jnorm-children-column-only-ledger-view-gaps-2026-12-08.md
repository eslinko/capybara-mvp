# JNORM — children column-only ledger view · gap analysis

**UTC:** `2026-12-08T11:04:00Z`  
**Type:** analysis · Soft≠Live · rules: `@.cursor/rules/analysis.mdc`  
**builder_project:** `capybara`  
**Supabase project (ops Soft):** `bqtehieerguidfyydhxt`  
**Verdict:** полноценный children ledger view **без** `payload` сейчас **невозможен**. Ниже — blockers + целевой `CREATE VIEW` draft (column-only).  
**Honesty:** draft ≠ Live-applied · ≠ invent DROP `payload` · ≠ invent REQ-16 Done / Live Pass · residual → JNORM-05.

```mermaid
flowchart TD
  writers[writers_payload_shapes]
  remigrate[buildNormalizedColumns]
  cols[physical_columns]
  blob[payload_jsonb_NOT_NULL]
  viewGoal[children_column_only_view]
  dropGoal[DROP_payload]
  writers --> remigrate
  remigrate -->|partial_map| cols
  writers --> blob
  cols --> viewGoal
  blob -.->|still_required| dropGoal
  remigrate -.->|gaps_amounts_ts_attrs| viewGoal
```

---

## §0 Facts / sources

| Area | Path | Fact |
|------|------|------|
| Schema ALTER | [`../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql`](../../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql) | Normalized columns Present Soft; `payload jsonb` kept; migration does **not** DROP blob |
| Base DDL | [`../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`](../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql) | Journal tables: `id` + `mode` + `payload` **NOT NULL** |
| Remap | [`../../packages/core/src/journals/remigrateNormalizedRunner.js`](../../packages/core/src/journals/remigrateNormalizedRunner.js) | `buildNormalizedColumns` · `resolveRecordedAt` · `attrs: null` always |
| Debt writer | [`../../packages/core/src/debt/debtWriter.js`](../../packages/core/src/debt/debtWriter.js) | Money at `payload.amounts.amount`; time at `payload.timestamps.recorded_at`; tx at `payload.tx_hash` |
| Advance writer | [`../../packages/core/src/advance/advanceWriter.js`](../../packages/core/src/advance/advanceWriter.js) | Same nested amounts/timestamps shape |
| Activity writers | [`../../packages/core/src/daily-payments/activityJournal.js`](../../packages/core/src/daily-payments/activityJournal.js) · [`ndjsonLogWriter.js`](../../packages/core/src/daily-payments/ndjsonLogWriter.js) | `payout`/`payment`/`day`/`activity_validated` keys; many type-specific fields |
| Store | [`../../packages/core/src/journals/PostgresJournalStore.js`](../../packages/core/src/journals/PostgresJournalStore.js) | `_append` / `upsertNormalized` **require** `payload` object; always persist blob |
| Dual-read | [`../../packages/core/src/journals/dualReadPreferColumns.js`](../../packages/core/src/journals/dualReadPreferColumns.js) | Starts from `payloadFromRow`; columns overlay only |
| Arch contract | [`../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) | Activity type-specific tail → `attrs` jsonb (not implemented in remigrate) |
| Dual-read retire | [`../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md) | DROP timing **Unknown** until OP |
| Remigrate apply Soft | [`../tasks/run-reports/run-summary-20261208-remigrate-journals-normalized-soft.md`](../tasks/run-reports/run-summary-20261208-remigrate-journals-normalized-soft.md) | Applied 1109; activity gfl residual `user_id` null **743** |
| Prior SQL pack | [`sql-tristan-ledger-queries-2026-12-04.md`](./sql-tristan-ledger-queries-2026-12-04.md) | Operator queries still payload-JSON-path based |

### Physical columns (after REQ-16 ALTER)

**Common (all three journals):** `id`, `mode`, `payload`, `family_id`, `user_id`, `entry_type`, `recorded_at`

**Activity:** `amount_raw`, `amount_human`, `from_addr`, `to_addr`, `tx_hash`, `block`, `submission_id`, `attrs`

**Debt / advance:** `debt_id` \| `advance_id`, `amount_raw`, `remainder_before`, `remainder_after`, `tx_hash`, `comment`, `operation_id`, `scope_chain_id`, `scope_token`, `scope_pool`, `attrs`

### Remap what `buildNormalizedColumns` actually copies

| Column | Source in remigrate |
|--------|---------------------|
| `entry_type` | `payload.type` |
| `recorded_at` | `payload.timestamp` \| `ts` \| `date` \| `recorded_at` — **not** `timestamps.recorded_at` |
| activity `amount_raw` | `payload.amount` else `payload.paid_total` |
| activity addrs / `tx_hash` | `from` / `to` / `txHash` |
| debt/advance `amount_raw` | `payload.amount` else `payload.amount_raw` — **not** `amounts.amount` |
| debt/advance `tx_hash` | `payload.txHash` only — **not** `tx_hash` |
| `attrs` | **always `null`** |

### Live Soft counts — children · `mode = gfl_reality` · `2026-12-08`

Filter: `memberships.role = 'child'` ∧ `journals.user_id = memberships.user_id`.

**Activity**

| entry_type | n | amount_raw null | recorded_at null | attrs null |
|------------|---|-----------------|------------------|------------|
| sweep | 1007 | 0 | 0 | 1007 |
| payment | 24 | 0 | 0 | 24 |
| charge | 23 | 0 | 0 | 23 |
| activity_validated | 15 | 15 | 0 | 15 |
| payout | 15 | 0 | 0 | 15 |

**Debt**

| entry_type | n | amount_raw null | recorded_at null | tx_hash null while payload has tx |
|------------|---|-----------------|------------------|-----------------------------------|
| create | 6 | 6 | 6 | 0 |
| repay-intent | 6 | 6 | 6 | 0 |
| repay-pending | 6 | 6 | 6 | 6 |
| repay-settled | 6 | 6 | 6 | 6 |

**Advance**

| entry_type | n | amount_raw null | recorded_at null | tx_hash null while payload has tx |
|------------|---|-----------------|------------------|-----------------------------------|
| issue | 1 | 1 | 1 | 1 |

**Residual (not children-joinable):** activity `gfl_reality` with `user_id IS NULL` = **743** (run-summary 20261208). Those rows cannot appear in a membership-joined children view until bound.

---

## §1 Gap table (blockers to payload-free view)

| ID | Gap | Evidence | Blocks |
|----|-----|----------|--------|
| G-MAP-01 | debt/advance `amount_raw`: mapper reads `payload.amount` / `amount_raw`; writers write `payload.amounts.amount` | `remigrateNormalizedRunner.js` · `debtWriter.js` · Live debt/advance `amount_null = n` | money in column-only view |
| G-MAP-02 | `recorded_at`: `resolveRecordedAt` does not read `payload.timestamps.recorded_at` | remigrate L310–328 · Live debt/advance `recorded_null = n` | time order in view |
| G-MAP-03 | debt/advance `tx_hash`: mapper reads `txHash`; writers write `tx_hash` | remigrate L388 · writers · Live repay-pending/settled + advance issue | tx evidence in view |
| G-ATTR-01 | `attrs` always `null` in remigrate; type-specific tails only in payload | remigrate `attrs: null` · Live `attrs_null = n` for all child activity types | «все» transactional поля |
| G-COL-01 | No dedicated columns for full `activity_validated` / `day` / payment `period`/`days` / debt sanctions-override (arch says residual → `attrs`, not filled) | arch-02 · writers | DROP payload without loss |
| G-DDL-01 | `payload jsonb NOT NULL` + store hard-requires blob on append/upsert | base migration · `PostgresJournalStore` | DROP payload |
| G-READ-01 | dual-read/list + projections still blob-shaped (`amounts.amount` on event objects) | `dualReadPreferColumns.js` · debt/advance projections | app path without payload |
| G-RES-01 | 743 activity gfl rows with `user_id` null (outside NDJSON remigrate corpus) | run-summary 20261208 | children completeness via `user_id` join |
| G-PROC-01 | DROP / dual-read retire Live timing Unknown | arch-05 · JNORM-05 residual | invent DROP / REQ-16 Done |

**Confirmed claim:** a column-only children view deployed **today** would show **NULL money/time** for all child debt/advance rows and would omit type-specific fields still only in `payload` (`attrs` empty). That is not a full transactional ledger.

### Gap → Story map Soft≠Live Soft (`2026-12-08T11:14:34Z`)

Package: [`../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/) · **name≠create** Nested T · ≠ invent Live Pass / REQ-16 Done

| Gap(s) | Story | Path |
|--------|-------|------|
| G-MAP-01 · G-MAP-02 · G-MAP-03 | **JNORM-08** Remigrate mapper amounts / timestamps / tx | [`STORY-SCR-CAPY-JNORM-08-remigrate-mapper-amounts-timestamps-tx.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-08-remigrate-mapper-amounts-timestamps-tx.md) |
| G-ATTR-01 · G-COL-01 | **JNORM-09** Attrs residual population | [`STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md) |
| G-DDL-01 | **JNORM-10** Payload nullable + columns-primary write | [`STORY-SCR-CAPY-JNORM-10-payload-nullable-columns-primary-write.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-10-payload-nullable-columns-primary-write.md) |
| G-READ-01 | **JNORM-11** List / projections columns-primary | [`STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary.md) |
| G-RES-01 | **JNORM-12** Residual unbound activity bind | [`STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md) |
| G-PROC-01 | **JNORM-13** Child ledger view + payload DROP gate | [`STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate.md) |

**Order Soft:** `08 → 09 → (10 ∥ 12) → 11 → 13` Soft≠Live Soft · soft JNORM-05 honesty residual Soft≠Live Soft

### Downstream consumers (code-fact Soft≠Live)

MCP and Actions do **not** SELECT journal columns directly. Read path:

`host/mcp` → Actions → `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` → [`payloadPreferNormalizedColumns`](../../packages/core/src/journals/dualReadPreferColumns.js) (blob clone + narrow overlay) → projections / summaries.

| Consumer | Code path | Depends on blob shape today | Soft story link |
|----------|-----------|-----------------------------|-----------------|
| Dual-read money overlay | overlay `amount`/`currency` — **Absent in DDL**; `amount_raw` **not** overlaid | yes (blob `amounts.amount`) | soft **JNORM-11** · JNORM-04 Done ≠ columns-primary money |
| Debt/advance projections | [`debtProjection.js`](../../packages/core/src/debt/debtProjection.js) · [`DebtLedgerAction.js`](../../packages/core/src/actions/DebtLedgerAction.js) · [`AdvanceLedgerAction.js`](../../packages/core/src/actions/AdvanceLedgerAction.js) | `event.amounts.amount` | soft **JNORM-08** (fill `amount_raw`) + **JNORM-11** |
| MCP-10 compose | `debt.summary` + `advance.summary` via Actions | same blob money path | soft JNORM-08 · soft JNORM-11 · [`STORY-SCR-CAPY-MCP-10-…`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose.md) |
| MCP-11 payout preview period | [`ndjsonLogReader.js`](../../packages/core/src/daily-payments/ndjsonLogReader.js) `readLastLogDate` → `listActivityPayloads` | blob `type===day'`; completeness soft **JCUT-06** | [`STORY-SCR-CAPY-MCP-11-…`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence.md) |
| MHARD-05 Live figures | inherits MCP-10 / journal list Soft≠Live | blob until JNORM-11 | soft MCP-10 · soft JNORM-11 |

**Honesty:** soft remigrate / Soft units ≠ invent Live Pass / REQ-16 Done · JCUT-06 pagination Completeness ≠ G-READ columns-primary Soft≠Live.

---

## §2 Target view contract — draft SQL (not deploy-ready)

**Name (draft):** `public.v_child_ledger_columns`  
**Rules:**

- `JOIN memberships m ON m.user_id = j.user_id AND m.role = 'child'`
- Default filter `j.mode = 'gfl_reality'`
- **SELECT only physical columns** (+ `m.address`, `m.role`) — **no** `payload`
- `UNION ALL` activity / debt / advance into one shape

**Honesty:** draft ≠ Live-applied. After G-MAP-* / G-ATTR-01 close + re-apply remigrate Soft, re-verify counts Soft≠Live before any OP go to `CREATE VIEW` on Live.

```sql
-- DRAFT ONLY Soft≠Live — do not treat as Live Pass / DROP-ready
-- public.v_child_ledger_columns
-- Requires: memberships.user_id Present Soft · journal columnar bind Present Soft
-- Known nulls until G-MAP-01..03 / G-ATTR-01 closed: debt/advance amount_raw, recorded_at, often tx_hash; attrs

create or replace view public.v_child_ledger_columns as
select
  'activity'::text as journal,
  a.id,
  a.mode,
  lower(m.address) as address,
  m.role,
  a.family_id,
  a.user_id,
  a.entry_type,
  a.recorded_at,
  a.amount_raw,
  a.amount_human,
  a.from_addr,
  a.to_addr,
  a.tx_hash,
  a.block,
  a.submission_id as subject_id,
  null::text as remainder_before,
  null::text as remainder_after,
  null::text as comment,
  null::text as operation_id,
  null::text as scope_chain_id,
  null::text as scope_token,
  null::text as scope_pool,
  a.attrs
from public.activity_journal_entries a
inner join public.memberships m
  on m.user_id = a.user_id
 and m.role = 'child'
where a.mode = 'gfl_reality'

union all

select
  'debt'::text,
  d.id,
  d.mode,
  lower(m.address),
  m.role,
  d.family_id,
  d.user_id,
  d.entry_type,
  d.recorded_at,
  d.amount_raw,
  null::text,
  null::text,
  null::text,
  d.tx_hash,
  null::text,
  d.debt_id,
  d.remainder_before,
  d.remainder_after,
  d.comment,
  d.operation_id,
  d.scope_chain_id,
  d.scope_token,
  d.scope_pool,
  d.attrs
from public.debt_journal_entries d
inner join public.memberships m
  on m.user_id = d.user_id
 and m.role = 'child'
where d.mode = 'gfl_reality'

union all

select
  'advance'::text,
  v.id,
  v.mode,
  lower(m.address),
  m.role,
  v.family_id,
  v.user_id,
  v.entry_type,
  v.recorded_at,
  v.amount_raw,
  null::text,
  null::text,
  null::text,
  v.tx_hash,
  null::text,
  v.advance_id,
  v.remainder_before,
  v.remainder_after,
  v.comment,
  v.operation_id,
  v.scope_chain_id,
  v.scope_token,
  v.scope_pool,
  v.attrs
from public.advance_journal_entries v
inner join public.memberships m
  on m.user_id = v.user_id
 and m.role = 'child'
where v.mode = 'gfl_reality';
```

**Example filter (after deploy):**

```sql
select *
from public.v_child_ledger_columns
where address = lower('0x9dd219af48085f2455e1403efa91755798df34e3')
order by journal, recorded_at nulls last, id;
```

**Sanity checks before calling the view “full” (must be Soft-verified after mapper fix):**

```sql
-- Expect 0 after G-MAP-01/02 closed for children gfl debt/advance
select journal, entry_type,
       count(*) filter (where amount_raw is null) as amount_null,
       count(*) filter (where recorded_at is null) as recorded_null
from public.v_child_ledger_columns
where journal in ('debt', 'advance')
group by 1, 2;
```

---

## §3 Suggested close order (name ≠ create stories)

1. **G-MAP-01…03** — fix `buildNormalizedColumns` / `resolveRecordedAt` (read `amounts.amount`, `timestamps.recorded_at`, `tx_hash` \| `txHash`); remigrate `--apply` Soft again; Soft-verify Live debt/advance column null counts → 0 for mapped corpus.
2. **G-ATTR-01 / G-COL-01** — populate `attrs` (or add columns) for `day` / `payment` period·days / `activity_validated` / debt sanctions·override tails so column-only view does not lose type-specific facts.
3. **G-RES-01** — decide bind strategy for residual 743 activity gfl null `user_id` (out of NDJSON remigrate corpus); children view cannot invent them via join.
4. **G-DDL-01 / G-READ-01** — store/list contract columns-primary; projections stop requiring blob shape Soft≠Live.
5. **G-PROC-01** — only then OP go: migration `CREATE VIEW` on Live + optional DROP `payload` / dual-read retire gate. Soft remigrate / Soft units ≠ invent Live Pass / REQ-16 Done.

---

## Acceptance (this analysis wave)

- [x] Gap file Present Soft with verified blockers + Live Soft counts Soft≠Live  
- [x] Draft `CREATE VIEW` column-only SQL Present Soft in this file  
- [x] Explicit: view not Live-applied · ≠ invent DROP payload / REQ-16 Done  
- [x] No runtime code · no tip invent in this wave  

## Out of scope (this wave)

- Runtime remigrate/store fixes (listed as gaps only)  
- `CREATE VIEW` / DROP on Live Supabase  
- invent JNORM-05 Done / Live Pass  
