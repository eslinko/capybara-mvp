# 14 — Live journals Supabase cutover (import + inject; no file SoT)

Дата: `2026-11-28T08:49:00Z`  
Источник: Operator Live smoke `2026-11-28` (local NDJSON SoT vs empty Live journals) · REQ-12 Soft adapters Present Soft≠Live · arch Q6 A import OOS of REQ-12 Accept · Target ROADMAP Phase 3  
Status: **Draft** — REQ materialize only; import tooling / host·CLI inject / Live Pass **Absent** (name ≠ create)  
Profile: `capybara` · focus `capybara/`  
Related: parent durability [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · domain [`01-child-debt-accounting.md`](01-child-debt-accounting.md) · [`02-activity-payout-advance.md`](02-activity-payout-advance.md) · host [`07-railway-family-host.md`](07-railway-family-host.md) · MCP consume [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) · MCP Live hardening follow-on [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · NDJSON residual honesty [`../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md`](../manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md) · arch coexistence [`../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md`](../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md) · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 3 · PGDUR epic [`../tasks/epics/EPIC-SCR-CAPY-PGDUR/EPIC-SCR-CAPY-PGDUR.md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/EPIC-SCR-CAPY-PGDUR.md)  
Architecture: [`../architecture/14-live-journals-supabase-cutover/00-overview.md`](../architecture/14-live-journals-supabase-cutover/00-overview.md) (system 00–03) · interview [`../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md) — target tech arch Present; import script / Live inject / evidence **Absent** (name ≠ create)

Пометка: закрывает **Live journal history + file-SoT kill** left Residual / OOS by REQ-12 (bulk NDJSON import was **not** REQ-12 Accept gate — arch Q6 A). Soft≠Live: Soft PGDUR-04 writers Present ≠ invent Live Pass / this REQ Accepted / Phase 3 Done.

---

## 0. Verified as-is (`2026-11-28`)

| Seam | Fact |
|------|------|
| Local activity / daily / sweep / payment ledger | **Present** SoT — gitignored `logs/capybara/{tristan,bastian}.ndjson` (and address-named siblings) |
| Local debt journals | **Present** SoT — `logs/capybara/debt/gfl_reality--6281971--…--…/{child}.ndjson` |
| Local advance journals | **Present** SoT — `logs/capybara/advance/gfl_reality--6281971--…--…/{child}.ndjson` |
| Git / Docker ship of NDJSON | **Absent** — `logs/**/*.ndjson` gitignored; [`../../Dockerfile`](../../Dockerfile) COPY host + `packages/core` only (no `logs/`) |
| Railway host volume for journals | **Absent** (host service config 2026-11-28) |
| Supabase tables `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` | **Present** schema (PGDUR-01); **0 rows** Live Capybara project (operator read 2026-11-28) |
| Soft `journalStore` / Postgres journal adapters | **Present** Soft (PGDUR-04 Soft≠Live) |
| Live inject `journalStore` into `host/` · `cli/` · MCP `actionInvoker` Action ctors | **Absent** |
| Membership / invite / verified proofs in Postgres | **Present** Live rows (identity path Soft+Live compose); **not** this REQ’s import scope |
| REQ-12 Draft | Soft primary claim AC-P04; Live journal Pass Residual; mandatory import **OOS** Accept |

---

## 1. Назначение

Сделать **Supabase Postgres** единственным durable SoT для journal history (activity / debt / advance, включая day/payment ledger entries из wallet NDJSON), так чтобы:

1. Исторические локальные NDJSON **импортированы** idempotent в journal tables.  
2. Host, CLI и MCP **inject** `journalStore` и читают/пишут Postgres primary.  
3. Локальные файлы **не** SoT; новые записи в NDJSON **запрещены** когда store Present.  
4. Railway **не** зависит от volume под `logs/`; redeploy **не** теряет journal history.

После Accept + implement: CLI `debt.summary` / daily last-payment / advance summary и MCP tools видят **ту же** историю, что оператор считал локально 2026-11-28 — без расхождения local vs host.

---

## 2. Подтверждённые решения (product lock)

| Область | Требование |
|---|---|
| Parent | REQ-12 schema + Soft adapters; this REQ = **Live cutover + import** |
| Cutover | Postgres **primary**; dual-write file+DB **не** цель |
| Import | **In scope** (mandatory for Accept of **this** REQ) — reverses “optional later / OOS” for product cutover; does **not** rewrite REQ-12 Q6 A Accept gate for Soft adapters alone |
| Sources | Operator local `logs/capybara/**` NDJSON for `gfl_reality` (+ mock split preserved via `mode`) |
| Targets | `activity_journal_entries` · `debt_journal_entries` · `advance_journal_entries` |
| Idempotency | Stable key per event (`event_id` / documented hash); re-run import does not duplicate SoT rows |
| Inject | Production host compose + CLI + MCP `executeFamilyAction` / Debt·Daily·Advance paths pass `journalStore` when Auth/`createClient` Present |
| FailClosed | Missing store on production journal write/read → deny (no silent empty ephemeral `/app/logs` as success) |
| Railway volume | **Not required** for journals after Accept |
| RLS | Journal (+ related) tables must not stay fully open to anon; host uses service-role; policy detail in implement wave — **name ≠ invent SQL here** |
| Secrets | Supabase service credentials server-side only |

---

## 3. Логические сценарии

### FR-J01. Idempotent import

1. Operator runs dry-run import against local NDJSON roots.  
2. Apply writes rows into the three journal tables with `mode` ∈ {`mock`,`gfl_reality`}.  
3. Second apply with same sources → no duplicate logical events (idempotent keys).

### FR-J02. Live inject

1. Host `npm start` with Auth + Supabase client Present composes `journalStore`.  
2. CLI action 2/6/7 and MCP family tools that mutate or read journals use that store.  
3. Writers do **not** treat NDJSON appendFile as primary when store Present.

### FR-J03. Read path unified

1. After import + inject, `debt.summary` for Tristan reconstructs outstanding from Postgres.  
2. Daily reconcile “day after last payment” resolves last payment from Postgres activity/payment history (not host-empty NDJSON).  
3. Redeploy host → same journal reads still resolve.

### FR-J04. File SoT killed

1. With store Present, new domain journal writes do not establish a second SoT under `logs/capybara/`.  
2. Existing NDJSON may remain **archive residual** on operator disk; not required on Railway image.

### FR-J05. Evidence

1. Pre/post row counts recorded.  
2. Redeploy + journal read proof path Present after implement (evidence path TBD in stories — name ≠ create here).

---

## 4. Out of scope

- Durable Bearer / SignToken / pending challenge across redeploy  
- MCP confirm Phase A/B wire / CatalogAlias advance map — [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md)  
- Mongo / MDB-03 legacy backfill  
- Invent NEW STORY keys / SQL file bodies / Skill packs in this REQ ask (**name ≠ create**)  
- Claiming Phase 3 Done or REQ-12 Accepted from this Draft alone  
- Soft-disable of identity tables’ RLS invent without operator policy lock  

---

## 5. Acceptance

| ID | Результат |
|---|---|
| AC-J01 | Idempotent import of operator local NDJSON into `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` with `mode` preserved |
| AC-J02 | Production host + CLI + MCP journal paths inject `journalStore` when Supabase client Present; FailClosed when Absent |
| AC-J03 | When store Present, NDJSON is **not** primary SoT for new journal writes |
| AC-J04 | After import, `debt.summary` / daily last-payment / advance summary reconstruct from Postgres (mock vs `gfl_reality` intact) |
| AC-J05 | Host redeploy does not wipe imported journal history; Railway volume **not** required for journals |
| AC-J06 | Operator evidence: pre/post counts + redeploy journal read Present after implement wave |
| AC-J07 | RLS / anon exposure for journal tables addressed per operator policy (service-role host); Soft≠Live docs alone ≠ Pass |
| AC-J08 | `npm test` / Soft PGDUR-04 / this REQ text alone ≠ this REQ Done / Phase 3 Done |

---

## 6. Named future paths (acceptance targets — not present until implement)

| Path / artifact | State |
|-----------------|--------|
| Import dry-run/apply operator tool or script | **Absent** (name ≠ create) |
| Host/CLI/MCP `journalStore` Live inject wire | **Absent** |
| Operator evidence under `docs/manuals/evidence/` for cutover | **Absent** |
| Backlog stories for REQ-14 | **Present** Todo — [`../tasks/backlog-stories/capybara-live-journals-supabase-cutover/`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/) (JCUT-01…05) |
| Soft seams already Present | `PostgresJournalStore` / writers `journalStore` branch (PGDUR-04 Soft≠Live) |

---

## 7. Non-claims

- Does **not** Accept REQ-12 or invent Live Pass for membership/invite alone.  
- Does **not** close REQ-15 MCP confirm/catalog defects.  
- Soft≠Live: materialize REQ ≠ invent import Done / cutover Pass.
