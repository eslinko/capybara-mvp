# 13 — MCP family tools + thin Skill (USER-MANUAL coverage)

Дата: `2026-11-27T21:14:37Z`  
Источник: Target ROADMAP Phase 4 · operator lock (parent-only tools · 51/52 forbid · child later) · CLI SSOT [`../manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md)  
Status: **Draft** — Soft MCP host Present Soft≠Live; Live Pass Residual · confirm/schema/alias gaps → [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · journals SoT → [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) · REQ **not** Accepted  
Profile: `capybara` · focus `capybara/`  
Related: domain [`01-child-debt-accounting.md`](01-child-debt-accounting.md) · [`02-activity-payout-advance.md`](02-activity-payout-advance.md) · catalog [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) · host [`07-railway-family-host.md`](07-railway-family-host.md) · identity edge [`08-identity-http-edge-on-host.md`](08-identity-http-edge-on-host.md) · Auth [`09-live-supabase-auth-port.md`](09-live-supabase-auth-port.md) · wallet [`10-wallet-address-proof-client.md`](10-wallet-address-proof-client.md) · journals durability [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · Live journals cutover [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) · **Live MCP hardening** [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 4 · backlog [`../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/INDEX.md`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/INDEX.md) · proposal [`../analysis/proposal-mcp-stories-2026-11-27.md`](../analysis/proposal-mcp-stories-2026-11-27.md) · deferred roles [`../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) · parent PRD [`../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md`](../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md) · CLI [`../../cli/capybara.js`](../../cli/capybara.js) · Architecture [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) · Interview [`../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md`](../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md)  
Architecture: [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) (system package 00–03) · interview [`../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md`](../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md) — target tech arch Present; MCP code / Skill / stories still Absent (name ≠ create)  
Interview / product locks: USER-MANUAL actions 0–4 / 6 / 7 → MCP tools · **parent** allow · **child** deferred · actions **51/52** + browser mint **forbidden** · one Phase 4 REQ (Skill thin; deep Skill packaging = later sibling if needed)

Пометка: Phase 4 product contract — агент вызывает **те же** семейные действия, что терминальный USER-MANUAL, через MCP tools на family host с DualAuth + RoleGate. **Не** санкционирует invent MCP server / Skill pack / code в этой поставке REQ. Soft≠Live: docs ≠ Phase 4 Done. Login-подпись ≠ money-sign / custody (ключи только server-side, REQ-07).

---

## 0. Verified as-is (`2026-11-28` refresh · Soft≠Live)

| Seam | Fact |
|------|------|
| CLI family actions 0–4, 6, 7, 51, 52 | **Present** — [`../manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md) · entry `capybara/cli/capybara.js` |
| RoleGate + CatalogAlias | Soft **Present** (REQ-06 / CAT); coarse `ALLOW_BY_ROLE` ≠ full §3 expand; AC-C02 fine residual · `advance.*` unmapped residual |
| DualAuth HTTP edge | Soft **Present** (REQ-08); Live founder/child ACL evidence **Residual** — [`../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) |
| Railway host | **Present** / REQ-07 **Accepted** — `https://capybara-mvp.up.railway.app` |
| MCP server on host | **Soft Present** (`host/mcp/*` · `CAPY_MCP_ENABLED`) Soft≠Live |
| Live MCP smoke 2026-11-28 | `family.check` Pass · `debt.summary` Phase A drop / empty `result` · `advance.summary` `unmapped_capability` → [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) |
| ChatGPT Skill / MCP client pack | Thin Cursor MCP config Present Soft≠Live; deep Skill packaging residual |
| Money / deployer keys | Server `.env` / Railway only (REQ-07); must **not** appear in ChatGPT / browser |
| Journals | Soft Postgres adapters Present (REQ-12 Soft≠Live); Live NDJSON SoT + PG 0 rows · cutover → [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) |
| Deny-always mint/deploy | Soft **Present** in RoleGate (REQ-06 AC-C05) — not MCP tools |

---

## 1. Назначение

Сделать **MCP tool surface** на Capybara family host так, чтобы оператор/агент (через thin ChatGPT Skill или иной MCP client) мог выполнять **весь функционал USER-MANUAL**, кроме деплоя контракта и минта/доэмиссии: те же семантики действий 0–4, 6, 7 (включая ops долга и аванса), с проверкой dual-auth и роли **parent**, без передачи private keys в чат.

---

## 2. Подтверждённые решения (product lock)

| Область | Требование |
|---|---|
| Coverage SSOT | [`../manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md) — действия **0, 1, 2, 3, 4, 6, 7** и все перечисленные там ops |
| Tool ↔ CLI | 1:1 semantics with CLI; no invent parallel money API / Express CRUD as product contract |
| Parent (founder / equal parent) | **Allow** all in-scope tools (§3) |
| Child | **No tool grants this REQ** — later wave; see deferred roles manual |
| Actions 51 / 52 + browser mint | **Not exposed** as MCP tools; deny-always / admin-CLI only (REQ-06 AC-C05) |
| ACL | Capability id from REQ-06 §3 **or** documented CatalogAlias path (AC-C06); **chat text ≠ privilege** |
| Auth | Dual-auth Bearer (or successor session) required; unauthenticated tool call **denied** (consume REQ-08) |
| Host | Same Railway **Capybara** host process family as REQ-07/08 — no second money microservice invent for MVP |
| Mode | Honor `CAPY_MODE`: default **mock** safe; `gfl_reality` = live money path |
| Confirm | Reality paths that today require TTY confirm need an **explicit MCP confirm** policy (confirm token / two-phase call) — product rule; detail in stories |
| Keys | `PARENT_*` / child / deployer private keys **never** in Skill prompts or client; server env only |
| Login vs money | Wallet login proof ≠ on-chain custody / money authorization |
| Skill | Thin MCP client + operator UX; **must not** bypass RoleGate |
| Second REQ | Optional later for deep Skill packaging only — **not** required to start Phase 4 |

---

## 3. Tool catalog (layers)

Легенда: `P` = parent allow this REQ · `—` = not granted this REQ (child deferred or forbidden).

### 3.1 Discovery / non-money

| tool_id | USER-MANUAL | Capability alias (REQ-06 / closest) | P | Child | Notes |
|---------|-------------|-------------------------------------|---|-------|-------|
| `family.check` | Действие **0** — проверка | `profile.self` / health-class read | P | — | Nothing moves; mode/env sanity |

### 3.2 Money moves (pool / child / parent)

| tool_id | USER-MANUAL | Capability alias | P | Child | Notes |
|---------|-------------|------------------|---|-------|-------|
| `capy.sweep` | **1** Sweep child → parent | `capy.return_to_parent` | P | — | |
| `payout.daily` | **2** Дневные выплаты | `payout.fixed_edu_daily` / `pool.payout_out` | P | — | Reconcile/journal rules per manual |
| `pool.charge` | **3** Списание в пул | `multi_child.debit` / `transfer.child_to_pool` | P | — | `all` allowed as in CLI |
| `activity.validate_payout` | **4** Активность + опц. payout | `education.records` + `pool.payout_out` | P | — | Supports `CAPYBARA_ADVANCE_ID` clawback hook params |

### 3.3 Debt journal (действие 6)

| tool_id | USER-MANUAL op (`CAPYBARA_DEBT_OP`) | Capability alias | P | Child | Notes |
|---------|--------------------------------------|------------------|---|-------|-------|
| `debt.summary` | `summary` | `debt.view` / `debt` | P | — | Read-only |
| `debt.show` | `show` | `debt.view` / `debt` | P | — | Read-only |
| `debt.create` | `create` | `debt.create` / `debt` | P | — | |
| `debt.repay` | `repay` | `debt.repay` / `debt` | P | — | Parent may operate; child repay later |
| `debt.forgive` | `forgive` | `debt.forgive` / `debt` | P | — | |
| `debt.fine` | `fine` | `debt` / `sanctions` | P | — | |
| `debt.cancel_fine` | `cancel-fine` | `debt` / `sanctions` | P | — | |
| `debt.sanction_add` | `sanction-add` | `sanctions` | P | — | |
| `debt.sanction_cancel` | `sanction-cancel` | `sanctions` | P | — | |
| `debt.set_due` | `set-due` | `debt` | P | — | |
| `debt.reconcile` | `reconcile` | `debt` | P | — | |
| `debt.resolve_closure` | `resolve-closure` | `debt` | P | — | |

### 3.4 Advance journal (действие 7)

| tool_id | USER-MANUAL op (`CAPYBARA_ADVANCE_OP`) | Capability alias | P | Child | Notes |
|---------|----------------------------------------|------------------|---|-------|-------|
| `advance.summary` | `summary` | `advance.view` (alias residual) | P | — | Read-only |
| `advance.show` | `show` | `advance.view` | P | — | Read-only |
| `advance.issue` | `issue` | `advance.create` | P | — | Limits / override reason per manual |
| `advance.forgive` | `forgive` | `advance.forgive` | P | — | |
| `advance.settle` | `settle` | `advance.settle_ops` | P | — | Not action 3 charge |

### 3.5 Explicit non-tools (forbidden / OOS)

| Surface | State |
|---------|--------|
| Действие **51** deploy $CAPY | **Not a tool** — deny-always |
| Действие **52** mint / доэмиссия | **Not a tool** — deny-always |
| Browser mint (`capybara/scripts/` HTML) | **Not a tool** |
| Root shim `scripts/capybara.js` | Forbidden entry (manual) |
| Child-scoped tool set | **Deferred** — not in this REQ |

Exact MCP JSON Schema / arg names = implement stories (name ≠ create here). Semantics must match USER-MANUAL + REQ-01/02 subject rules.

---

## 4. Auth / ACL layer

1. Every mutating or privileged tool call passes **DualAuthGate** (valid session bound to address + Auth user) **before** CatalogAlias → **RoleGate**.  
2. Role source = membership (`parent`), not Skill text / client-claimed role.  
3. Unauthenticated call → deny (REQ-08 AC-I01 class).  
4. `membership.change_role` remains deny-always.  
5. Fine catalog expand / AC-C02 child-deny residual: **honest** — this REQ grants **parent-only** tools and does **not** claim fine child ACL Done ([`../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) §2).  
6. Live founder/child `profile.self` Pass may still be Residual when implement starts — Soft≠Live; do not invent REQ-08 Accepted from this REQ alone.

---

## 5. Runtime / packaging layer

| Rule | Lock |
|------|------|
| Process | MCP server composed on **same** family host as REQ-07/08 (path TBD) |
| Secrets | Server-side env only; tool errors / Skill logs must not echo private keys |
| Health | `GET /health` stays open without dual-auth |
| Dependencies | Prefer existing `@capybara/core` / CLI action seams — wrap, don’t fork money logic |
| Image | Git ownership ≠ image packaging (REQ-07 class) |

Named targets (Absent until create wave): e.g. `capybara/host/mcp/` (or sibling) · Skill pack under `capybara/docs/` or repo skill path — **name ≠ create**.

---

## 6. Journals / mode layer

| Rule | Lock |
|------|------|
| Mode | `CAPY_MODE=mock` default safe; `gfl_reality` = live transfers per CLI |
| Journals | Same logical activity / advance / debt ledgers as CLI; Postgres primary when REQ-12 Accepted; Soft adapters Present ≠ invent Accept |
| Mock | No live chain move; journal under mock scope as CLI |
| Confirm | Reality money / settle / forgive / repay class ops need explicit confirm analog to TTY |

Subject rules (debt remainder, advance limits, activity score→payout) remain REQ-01/02 + USER-MANUAL — MCP must not invent alternate math.

---

## 7. Skill / client layer (thin)

| Rule | Lock |
|------|------|
| Role | MCP client + operator-facing prompts (may reuse P1/P2 patterns from USER-MANUAL as UX) |
| Privilege | **None** — all authority server-side |
| Keys | Never embed `PARENT_PRIVATE_KEY` / child keys / deployer keys |
| Deep packaging | Optional **later sibling REQ** if Skill store UX outgrows this contract — not blocking Draft |

---

## 8. Out of scope

- Child MCP tool grants / fine child matrix close  
- Miguel-specific flows  
- Actions 51/52 and browser mint as tools  
- Express family CRUD / CAPYUI SPA revival  
- Custody of keys inside ChatGPT  
- Address rebind  
- Invent REQ-08 / REQ-12 / Phase 0 Accept  
- Architect package / stories / MCP code in this REQ ask (name ≠ create)  
- Opaque invite token invent  

---

## 9. Acceptance

| ID | Результат |
|---|---|
| AC-M01 | In-scope USER-MANUAL actions 0–4, 6, 7 (all listed ops) are representable as MCP tools with parent allow |
| AC-M02 | Unauthenticated tool invocation denied |
| AC-M03 | Tool invocation subject to DualAuthGate → CatalogAlias → RoleGate; parent membership required for in-scope tools |
| AC-M04 | Actions 51/52 (and browser mint) are not exposed as callable family MCP tools |
| AC-M05 | Child tool grants Absent this REQ (deferred documented) |
| AC-M06 | `CAPY_MODE` mock default does not move live funds; reality requires explicit confirm policy |
| AC-M07 | Private keys never required in Skill/client payloads |
| AC-M08 | Skill/client cannot bypass server ACL by chat wording (AC-C06 class) |
| AC-M09 | Unit/`npm test` / this REQ text alone ≠ Phase 4 Done — live tool Pass evidence required (path TBD in stories — name ≠ create) |
| AC-M10 | Tool journal side-effects match CLI logical journals (Postgres primary after REQ-12 Soft + **REQ-14** Live cutover Accept). Live confirm/schema/alias Pass → [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) |

---

## 10. Named future paths (acceptance targets — not present)

| Path / artifact | State |
|-----------------|--------|
| Host MCP compose module (`capybara/host/mcp/`) | **Soft Present** Soft≠Live — Live hardening gaps → REQ-15 |
| ChatGPT Skill pack / MCP client config | Cursor `.cursor/mcp.json` Present Soft≠Live; deep Skill residual |
| Operator live evidence under `docs/manuals/evidence/` for MCP tools | Partial smoke residual — full Pass → REQ-15 AC-H08 |
| `docs/architecture/13-mcp-family-tools-and-skill/**` | **Present** (target tech arch `2026-11-27T21:21:16Z`) |
| Backlog stories for REQ-13 | **Present** Soft — [`../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/) (MCP-01…07 Soft≠Live) |
| REQ-15 Live hardening stories | **Absent** (name ≠ create) |

---

## 11. Non-claims

- Does **not** Accept REQ-08/12 or Phase 2/3/4 Done.  
- Does **not** close AC-C02 fine residual or full catalog expand.  
- Soft≠Live: materialize REQ ≠ invent MCP Live Pass.
