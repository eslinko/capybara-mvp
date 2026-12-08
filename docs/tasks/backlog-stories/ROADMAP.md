# Capybara Roadmap — Target State

**Updated:** `2026-11-27T21:14:37Z` (REQ-13 Draft MCP · Soft≠Live) · prior roles deferred · Phase 3 REQ-12 · `2026-11-25T12:46:15Z`
**Profile:** `capybara` · focus `capybara/`
**Progress SSOT:** this file + [`../capybara-backlog-dashboard.md`](../capybara-backlog-dashboard.md)
**Residual Live Pass queue Soft≠Live:** [`../residual-live-pass-queue.md`](../residual-live-pass-queue.md) Soft≠Live · process-ready Soft≠Live · ≠ invent Live Pass Soft≠Live
**Legacy archive:** [`ROADMAP-archive-2026-10-legacy-68-stories.md`](ROADMAP-archive-2026-10-legacy-68-stories.md) (do not use for new waves)

**Overall (phases):** `[██░░░░░░░░░░] 1/6` — Phase 1 **Done**; Phase 0 accept REQ-03…06 still pending; Phase 2 in progress (REQ-09/10 **Accepted**; REQ-08 ACL residual; gate Pending); Phase 3 REQ-12 **Draft**

Parent product: [`../../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md`](../../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md)
Existing domain REQ (unchanged): [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md), [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md)

---

## As-is (verified)

| Layer | State |
|-------|--------|
| Runtime | CLI + `packages/core` actions (`ARCHITECTURE.md`) |
| Identity | Membership + ActorContext Present (`packages/core/src/membership/`); env wallet adapter coexistence residual |
| Journals | file NDJSON under `logs/` (Postgres primary → REQ-12 Phase 3) |
| Dual-auth / bootstrap | Modules Present; wallet proof client **Accepted** (REQ-10); live Supabase bind **Accepted** (REQ-09); HTTP edge ACL gate = REQ-08 residual |
| Invite | Modules Present (`packages/core/src/invite/`); opaque token / CLI product residual |
| Role ACL / CatalogAlias | RoleGate + CatalogAlias Present (`packages/core/src/roleGate/`); coarse ≠ full §3 expand; AC-C02 fine residual; live host ACL = Phase 2 |
| Railway product host | Present — project Capybara + service host; `https://capybara-mvp.up.railway.app/health` OK |
| MCP / Skill | REQ-13 **Draft** Present · server/Skill implement **Absent** (Phase 4) |

---

## Superseded tracks (do not execute as Target Path)

Historical backlog phases **B–D** (Express product `/api/*`, Mongo journals, family CAPYUI SPA) and epics **CORE / SRV / UI / DATA** are **superseded** by this Target State. Story files may remain on disk for audit; they are not the execution queue for Railway + Supabase + MCP + dual-auth.

---

## Preserved Done history (CLI domain)

Do not re-run as Target Path. Index: [`INDEX.md`](INDEX.md).

| Package / epic | Status |
|----------------|--------|
| MIG, ACT, MINT, TKN, EVM, REC, DEBT, ADV | Done (pipeline / Meta) |
| CAPYBARA CLI 00–05 | Closed epic |
| DOC / CORE / SRV / UI / DATA | **⛔ Cancelled Soft≠Live** (`2026-12-08`) except **DOC-05 Todo Soft≠Live** (INDEX/dashboard sync) · **CAPY-13 Todo Soft≠Live** (Postgres+RPC snapshot retarget) — not Express/Mongo/SPA queue |

---

## Phase overview

| Phase | Name | Outcome | Status | Gate |
|-------|------|---------|--------|------|
| **0** | Roles & access contract | Who / how enter / parent adds child / what each role may do — full vs PRD roles | **In progress** (ROLE+AUTH+INV+CAT implement Done; accept pending) | Phase 0 REQ-03…06 accepted + requirements INDEX |
| 1 | Railway host | Remote process, health, secrets server-side | **Done** (REQ-07 Accepted 2026-11-21) | health OK remote |
| 2 | Identity runtime | Implement dual-auth + membership from Phase 0 | **In progress** (REQ-09/10 Accepted; REQ-08 ACL open) | unauth denied; role ACL live |
| 3 | Postgres durability (identity + journals) | Family/membership/invite + verified proofs + journals → Postgres primary | **Todo** (REQ-12 Draft) | redeploy + journal primary read Pass |
| 4 | MCP + Skill | MCP tools over core; ChatGPT Skill client; ACL = Phase 0 catalog | **Todo** (REQ-13 **Draft** Present) | role-gated tools · live Pass Absent |
| 5 | Family pilot | Daily without CLI; CLI = escape hatch | Todo | pilot scenarios |

**Invariant (forward):** login / address signature ≠ on-chain money signature. Custody of pool/child keys (PRD O-02) is **out of Phase 0** — later REQ / Phase 2+.

---

## Phase 0 — Roles & access contract (functional)

**Goal:** Lock *who* exists, *how* they authenticate, *how* a child joins, and *what* each role may do — so Railway + MCP + Skill and CLI inheritance share one role contract that **covers the PRD role description**, not a thin login stub.

| Block | Content |
|-------|---------|
| Roles | Modes parent / child; multiple equal parents; multiple children; participant = identity + profile + role in family (PRD §5.1) |
| Dual auth | (1) address proof via non-custodial wallet signature → (2) bind to Supabase user; **role** on user/membership, not chat text; session until logout/expiry |
| Family bootstrap | Deploy **per family**; bootstrap signs **pool address** + **first parent** address (may equal or differ from pool account) |
| Onboarding | Parent adds child via parent interface; child cannot self-escalate to parent; role mutation impossible |
| Gate | Capabilities checked **at action time** by role (+ child scope = self only); UI skin ≠ privilege |
| PRD coverage | Matrix §5.2 + expand §6 / §8–§14 into a **capability catalog** (payouts, pool, debt, cashout, history, profile/family) |
| Multi-family | One user may hold memberships in multiple families (e.g. divorced parents); one address ↔ one role globally (age-linked) |
| Out of Phase 0 | Deploy runtime, journal persistence, MCP/Skill implementation, pool/child key custody for on-chain, **address rebind / wallet recovery** |

### Phase 0 REQ set (planned paths — materialize after interview + «запиши»)

| ID | Path | Focus |
|----|------|--------|
| REQ-03 | [`docs/requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) | Present — interview locked 2026-11-19 |
| REQ-04 | [`docs/requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) | Present — interview locked 2026-11-19 |
| REQ-05 | [`docs/requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) | Present — interview locked 2026-11-19 |
| REQ-06 | [`docs/requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) | Present — interview locked 2026-11-19; CAT-01…03 Done (alias bind) |
| INDEX | [`docs/requirements/INDEX.md`](../../requirements/INDEX.md) | Present |

**Implement waves (modules+tests; ≠ Phase 0 Done):** ROLE · AUTH · INV · CAT — see requirements INDEX wave links + backlog INDEX.

**Not Phase 0:** Railway/MCP platform REQ, journals→Supabase REQ, custody/money-ops REQ (Phases 1 / 3 / 4 / later).

**Phase 0 gate:** operator accepts REQ-03…06 AC; INDEX Phase 0 checklist complete; then status → Done. Module waves Done ≠ automatic Phase 0 Done.

---

## Phases 1–5 (delivery after Phase 0)

### Phase 1 — Railway host

Remote Node (or equivalent) process on Railway; health endpoint; secrets only server-side; no product money keys in browser/ChatGPT. Gate: remote health OK.

**Status:** **Done** (operator accept 2026-11-21). Remote `GET https://capybara-mvp.up.railway.app/health` → 200 `{"ok":true}`.

**REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md) — Accepted. Topology MVP: one Railway project **Capybara** + one host service. Live DualAuth on host = Phase 2.

### Phase 2 — Identity runtime

Implement Phase 0 dual-auth + membership + role ACL on the host. Gate: unauthenticated capability calls denied; role checks enforced server-side.

| ID | Path | Focus |
|----|------|--------|
| REQ-08 | [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) | Live HTTP identity edge + DualAuthGate on host |
| REQ-09 | [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) | **Accepted** `2026-11-25` — live Supabase Auth bind Pass |
| REQ-10 | [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) | **Accepted** `2026-11-24` — live dual-channel wallet proof |

**Next:** REQ-08 live ACL gate. REQ-09/10 Accepted ≠ Phase 2 Done.

**Deferred roles/ACL (прогон позже · каталог внимательно):** [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) — Live founder/child `profile.self` evidence Residual; REQ-06 fine expand / AC-C02 residual; якорь **после MCP**. Soft≠Live · не invent Accept.

### Phase 3 — Postgres durability (identity + journals)

**REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) (Draft).

Postgres (Supabase) as **primary** SoT for: Family / Membership / Invite; **verified** AddressProof audit; activity / advance / debt journals. Pending challenge + Bearer (+ SignToken) stay ephemeral. Operator lock `2026-11-27`: dual-write-as-goal **superseded** — cutover to Postgres primary. Preserve mock vs reality journal split. Gate: live redeploy resolves prior membership/invite + journal primary read (AC-P*). Closes EDGE-08 durability Residual when Accepted.

### Phase 4 — MCP + Skill

MCP tools wrap `packages/core` / domain services; ChatGPT Skill/Plugin is the agent UI client; tool ACL = Phase 0 catalog (REQ-06). Thin health HTTP allowed; Express CRUD family API is not the product contract. Gate: role-gated tools.

**REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) — **Draft** `2026-11-27T21:14:37Z` (USER-MANUAL 0–4/6/7 · parent-only · 51/52 forbid · child deferred · implement Absent). Soft≠Live · name ≠ create server/Skill. Before/after ACL honesty: [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md). Optional later Skill-packaging sibling — not blocking Draft.

### Phase 5 — Family pilot

Parents and children use auth + roles daily; CLI remains operator escape hatch. Gate: agreed pilot scenarios without daily CLI.

**Operator plan (human path, Soft≠Live):** run cast from RU guide [`../../manuals/СЕМЬЯ-ОНБОРДИНГ-ПРОСТЫМИ-СЛОВАМИ.md`](../../manuals/СЕМЬЯ-ОНБОРДИНГ-ПРОСТЫМИ-СЛОВАМИ.md) (URLs: `capybara-mvp` + `dogestonia-connector`) after clean Auth Pass [`../../manuals/evidence/auth-user-retest-clean-result-2026-11-27.md`](../../manuals/evidence/auth-user-retest-clean-result-2026-11-27.md). EN contract remains [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md). Live cast Pass → evidence under `manuals/evidence/` — do **not** invent Phase 5 / REQ-12 Done from alone. Roles/ACL deferred backlog (incl. post-MCP return): [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md).

---

## Deferred beyond Phase 0 (explicit backlog)

| Item | Earliest phase / note |
|------|------------------------|
| **Address rebind / wallet recovery** (смена address ↔ Supabase user) | After Phase 2 identity runtime; **not** Phase 0. Interview lock 2026-11-19: заложить на потом |
| Pool/child key custody & money-sign vs login-sign detail | Later REQ / Phase 2+ (PRD O-02) |
| Journals + family identity → Postgres primary (REQ-12) | Phase 3 |
| MCP + ChatGPT Skill implementation | Phase 4 — REQ-13 Draft Present; implement Absent |

---

## Progress protocol

1. Phase status moves only on stated gate (REQ accepted / health / ACL / parity / tools / pilot).
2. Dashboard recount: phase statuses + Phase 0 REQ Meta (manual until aggregate CLI updated).
3. Do not revive 68-story runner for Target Path.
4. Claims: path-based ([analysis.mdc](../../../../.cursor/rules/analysis.mdc)).
