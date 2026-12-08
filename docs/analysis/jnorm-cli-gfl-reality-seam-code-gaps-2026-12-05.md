# JNORM — gfl_reality CLI seam · Code change requirements

**UTC:** `2026-12-05T13:18:44Z`  
**Updated Soft:** `2026-12-08T10:14:26Z` — G-BIND-01 Soft Done Soft≠Live Soft (JNORM-07 code Present Soft · Soft Soft gate Soft Soft PASS Soft Soft) Soft  
**Prior Soft update:** `2026-12-07T11:52:27Z` — G-ENV-01 / G-COMPOSE-01 Soft Done Soft≠Live (JNORM-06) Soft · Soft Soft `2026-12-06T12:40:50Z` Soft Soft address-bind Soft Soft framing Soft  
**Profile:** `capybara`  
**Kind:** gap analysis + **требования к коду** (проверяемые FR/AC)  
**Parent REQ:** [`../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) (FR-N04 · AC-N07)  
**Architecture:** [`../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md) · [`04-runtime-packaging-verify-coexistence.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)  
**Ops sibling:** [`../manuals/JNORM-GFL-REALITY-CLI-OPS-CHECKLIST.md`](../manuals/JNORM-GFL-REALITY-CLI-OPS-CHECKLIST.md)  
**Stories:** [`STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) · [`STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md)  
**Soft≠Live:** Soft units / this analysis ≠ invent Live Pass / REQ-16 Done / Phase 3 Done

---

## 0. Verified as-is (disk)

| Seam | Fact | Evidence |
|------|------|----------|
| CLI compose key | **Alias Present Soft≠Live** — `resolveJournalStoreFromEnv` uses shared `withSupabaseKeyAlias` (SECRET if set, else SERVICE_ROLE) | [`withSupabaseKeyAlias.js`](../../packages/core/src/supabase/withSupabaseKeyAlias.js) · [`composeJournalStore.js`](../../packages/core/src/journals/composeJournalStore.js) |
| Host / remigrate alias | Same helper Soft≠Live (host Auth + remigrate/import) | [`host/authHttp.js`](../../host/authHttp.js) · remigrate/import scripts |
| Durable FailClosed | `gfl_reality` without URL+effective key+`createClient` → FailClosed store | `composeJournalStore.js` |
| Router inject | CLI router composes `journalStore` from env | [`CapybaraRouter.js`](../../packages/core/src/CapybaraRouter.js) L53–61 |
| Soft unit key parity | JNORM-06 Soft unit Present Soft≠Live | [`jnorm06-cli-mcp-supabase-key-parity.test.js`](../../tests/unit/jnorm06-cli-mcp-supabase-key-parity.test.js) |
| Bind helper | **Address-first Soft≠Live Soft** — `resolveMembershipBindByAddress` + `txAddress` in `resolveJournalBindOrNull` Soft | [`membershipBindLookup.js`](../../packages/core/src/journals/membershipBindLookup.js) Soft |
| Writers | Call `resolveJournalBindOrNull` with `txAddress` / memberships Soft; FailClosed on `gfl_reality` if no `user_id` Soft | debt / ndjson / advance writers Soft |
| Action append wire | `enrichJournalAppendParams` Soft — tx address Soft + Soft read-only Soft memberships Soft Soft≠Live Soft | [`journalAppendBindContext.js`](../../packages/core/src/journals/journalAppendBindContext.js) Soft · Debt/Advance/Daily/Activity Soft |
| Journal columns | `user_id` text (no FK to memberships); `family_id` FK → `families` Soft | REQ-16 migration Soft |
| Soft tests bind | JNORM-07 Soft unit Soft Present Soft≠Live Soft (4 Soft passing Soft) Soft | [`jnorm07-journal-bind-from-tx-address.test.js`](../../tests/unit/jnorm07-journal-bind-from-tx-address.test.js) Soft |

```mermaid
flowchart TD
  cli[USER_MANUAL_CLI]
  router[CapybaraRouter]
  compose[resolveJournalStoreFromEnv]
  action[Actions_2_4_6_7]
  writer[debt_advance_ndjson_writers]
  addr[tx_address]
  mem[(memberships)]
  store[PostgresJournalStore]
  cli --> router
  router --> compose
  compose -->|"FailClosed if no URL+key+createClient"| store
  router --> action
  action -->|"WalletRegistry"| addr
  addr --> chain[chain]
  action -->|"enrichJournalAppendParams Soft"| writer
  writer -->|"txAddress Soft + Soft memberships Soft"| mem
  mem -->|"user_id_family_id Soft"| store
```

---

## 1. Gap → code requirements

### G-ENV-01 — CLI/MCP Supabase key parity

**Status Soft:** **Soft Done Soft≠Live Soft** (`2026-12-07T11:01:45Z`) · story JNORM-06 · gate PASS Soft≠Live Soft · audit Present Soft.  
**As-was Soft:** CLI compose ignored `SUPABASE_SERVICE_ROLE_KEY`. Host aliased.  
**As-is Soft now Soft:** shared [`withSupabaseKeyAlias.js`](../../packages/core/src/supabase/withSupabaseKeyAlias.js) · CLI compose + host Auth Soft≠Live.

| ID | Acceptance | Soft state Soft |
|----|------------|-----------------|
| AC-ENV-01 | Only `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (+ resolvable `createClient`) → not FailClosed for key **name** | Soft Done Soft≠Live Soft |
| AC-ENV-02 | Soft unit covers alias Soft≠Live | Soft Done Soft≠Live Soft · `tests/unit/jnorm06-cli-mcp-supabase-key-parity.test.js` |

**Evidence Soft:** epic gate + [`audit-STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity-2026-12-07.md`](./audit-STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity-2026-12-07.md) Soft≠Live Soft · ≠ invent Live Pass Soft.

---

### G-COMPOSE-01 — Durable compose when env Present

**Status Soft:** **Soft Done Soft≠Live Soft** (with G-ENV-01 / JNORM-06 Soft).  
**Target met Soft:** URL + service key Present → durable compose path Soft≠Live Soft. FailClosed when both keys Absent Soft.

| ID | Acceptance | Soft state Soft |
|----|------------|-----------------|
| AC-COMPOSE-01 | Soft unit / alias key → durable path Soft≠Live Soft | Soft Done Soft≠Live Soft |
| AC-COMPOSE-02 | Soft: missing both keys → FailClosed Soft | Covered by compose FailClosed Soft≠Live Soft |

**Docs Soft:** arch-04 + ops checklist one key contract Soft≠Live Soft.

---

### G-BIND-01 — Journal bind from tx address

**Status Soft:** **Soft Done Soft≠Live Soft** (`2026-12-07T16:39:25Z`) Soft · story Soft JNORM-07 Soft · Soft Soft gate Soft Soft PASS Soft Soft · Soft Soft audit Soft Soft Present Soft Soft. Soft  
**As-was Soft:** Actions Soft passed Soft `journalStore` Soft only Soft · Soft Soft name-first Soft Soft helper Soft Soft. Soft  
**As-is Soft now Soft:** address-first Soft bind Soft + Soft Soft `enrichJournalAppendParams` Soft Soft on Soft Soft durable Soft Soft append Soft Soft Soft≠Live Soft Soft.

| ID | Acceptance | Soft state Soft |
|----|------------|-----------------|
| AC-BIND-01 | Soft: append with tx address + memberships fixture → store gets `user_id` (+ `family_id`) Soft | Soft Done Soft≠Live Soft |
| AC-BIND-02 | Bind keyed by **tx address**, not alias-only Soft | Soft Done Soft≠Live Soft |
| AC-BIND-03 | Soft: `gfl_reality` + empty / unknown bind → FailClosed Soft | Soft Done Soft≠Live Soft |
| AC-BIND-04 | No invent/upsert of `families` / `memberships` on journal write Soft | Soft Done Soft≠Live Soft · Soft Soft read-only Soft Soft load Soft Soft |

**Evidence Soft:** epic Soft gate Soft · Soft Soft [`jnorm07-journal-bind-from-tx-address.test.js`](../../tests/unit/jnorm07-journal-bind-from-tx-address.test.js) Soft Soft · Soft Soft [`audit-STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address-2026-12-07.md`](./audit-STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address-2026-12-07.md) Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft.

---

## 2. Out of scope (this gap doc)

- Invent Live Pass / remigrate Live apply evidence  
- Rewrite REQ-16 / invent REQ-17  
- MCP DualAuth / confirm (REQ-15)  
- DROP `payload` timing (JNORM-04)  
- Changing MCP/CLI external arg from name to address  
- Railway deploy steps · printing secrets  
- Separate STORY for Soft harness only

---

## 3. Suggested implement order

1. **G-ENV-01** + **G-COMPOSE-01** → JNORM-06 Soft — **Soft Done Soft≠Live Soft** (`2026-12-07T11:01:45Z`) Soft  
2. **G-BIND-01** (+ Soft AC) → JNORM-07 Soft — **Soft Done Soft≠Live Soft** (`2026-12-07T16:39:25Z`) Soft  
3. Operator Soft: remigrate Soft apply Soft Soft / Soft Soft Live Soft Soft residual Soft Soft honesty Soft Soft → Soft Soft JNORM-05 Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft

---

## 4. Related

| Doc | Role |
|-----|------|
| [`../manuals/JNORM-GFL-REALITY-CLI-OPS-CHECKLIST.md`](../manuals/JNORM-GFL-REALITY-CLI-OPS-CHECKLIST.md) | Operator env / DB / remigrate |
| [`../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) | Key parity Nested T |
| [`../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) | Address bind Nested T |
| [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) | Locks Q6/Q7 |
| Soft residual honesty | Soft≠Live residual under manuals/evidence |
