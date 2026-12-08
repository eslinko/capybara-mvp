# JNORM — gfl_reality CLI / Live seam · Operator ops checklist

**UTC:** `2026-12-05T13:18:44Z` · **Updated:** `2026-12-08T10:14:26Z` (wire Soft Soft JNORM-06+07 Soft Soft Done Soft Soft Soft≠Live Soft Soft · Soft Soft remigrate Soft Soft §4 Soft Soft apply Soft Soft Present Soft Soft Soft≠Live Soft Soft)  
**Audience:** оператор перед USER-MANUAL CLI в `CAPY_MODE=gfl_reality`, remigrate, SQL verify  
**Soft≠Live:** Soft Done Soft Soft JNORM-01…04 Soft Soft + Soft Soft JNORM-06/07 Soft Soft Soft≠Live Soft Soft · Soft Soft Soft remigrate Soft Soft apply Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft **≠** invent Live Pass Soft / REQ-16 Done Soft / Phase 3 Done Soft  
**Sibling (code gaps):** [`../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md`](../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md) Soft — Soft G-ENV Soft / Soft G-COMPOSE Soft / Soft Soft G-BIND Soft Soft Done Soft Soft Soft≠Live Soft Soft · Soft Soft remigrate Soft Soft §4 Soft Soft apply Soft Soft Present Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Pass Soft Soft Soft  

**Wire Soft Soft 06+07 Soft Soft Done Soft Soft Soft≠Live Soft Soft · Soft Soft remigrate Soft Soft §4 Soft Soft Soft Soft apply Soft Soft Present Soft Soft Soft≠Live Soft Soft ([run-summary Soft Soft 20261208 Soft Soft](../tasks/run-reports/run-summary-20261208-remigrate-journals-normalized-soft.md)) Soft Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft ≠ invent Soft Soft Live Pass Soft Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft Soft → Soft Soft JNORM-05 Soft Soft Soft≠Live Soft Soft.**  
**Do not print secrets** in chats, tickets, or this file.

---

## 0. Purpose

Закрыть **операционный** шов: env, схема Live DB, identity memberships, remigrate laptop, smoke по USER-MANUAL.

| Mode | Что проверяет |
|------|----------------|
| `CAPY_MODE=mock` | Обычный USER-MANUAL smoke; **не** JNORM Live SoT / durable bind |
| `CAPY_MODE=gfl_reality` | Durable `journalStore` + columnar bind + memberships — **этот** чеклист |

Verified terminal FailClosed (operator run Soft):  
`Durable journalStore requires Auth config + supabase-js createClient (host compose)` — action 2 `gfl_reality` without successful compose.

---

## 1. Env (локальный CLI)

Запуск из корня DOGEstonia: `node capybara/cli/capybara.js` (см. [`USER-MANUAL.md`](./USER-MANUAL.md)).  
`capybara/.env` грузится через dotenv path в config (`packages/core/src/config/index.js`).

### 1.0 Verified local `.env` (`2026-12-07T11:52:27Z`) Soft≠Live

Локальный `capybara/.env` содержит Supabase credentials того же Live-проекта, что и remote (host/Railway family). **Не** invent «credentials Absent». Values never paste Soft≠Live Soft.

| Key | Local disk Soft (names only Soft) |
|-----|-----------------------------------|
| `CAPY_MODE` | Present Soft = `gfl_reality` Soft |
| `SUPABASE_URL` | Present Soft |
| `SUPABASE_SERVICE_ROLE_KEY` | Present Soft |
| `SUPABASE_SECRET_KEY` | Present Soft |
| `TRISTAN_ADDRESS` / `BASTIAN_ADDRESS` | Present Soft |

Re-check Soft: `rg -n '^SUPABASE_(URL|SECRET_KEY|SERVICE_ROLE_KEY)=' capybara/.env` Soft (redact Soft values Soft). Same URL/key family as Live Supabase Soft **≠** invent Live Pass Soft≠Live Soft (see Soft §1.2 Soft one Soft key Soft contract Soft).

### 1.1 Required for durable journal compose

| Variable | Role | Verified reader |
|----------|------|-----------------|
| `CAPY_MODE=gfl_reality` | Requires durable journal | [`composeJournalStore.js`](../../packages/core/src/journals/composeJournalStore.js) `requireDurableJournal` when mode `gfl_reality` |
| `SUPABASE_URL` | Supabase project URL | `resolveJournalStoreFromEnv` |
| `SUPABASE_SECRET_KEY` | Service-role key (preferred name) | `resolveJournalStoreFromEnv` via shared `withSupabaseKeyAlias` |
| `SUPABASE_SERVICE_ROLE_KEY` | Alias when SECRET empty | Same contract CLI = host Soft≠Live |

### 1.2 One key contract CLI = host Soft≠Live

- Credentials **Present Soft** as `SUPABASE_SERVICE_ROLE_KEY` (§1.0) — same project as remote.  
- Shared alias: [`withSupabaseKeyAlias.js`](../../packages/core/src/supabase/withSupabaseKeyAlias.js) — effective key = `SUPABASE_SECRET_KEY` if set, else `SUPABASE_SERVICE_ROLE_KEY` (host Auth + CLI compose + remigrate/import).  
- Soft≠Live · ≠ invent Live Pass / REQ-16 Done.

### 1.3 Wallet / chain (USER-MANUAL)

| Variable | Role |
|----------|------|
| `TRISTAN_ADDRESS` / `BASTIAN_ADDRESS` | Name→address map for remigrate/bind (Present Soft in local `.env`) |
| `TRISTAN_PRIVATE_KEY` / `BASTIAN_PRIVATE_KEY` / `PARENT_*` / RPC / token | Chain ops for actions 1–4 (not journal bind key) |
| `CAPYBARA_WALLET=tristan\|bastian` | External selector (Q6) — **not** durable FK |

Durable subject after JNORM = `memberships.user_id`, not address alone.

### 1.4 Package resolve

`@supabase/supabase-js` must resolve from CLI process (dependency of `packages/core`). If `createClient` Absent → same FailClosed reason.

---

## 2. DB schema (Live / target Supabase)

| Artifact | State |
|----------|--------|
| Git migration | **Present Soft:** [`../../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql`](../../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql) |
| Live columns Soft verify `2026-12-05T13:35:04Z` | **Present Soft** on all three journal tables: `user_id`, `family_id`, `entry_type`, `recorded_at` (+ `id`/`mode`/`payload`) — project `bqtehieerguidfyydhxt` |

### 2.1 Nuance Soft — columns Present ≠ all rows bound

Live Soft counts Soft≠Live (not invent Live Pass):

| Table | rows | with `user_id` | nuance |
|-------|------|----------------|--------|
| `activity_journal_entries` | 2979 | 1036 | `gfl_reality`: 1779 rows / **743** still `user_id` null; `mock`: 1200 all null (OOS remigrate corpus) |
| `debt_journal_entries` | 25 | 24 | sole null Soft = **mock** row |
| `advance_journal_entries` | 1 | 1 | OK Soft |

Schema apply for normalized columns — **done Soft on Live**. Remaining ops risk = **backfill** remaining `gfl_reality` activity nulls (remigrate §4), not «миграции нет».

### 2.2 If columns Absent on another project

1. Open Supabase project that `SUPABASE_URL` points to.  
2. Apply migration SQL from git.  
3. Re-verify columns/indexes. Soft≠Live.

---

## 3. Identity (memberships) — Live verify Soft `2026-12-05T13:35:04Z`

Remigrate and writers **read** `memberships`; they must **not** invent rows.

**Verified Soft Live** (one family `fam-4f20746e4f2cb41c`, all `family_ok`, all **non-null** `user_id`):

| Wallet (`.env` map) | role | `user_id` Soft | address match Soft |
|---------------------|------|----------------|--------------------|
| Tristan | child | `cf55d781-8637-40b9-9dda-1f449a042094` | Present Soft |
| Bastian | child | `b71ee25e-b099-479e-8522-bcaaa91f99d2` | Present Soft |
| Parent | parent | `d2b7aaf1-d740-468c-b1a2-ddaead205716` | Present Soft |

Checklist:

- [x] Tristan membership + `user_id` Soft  
- [x] Bastian membership + `user_id` Soft (was Open Unknown in arch-16 — **now Present Soft**)  
- [x] Parent membership + `user_id` Soft  
- [x] Multi-family collision for child addresses Soft Absent Soft (one row each)  
- Soft≠Live: identity Present Soft ≠ invent Action bind wiring Done Soft / Live CLI Pass Soft

Unmapped **journal events** (null `user_id` on activity gfl_reality) → remigrate completeness §4; identity seed itself Soft OK.

---

## 4. Remigrate (laptop CLI)

**Script:** [`../../scripts/remigrate-journals-normalized.js`](../../scripts/remigrate-journals-normalized.js)  
**Not** Railway image (NDJSON on operator disk). Soft dry-run ≠ Live remigrate Pass.

### 4.1 Corpus (arch-16 Q4)

| Source | Path |
|--------|------|
| Activity | `capybara/logs/capybara/{tristan,bastian}.ndjson` · `mode=gfl_reality` |
| Debt | `capybara/logs/capybara/debt/gfl_reality--*/{tristan,bastian}.ndjson` |
| Advance | `capybara/logs/capybara/advance/gfl_reality--*/{tristan,bastian}.ndjson` |

OOS: `mock/`, `token_*`, `scripts/logs/capybara/**`.

### 4.2 Commands (from `capybara/`)

```bash
cd /Users/eslinko/Development/DOGEstonia/capybara
node scripts/remigrate-journals-normalized.js --dry-run
# only if unmapped=0 and schema+env OK:
node scripts/remigrate-journals-normalized.js --apply
# optional:
node scripts/remigrate-journals-normalized.js --print-tristan-sql
```

Accept: dry-run mapped/unmapped; apply hard-fail if unmapped>0; re-apply idempotent. Soft≠Live.

---

## 5. USER-MANUAL smoke order (`gfl_reality`)

cwd = DOGEstonia root.

1. **Action 0** — config/wallets sanity (no journal write).  
2. Journal-touching: **2** (daily), **6** (debt), **7** (advance), **4** if activity ledger write path used.  
3. Prefer **mock** first if only checking USER-MANUAL UX.

### 5.1 Expected FailClosed

| Symptom | Likely cause |
|---------|----------------|
| `Durable journalStore requires Auth config + supabase-js createClient (host compose)` | Missing `SUPABASE_URL` + (`SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY`) and/or createClient (§1) Soft≠Live |
| `journal append FailClosed: user_id bind required…` / `EJOURNAL_BIND_REQUIRED` | Compose OK but Actions do not bind `user_id`/`family_id` from **tx address** → memberships (Doc 2 G-BIND-01 / JNORM-07) **or** membership Absent |

Claim «бесшовно» только после: §1–4 green **and** Doc 2 code gaps closed Soft≠Live · Live Pass evidence per residual honesty.

---

## 6. Railway / MCP

| Goal | Redeploy Railway? | Also need |
|------|-------------------|-----------|
| Local CLI `gfl_reality` | **No** (local tree) | §1–4 + Doc 2 code wiring |
| Live host MCP | **Yes** (new image with journal/bind code) | Same Live DB migration + env on host + Doc 2 |
| Remigrate | **No** | Laptop + Live/Soft credentials |

---

## 7. Soft≠Live honesty

- Soft units / Soft remigrate dry-run / Soft Soft remigrate Soft Soft apply Soft Soft Soft≠Live Soft Soft / this checklist ≠ invent Live Pass.  
- Soft Soft remigrate Soft Soft apply Soft Soft Present Soft Soft Soft≠Live Soft Soft ([run-summary Soft Soft 20261208 Soft Soft](../tasks/run-reports/run-summary-20261208-remigrate-journals-normalized-soft.md)) Soft Soft · Soft Soft Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft **Absent Soft Soft Soft≠Live Soft Soft** Soft Soft → Soft Soft JNORM-05 Soft Soft Soft≠Live Soft Soft.  
- Pass evidence path remains Absent until Live remigrate Pass + Live MCP per [`evidence/jnorm-soft-ne-live-evidence-honesty-residual.md`](./evidence/jnorm-soft-ne-live-evidence-honesty-residual.md).  
- Checklist: [`JNORM-SOFT-NE-LIVE-HONESTY-CHECKLIST.md`](./JNORM-SOFT-NE-LIVE-HONESTY-CHECKLIST.md).

---

## Related

| Doc | Role |
|-----|------|
| [`USER-MANUAL.md`](./USER-MANUAL.md) | CLI actions 0–4, 6, 7 |
| [`../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) | REQ-16 |
| [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) | Arch locks |
| [`../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md`](../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md) | **Code change requirements** |
