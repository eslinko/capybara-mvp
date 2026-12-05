# 16 — Journal normalized columns + user_id bind + remigration

Дата: `2026-12-04T14:42:59Z`  
Источник: Operator analysis Soft `2026-12-04` (blob journals vs SQL reports / NDJSON statement) · parent cutover [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) · durability [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · as-is DDL [`../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`](../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql)  
Status: **Draft Soft Soft≠Live Soft** Soft — Soft Soft migration Soft SQL Soft Soft `20261204154057_req16_journal_normalized_columns.sql` Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft tooling Soft Soft / Soft Soft writer Soft column-bind Soft Soft **Absent Soft** Soft Soft (JNORM-02 Soft / Soft JNORM-03 Soft) Soft Soft · Soft Soft architecture Soft package Soft Soft **Present Soft** Soft Soft · Soft Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft  
Profile: `capybara` · focus `capybara/`  
Related: parent durability [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · cutover [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) · domain [`01-child-debt-accounting.md`](01-child-debt-accounting.md) · [`02-activity-payout-advance.md`](02-activity-payout-advance.md) · membership [`05-family-membership-parent-adds-child.md`](05-family-membership-parent-adds-child.md) · Auth user bind [`09-live-supabase-auth-port.md`](09-live-supabase-auth-port.md) · MCP consume later [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) · [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · Soft SQL pack [`../analysis/sql-tristan-ledger-queries-2026-12-04.md`](../analysis/sql-tristan-ledger-queries-2026-12-04.md) · Soft NDJSON statement [`../analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md`](../analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md) · identity DDL [`../../supabase/migrations/20261127175330_pgdur01_identity_tables.sql`](../../supabase/migrations/20261127175330_pgdur01_identity_tables.sql) · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 3 · arch [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) · interview [`../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md)  
Architecture: [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) (system 00–04) · interview [`../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md) — target tech arch Present Soft Soft≠Live Soft Soft · Soft Soft migration Soft SQL Soft Soft `20261204154057_req16_journal_normalized_columns.sql` Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft script Soft Soft **Absent Soft** Soft Soft (JNORM-02 Soft) Soft Soft · Soft Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft

Пометка: follow-on к REQ-12/14. Blob `id + mode + payload jsonb` был адекватен cutover lift-and-shift; **не** адекватен SQL-отчётам и привязке к семье. Soft≠Live: materialize REQ ≠ invent schema Pass / remigration Done / Phase 3 Done.

---

## 0. Verified as-is (`2026-12-04`)

| Seam | Fact |
|------|------|
| `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` | **Present** — columns only `id text PK`, `mode` (`mock`\|`gfl_reality`), `payload jsonb` ([PGDUR-01 journals migration](../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql)) |
| Indexes on journals | **Only** `mode` — no index on `type` / child / wallet / date / `user_id` |
| Runtime store | [`PostgresJournalStore`](../../packages/core/src/journals/PostgresJournalStore.js) inserts `{ id, mode, payload }`; list = `select('*')` + **in-process** filter on `payload.child ?? payload.wallet` ([`journalListFilter.js`](../../packages/core/src/journals/journalListFilter.js)) |
| Identity tables | **Present** normalized — `families`, `memberships` (`family_id`, `role`, `address`, `user_id`), `invites`, `verified_address_proofs` |
| Family / users Live Soft evidence | Soft Tristan membership example (sql-pack): `family_id=fam-4f20746e4f2cb41c`, `user_id=cf55d781-8637-40b9-9dda-1f449a042094`, wallet key `tristan`, address `0x9dd219…` — **identity already seeded**; journals not bound to `user_id` |
| Debt/advance payload shape | Homogeneous event object (`debt_id`/`advance_id`, `child`, `scope{}`, `timestamps.recorded_at`, `amounts{}`, remainders, …) — JSON wrapper over flat fields |
| Activity payload shape | **Polymorphic** one table: `day` / `payment` / `payout` / `activity_validated` / `sweep` / `charge` (+ token_* if imported) — incompatible key sets; time fields `timestamp` \| `ts` \| `date` |
| Operator Soft reports | Require `payload->>'…'` paths ([sql-tristan-ledger-queries](../analysis/sql-tristan-ledger-queries-2026-12-04.md)); NDJSON archive still usable for Soft statement |
| Architecture for this REQ | **Present** Soft — [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) · Soft≠Live ≠ implement Done |

---

## 1. Назначение

Преобразовать три journal-таблицы из **blob SoT** в **колоночный event-ledger**, привязанный к уже существующей семье и пользователям через **внутренний `user_id`** (и `family_id`), и **перемигрировать** уже загруженные / архивные события так, чтобы:

1. SQL-фильтры и отчёты шли по колонкам (`user_id`, `recorded_at`, `entry_type`, …), без обязательного `payload->>'child'`.  
2. Каждая in-scope строка журнала имела **`family_id` + `user_id`** из `memberships` (не адрес как ключ SoT).  
3. Remigration была **idempotent**, fail-closed на unmapped subjects, **без** создания новых `families` / `memberships`.  
4. Writers/readers после Accept писали/читали нормализованные колонки и биндили субъекта из Auth/membership session → `user_id`.

После Accept + implement: операторские выписки и MCP/CLI journal reads адресуют ребёнка/родителя по `user_id`, сохраняя `mode` mock vs `gfl_reality`.

---

## 2. Подтверждённые решения (product lock)

| Область | Требование |
|---|---|
| Parent | REQ-12 schema+adapters · REQ-14 cutover/import; **this REQ** = normalize columns + `user_id` bind + remigration |
| Tables in scope | Same three logical SoT names: `activity_journal_entries` · `debt_journal_entries` · `advance_journal_entries` (evolve in place via new migration wave — **name ≠ invent SQL file body here**) |
| Bind key | **`user_id`** (= `memberships.user_id`) + **`family_id`** (= `memberships.family_id`). Address / wallet alias (`tristan`) — **remap input only**, not durable FK |
| Identity seed | Remigration **reads** existing family/memberships; **does not** invent or upsert identity rows |
| Unmapped events | Fail-closed: do not insert into normalized SoT; record in quarantine / dry-run report (artifact named below — body Absent) |
| Debt / advance shape | Flat columns for event core; **no** child tables for `scope` / `amounts` / `timestamps` |
| Activity shape | Shared nullable money/address columns + **`attrs jsonb`** for type-specific tail (`period`, `days`, `metricDef`, `split`, …). **No** per-`type` physical tables in this REQ |
| Legacy `payload` | Allowed during transition; after successful backfill — deprecate/drop as later Accept step (dual-read OK; dual-write forever **forbidden**) |
| Indexes (logical) | At least `(family_id, user_id, recorded_at)` and `(mode, entry_type)` (or `event_type`) on each journal table |
| RLS | Keep service-role host posture (REQ-14); do not invent anon open policies |
| Soft≠Live | Schema/remigrate Soft ≠ invent Live Pass / REQ-14 Done / REQ-15 Done / Phase 3 Done |

### 2.1 Logical columns (lock — not DDL file)

**Common (all three tables):**

| Logical field | Meaning |
|---------------|---------|
| `id` | Stable durable id (existing row `id` / `event_id` / idempotent import id) |
| `mode` | `mock` \| `gfl_reality` |
| `family_id` | FK → `families.id` · NOT NULL on migrated/new rows |
| `user_id` | = `memberships.user_id` · NOT NULL on migrated/new rows |
| `entry_type` / `event_type` | `payload.type` as-is (`payment`, `create`, `issue`, …) |
| `recorded_at` | timestamptz from best available source (`timestamps.recorded_at` \| `timestamp` \| `ts` \| payment `date` end-of-day honesty documented in implement) |

**Debt / advance additional:**

| Logical field | Meaning |
|---------------|---------|
| `debt_id` / `advance_id` | Obligation id |
| `amount_raw` | token raw integer string/numeric |
| `remainder_before` / `remainder_after` | projection trail |
| `tx_hash` | optional |
| `comment` | optional |
| `operation_id` | optional |
| `scope_chain_id` / `scope_token` / `scope_pool` | from `scope{}` |
| `attrs` | jsonb residual (overrides, violations, …) |

**Activity additional (nullable by type):**

| Logical field | Meaning |
|---------------|---------|
| `amount_raw` | for `payment`/`sweep`/`charge` (raw) |
| `amount_human` | for `payout.amount` (journal already human) |
| `from_addr` / `to_addr` | transfer endpoints when Present |
| `tx_hash` / `block` | when Present |
| `submission_id` | payout / activity_validated |
| `attrs` | type-specific: `period`, `days`, `metricDef`, `split`, `expected`/`actual`/`owed`, … |

Addresses may appear as **data columns** (`from_addr`/`to_addr`) for chain evidence; they are **not** the subject bind key (`user_id` is).

### 2.2 Remap rules (lock)

1. Resolve subject from payload in order documented at implement: debt/advance `child` → activity `wallet` → else map `to`/`from` address → `memberships.address` (case-insensitive) **only as lookup**, then take `user_id` + `family_id`.  
2. Require `memberships.user_id` **non-null**; membership without `user_id` ⇒ unmapped.  
3. `family_id` must match the membership used for `user_id`.  
4. Multi-family address collision ⇒ unmapped (fail-closed; no silent pick).  
5. Parent-pool / deployer-only rows without child subject: either map to the acting parent `user_id` when session/actor Present in payload, or quarantine — **no invent** of a synthetic user.

---

## 3. Логические сценарии

### FR-N01. Schema evolve

1. Operator applies new migration wave that adds normalized columns + indexes to the three journal tables (or replaces them with same names after backfill — implement choice under AC).  
2. `family_id` / `user_id` required for new writes.  
3. Target tech-arch package Present Soft (`docs/architecture/16-…`); implement still follows AC / stories — Soft≠Live.

### FR-N02. Remigration dry-run

1. Tool reads existing jsonb rows (primary) and/or NDJSON archive residual when table empty (REQ-14 honesty).  
2. Produces counts: total / mapped / unmapped by table · `mode` · subject key.  
3. No writes in dry-run.

### FR-N03. Remigration apply (idempotent)

1. Apply fills normalized columns (and optional quarantine for unmapped).  
2. Re-run with same sources does not duplicate logical events (`id` / documented idempotent key stable).  
3. Does **not** create `families` or `memberships`.

### FR-N04. Writer / reader bind

1. After cutover, append paths set `user_id` + `family_id` from Auth/membership context (not from trusting raw address alone as SoT key).  
2. List/filter by `user_id` (and `mode`) in store/SQL — not solely JS `payload.child`.  
3. Projection (debt/advance remainder, daily last payment) reads normalized columns.

### FR-N05. Report path

1. Operator SQL for Tristan-class statement filters `user_id = '<memberships.user_id>'` (and `family_id`) without requiring `payload->>'child'`.  
2. Soft NDJSON archive may remain residual; Postgres normalized SoT is Accept target for Live/host.

### FR-N06. Legacy payload retirement

1. Transition may dual-read `payload` while columns incomplete.  
2. After verify, deprecate/drop full-blob dependency as explicit gate (AC-N08).  
3. Forever dual-write blob+columns **out of goal**.

---

## 4. Out of scope

- Re-running architecture interview (package Present Soft `2026-12-04`) · invent SQL/script bodies here  
- Inventing SQL migration file bodies / remigrate CLI bodies in this REQ materialize wave (**name ≠ create**)  
- Creating or rewriting `families` / `memberships` / invites / proofs  
- Using wallet address as durable subject FK  
- Per-type physical activity tables; child tables for nested `scope`/`amounts`  
- MCP confirm / CatalogAlias / Live MCP Pass — REQ-15  
- Rewriting REQ-14 Accept gates wholesale (this REQ is follow-on; cutover inject still REQ-14)  
- Claiming Phase 3 Done / REQ-12/14 Accepted from this Draft alone  
- Durable Bearer / SignToken across redeploy  

---

## 5. Acceptance

| ID | Результат |
|---|---|
| AC-N01 | Three journal tables expose normalized columns per §2.1 with `family_id` + `user_id` NOT NULL on new/migrated in-scope rows |
| AC-N02 | Indexes Present supporting filter by `(family_id, user_id, recorded_at)` and `(mode, entry_type\|event_type)` |
| AC-N03 | Remigration dry-run reports mapped/unmapped counts; apply is idempotent on stable ids |
| AC-N04 | Remigration does not insert/update identity tables; only reads them for bind |
| AC-N05 | Unmapped events are not silently written as normalized SoT rows (quarantine or hard fail — documented in implement evidence) |
| AC-N06 | Soft Tristan in-scope debt/advance/activity rows resolve to known Soft `user_id` when membership Present; operator verify query uses `user_id` (not `payload->>'child'`) |
| AC-N07 | Store append/list after Accept binds and filters by `user_id` (+ `mode`); FailClosed if bind context missing on write |
| AC-N08 | Legacy full-blob-as-only-SoT retired or explicitly gated residual with dual-read end condition; dual-write forever Absent |
| AC-N09 | Soft units / this REQ text alone ≠ this REQ Done / Phase 3 Done / invent Live Pass |
| AC-N10 | Named migration Soft Soft≠Live Soft Soft `20261204154057_req16_journal_normalized_columns.sql` Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft tooling Soft Soft **Absent Soft** Soft Soft (JNORM-02 Soft) Soft Soft · Soft Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft |

---

## 6. Named paths (honesty Soft Soft≠Live Soft)

| Path / artifact | State |
|-----------------|--------|
| `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` | **Present Soft Soft≠Live Soft** Soft Soft (JNORM-01 Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft) Soft |
| Remigrate dry-run/apply operator tool/script (e.g. under `capybara/scripts/` or journals package) | **Absent Soft** Soft Soft (JNORM-02 Soft) Soft |
| Quarantine table or report artifact for unmapped journal events | **Absent Soft** Soft |
| Store/writer column-bind + SQL filter pushdown | **Absent Soft** Soft Soft (current Soft: Soft blob Soft + Soft JS Soft filter Soft Soft · Soft Soft JNORM-03 Soft) Soft |
| Architecture package `docs/architecture/16-journal-normalized-columns-user-bind-remigration/` | **Present Soft Soft≠Live Soft** Soft Soft — Soft Soft overview Soft + Soft 01–04 Soft Soft · Soft Soft interview Soft `2026-12-04` Soft Soft · Soft Soft named Soft migration Soft SQL Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft script Soft Soft **Absent Soft** Soft Soft (JNORM-02 Soft) Soft |
| Backlog stories / epic for REQ-16 | Soft Soft Present Soft Soft Soft≠Live Soft Soft Soft (`EPIC-SCR-CAPY-JNORM` Soft Soft / Soft Soft JNORM-01…05 Soft) Soft Soft · Soft Soft ≠ invent Soft REQ Soft Done Soft Soft |
| Operator evidence under `docs/manuals/evidence/` for remigration | **Absent Soft** Soft Soft (JNORM-02 Soft / Soft Soft Live Soft Soft) Soft |
| Soft analysis inputs already Present | sql-pack · NDJSON Soft statement · PGDUR-01 DDL · identity DDL |

---

## 7. Non-claims

- Does **not** Accept REQ-12/14/15 or invent Live journal Pass.  
- Soft Soft migration Soft SQL Soft Soft **Present Soft Soft≠Live Soft** Soft Soft · Soft Soft remigrate Soft script Soft Soft **Absent Soft** Soft Soft · Soft Soft arch-16 Soft Soft ≠ Soft Soft remigration Soft Done Soft Soft / Soft Soft invent Soft Live Soft Pass Soft Soft.  
- Soft Soft ≠ Soft Soft invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft Soft Soft≠Live Soft Soft.  
- Soft≠Live Soft: Soft Soft Draft Soft Soft ≠ Soft Soft remigration Soft Done Soft Soft / Soft Soft normalized Soft Live Soft SoT Soft Soft.
