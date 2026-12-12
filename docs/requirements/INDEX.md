# Capybara requirements index

**Updated:** `2026-12-12T15:30:23Z` (REQ-18 Draft · parent SOA + statement MCP + tail removal) · prior `2026-12-10` (REQ-17 Draft) · REQ-16 · REQ-14/15 · REQ-13 · REQ-12 · `2026-11-24` (REQ-10 Accepted)  
**Profile:** `capybara` · focus `capybara/`  
**Target roadmap:** [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md)  
**Parent product:** [`../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md`](../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md)  
**ROLE wave:** [`../tasks/run-reports/operator-waves/wave-20261119-capy-role.md`](../tasks/run-reports/operator-waves/wave-20261119-capy-role.md)  
**AUTH wave:** [`../tasks/run-reports/operator-waves/wave-20261120-capy-auth.md`](../tasks/run-reports/operator-waves/wave-20261120-capy-auth.md)  
**INV wave:** [`../tasks/run-reports/operator-waves/wave-20261120-capy-inv.md`](../tasks/run-reports/operator-waves/wave-20261120-capy-inv.md)  
**CAT wave:** [`../tasks/run-reports/operator-waves/wave-20261120-capy-cat.md`](../tasks/run-reports/operator-waves/wave-20261120-capy-cat.md)  
**HOST wave:** [`../tasks/run-reports/operator-waves/wave-20261121-capy-host.md`](../tasks/run-reports/operator-waves/wave-20261121-capy-host.md)

---

## Registry

| ID | File | Status | Phase |
|----|------|--------|-------|
| REQ-01 | [`01-child-debt-accounting.md`](01-child-debt-accounting.md) | Draft — domain CLI Done via stories | Domain (pre Target Path) |
| REQ-02 | [`02-activity-payout-advance.md`](02-activity-payout-advance.md) | Draft — domain CLI Done via stories | Domain (pre Target Path) |
| REQ-03 | [`03-family-roles-and-capability-matrix.md`](03-family-roles-and-capability-matrix.md) | Draft — ROLE Done; AUTH+INV+CAT modules Present (pointers) | **Phase 0** |
| REQ-04 | [`04-dual-auth-wallet-supabase-user.md`](04-dual-auth-wallet-supabase-user.md) | Draft — AUTH modules Present; live residual → REQ-08…10 | **Phase 0** |
| REQ-05 | [`05-family-membership-parent-adds-child.md`](05-family-membership-parent-adds-child.md) | Draft — INV-01…03 modules Present; token/`invite_member` id residual | **Phase 0** |
| REQ-06 | [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) | Draft — CAT-01…03 Done (alias); live host ACL = Phase 2 | **Phase 0** |
| REQ-07 | [`07-railway-family-host.md`](07-railway-family-host.md) | **Accepted** — host Present; remote health OK | **Phase 1** |
| REQ-08 | [`08-identity-http-edge-on-host.md`](08-identity-http-edge-on-host.md) | Draft — EDGE Present; Connector CORS/domain → EDGE-11/12 Soft≠Live | **Phase 2** |
| REQ-09 | [`09-live-supabase-auth-port.md`](09-live-supabase-auth-port.md) | **Accepted** `2026-11-25` — SBPORT-01…05 · live bind Pass | **Phase 2** |
| REQ-10 | [`10-wallet-address-proof-client.md`](10-wallet-address-proof-client.md) | **Accepted** `2026-11-24` — live A+B; Connector target + Sign retire → WPROOF-10 Soft≠Live | **Phase 2** |
| REQ-11 | [`11-sign-poc-debug-and-family-api-path.md`](11-sign-poc-debug-and-family-api-path.md) | **Draft** — Sign POC residual until WPROOF-10 / Connector adapter wave | **Phase 2 residual POC** |
| REQ-12 | [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) | **Draft** — arch-12 Present · PGDUR Soft≠Live · Live Residual | **Phase 3** |
| REQ-13 | [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) | **Draft** — USER-MANUAL 0–4/6/7 parent tools · 51/52 forbid · child deferred · Soft MCP Present Soft≠Live | **Phase 4** |
| REQ-14 | [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) | **Draft** — arch-14 Present · JCUT-01…05 Todo · implement Absent | **Phase 3** |
| REQ-15 | [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) | **Draft** — Live MCP confirm/schema/alias/env retrospective · after REQ-14 · implement Absent | **Phase 4** |
| REQ-16 | [`16-journal-normalized-columns-user-bind-remigration.md`](16-journal-normalized-columns-user-bind-remigration.md) | **Draft** — normalize columns · `user_id` bind · remigration · arch-16 Present Soft · SQL/stories Absent | **Phase 3** |
| REQ-17 | [`17-ledger-postings-and-documents.md`](17-ledger-postings-and-documents.md) | **Draft** — схема и перенос · triage: сложность высокая, неясности закрыты в REQ · скрипт и DROP ещё не выполнены | **Phase 3** |
| REQ-18 | [`18-parent-soa-statement-wave.md`](18-parent-soa-statement-wave.md) | **Draft** — parent SOA + statement MCP + journal tails · arch Present Soft≠Live · stories SOA-01…04 Todo Soft≠Live | **Phase 4** |

---

## Phase 0 gate checklist

| Item | Status |
|------|--------|
| REQ-03 roles + matrix | Present on disk; ROLE core seams verified |
| REQ-04 dual auth + bootstrap | Present on disk; AUTH modules verified; live host/Supabase/wallet → Phase 2 REQ-08…10 |
| REQ-05 membership / invite | Present on disk; INV modules verified; opaque token / `family.invite_member` id Absent |
| REQ-06 capability catalog | Present on disk; CatalogAlias + deny-always mint/deploy Present (CAT); full §3 in `ALLOW_BY_ROLE` still Absent; AC-C02 fine residual |
| Operator accept of REQ texts | Pending (post-materialize review; e2e deferred OK) |
| Address rebind | Deferred in ROADMAP (not Phase 0) |

**Phase 0 Done** when operator accepts REQ-03…06 AC and Target ROADMAP Phase 0 status → Done. ROLE/AUTH/INV/CAT module implement ≠ automatic Phase 0 Done (catalog expand residual / live host / accept gate).

---

## Phase 1 checklist

| Item | Status |
|------|--------|
| REQ-07 Railway family host | Present + **Accepted** (operator 2026-11-21) |
| Host entry / packaging / remote health | **Present** — `npm start`, `host/`, RAILPACK `railway.toml`, `https://capybara-mvp.up.railway.app/health` → 200 |
| HOST stories 01…03 | Done (wave 2026-11-21) |
| Operator accept REQ-07 AC | **Accepted** |

**Phase 1 Done** — AC-H01…H06 accepted; ROADMAP Phase 1 → Done.

---

## Phase 2 checklist

| Item | Status |
|------|--------|
| REQ-08 Identity HTTP edge on host | REQ Present; host `/auth/*` + probe **Present** (EDGE unit); remote live identity = residual honesty |
| REQ-09 Live Supabase Auth port | **Accepted** `2026-11-25` — SBPORT-01…05 Done · Pass [`../manuals/evidence/live-supabase-auth-bind-result.md`](../manuals/evidence/live-supabase-auth-bind-result.md) |
| REQ-10 Wallet address-proof client | **Accepted** `2026-11-24` — dual-channel live PASS; manuals/matrix/evidence Present |
| Architect / wallet-proof crypto + stories | Crypto+arch Present; backlog [`../tasks/backlog-stories/capybara-wallet-address-proof/`](../tasks/backlog-stories/capybara-wallet-address-proof/) WPROOF-01…06 **Done** + live A/B |
| Live unauth deny + role ACL (gate) | Pending (REQ-08) — unauth **Pass**; founder/child allow **Residual** · deferred backlog [`../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) |
| Operator accept REQ-08…10 AC | REQ-09/10 **Accepted**; REQ-08 Pending |
| Catalog fine / AC-C02 expand | Still Absent / residual — same deferred doc §2 · Soft≠Live |

**Phase 2 Done** when AC-I* / AC-S* / AC-W* accepted and ROADMAP Phase 2 → Done (unauth denied; role ACL live on host). REQ-09/10 Accepted ≠ Phase 2 Done — next **REQ-08** ACL (прогон evidence отложен оператором).

---

## Phase 3 checklist

| Item | Status |
|------|--------|
| REQ-12 Postgres family identity + journals + verified proofs | **Draft** Present — arch-12 Present · PGDUR Soft≠Live · Live Residual |
| REQ-14 Live journals Supabase cutover (import + inject) | **Draft** Present — arch-14 · [`../tasks/backlog-stories/capybara-live-journals-supabase-cutover/`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/) JCUT-01…05 Todo |
| REQ-16 Journal normalized columns + user_id bind + remigration | **Draft** Present — REQ + [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) Soft · SQL/stories Absent |
| PGDUR-01…06 stories | Soft Done Soft≠Live Residual — [`../tasks/backlog-stories/capybara-postgres-family-identity-and-journals/`](../tasks/backlog-stories/capybara-postgres-family-identity-and-journals/) |
| Family / Membership / Invite durable across redeploy | Soft Present · Live Residual (EDGE-08 / PGDUR-05) |
| Verified AddressProof durable (pending challenge ephemeral) | Soft Present Soft≠Live |
| Activity / advance / debt journals Postgres primary | Soft adapters Present · Live NDJSON SoT + PG 0 rows → **REQ-14** |
| Journal columns + `user_id` bind (vs blob payload) | **Absent** → **REQ-16** |
| Legacy journal / NDJSON runtime SoT tails | **Present** in code/manual → honesty close in **REQ-18** (Phase 4 wave; указатель) |
| Operator accept REQ-12/14/16 AC + live redeploy/journal evidence | Pending |

**Phase 3 Done** when AC-P01…P09 and REQ-14 AC-J* and REQ-16 AC-N* accepted and ROADMAP Phase 3 → Done. REQ Draft alone ≠ Done.

---

## Phase 4 checklist

| Item | Status |
|------|--------|
| REQ-13 MCP family tools + thin Skill | **Draft** Present — Soft MCP Soft≠Live · Live Pass Residual |
| REQ-15 MCP Live hardening | **Draft** Present — [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · after REQ-14 · implement Absent |
| REQ-18 Parent SOA + statement MCP + journal tails | **Draft** Present — [`18-parent-soa-statement-wave.md`](18-parent-soa-statement-wave.md) · arch Present Soft≠Live · stories [`../tasks/backlog-stories/capybara-parent-soa-statement-wave/`](../tasks/backlog-stories/capybara-parent-soa-statement-wave/) SOA-01…04 Todo Soft≠Live · wire Absent |
| MCP server Soft on host | **Present** Soft≠Live (`host/mcp/*`) |
| Live MCP confirm/schema/alias Pass | **Absent** → REQ-15 |
| Live MCP tool Pass evidence (full) | **Absent** / partial smoke Residual |
| Parent statement MCP + shared SOA facades | **Absent** → REQ-18 |
| Operator accept REQ-13/15/18 AC | Pending |

**Phase 4 Done** when AC-M01…M10 and REQ-15 AC-H* and REQ-18 AC-S* accepted and ROADMAP Phase 4 → Done. REQ Draft alone ≠ Done. Soft≠Live.
