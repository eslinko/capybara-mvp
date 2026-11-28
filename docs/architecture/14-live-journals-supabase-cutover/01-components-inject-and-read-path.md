# 01 — Components: inject and store-first read path

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-11-28T08:58:34Z`  
**Interview locks:** Q1 · Q4 · Q6 · U2

## Components & trust boundaries

| Component | Role | Trust |
|-----------|------|-------|
| Operator workstation | Dry-run/apply import (see [`02`](./02-import-contracts-and-idempotency.md)) | Holds local NDJSON + service-role briefly |
| Railway host (`npm start`) | Compose Auth + **`journalStore`** | Service-role Supabase; no NDJSON SoT |
| CLI (`cli/capybara.js`) | Actions 2/6/7 with injected store | Same SoT as host |
| MCP `actionInvoker` | Family tools → same Action ctors + store | DualAuth separate (REQ-13/15) |
| `PostgresJournalStore` | Soft Present append/list | Primary when composed |
| Domain Actions | Debt / Daily / Advance | Must not treat empty ephemeral `/app/logs` as success |

## Write path (as-is Soft → target Live)

**As-is Soft:** `debtWriter` / `advanceWriter` / `ndjsonLogWriter` accept `journalStore` and skip NDJSON appendFile when Present (PGDUR-04 Soft≠Live).  
**As-is Live gap:** host/`cli`/MCP do **not** pass `journalStore` into Actions (REQ-14 §0).

**Target:** when Auth `createClient` Present, host compose (same seam as `createAuthRuntime` membership stores) also constructs `PostgresJournalStore` and passes it into CLI bootstrap and MCP `executeFamilyAction` / Action options. Missing client on production journal path → **FailClosed** (Q6) — no silent NDJSON SoT.

## Read path (Q1 Store-first)

**As-is (file-only):**

- Debt: `DebtLedgerAction.eventsFor` → `getChildDebtPath` + `readDebtEvents(filePath)` — [`packages/core/src/actions/DebtLedgerAction.js`](../../../packages/core/src/actions/DebtLedgerAction.js) (~239–246).  
- Daily: `reconcileEngine` → `actualByDayFromJournal` / `readLastLogDate` — [`packages/core/src/daily-payments/ndjsonLogReader.js`](../../../packages/core/src/daily-payments/ndjsonLogReader.js).  
- Soft list: `PostgresJournalStore.listDebtPayloads` / `listAdvancePayloads` Present — full table select ([`PostgresJournalStore.js`](../../../packages/core/src/journals/PostgresJournalStore.js) ~58–84).

**Target:**

1. When `journalStore` Present → readers load payloads via store (**store-first**), filter to child / `mode` / scope semantics needed by projection.  
2. **U2:** store API gains filtered list (e.g. by `mode` + child from `payload`) at Postgres — not “download all forever” as the Accept design.  
3. When store Absent on production journal path → FailClosed (Q6). Unit/memory inject may use MemoryJournalStore.  
4. File NDJSON is **not** primary SoT when store Present (REQ AC-J03).

Rejected alternatives (interview): B materialize PG→temp files (conflicts AC-J03/J05); C separate projection microservice (scope invent).

## Compose lock (Q4)

One compose path with existing Supabase service client — **not** a parallel `createJournalRuntime`. MCP and CLI consume the same injected store instance/factory as host identity durable path.

## Integration with arch-12

Reuses Soft adapters and table names from [`../12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md). This doc only adds **Live wire + read unification** required by REQ-14.
