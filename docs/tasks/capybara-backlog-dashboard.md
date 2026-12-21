# Capybara Target State dashboard

> **SSOT:** [`backlog-stories/ROADMAP.md`](backlog-stories/ROADMAP.md) (Target State phases 0–5)
> **Legacy archive:** [`backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md`](backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md)
> **Story registry (historical + Done):** [`backlog-stories/INDEX.md`](backlog-stories/INDEX.md)
> **Bullrun tip (CLI waves):** [`bullrun-launch-index.md`](bullrun-launch-index.md)
> **Updated:** `2026-12-21T14:05:19Z` · **Last change:** recount **MHARD-16** Product Done Soft≠Live · P7 r1 OPEN **0** · P8 `ba7b8ef` `cfe6d23` · tip **pkg-000223** · §Now остаётся REQ-08 ACL · **≠** lifecycle DONE · ≠ Live Pass / REQ-15 Accept

---

## Summary — Target phases

| Phase | Name | Status |
|-------|------|--------|
| 0 | Roles & access contract | **In progress** (ROLE+AUTH+INV+CAT Done; operator accept pending) |
| 1 | Railway host | **Done** (REQ-07 Accepted; HOST-01…03 Done on disk; remote health OK) |
| 2 | Identity runtime | **In progress** (EDGE+SBPORT Done · WPROOF-01…10 Done Soft≠Live · WPROOF-11 Open local Connector URL · REQ-09/10 Accepted · REQ-08 ACL residual) |
| 3 | Postgres durability (identity + journals) | **Todo** (REQ-12 Draft · REQ-14 JCUT Soft≠Live · REQ-16 Draft · JNORM-01…13 Done Soft≠Live · tip pkg-000135 Soft≠Live · Live residual Soft≠Live) |
| 4 | MCP + Skill | **Residual** (MCP-01…11 Done Soft≠Live · MHARD-05…11 Product Done Soft≠Live · MHARD-12 Execute BLOCKED · MHARD-13 BLOCKED overall · MHARD-14·15·16 Product Done Soft≠Live · открыты MCP-07 и MHARD-04 · REQ-18 SOA Soft≠Live · REQ-19 SOA-05…09 Soft≠Live · REQ-20 SOA-10…14 Soft≠Live · REQ-21 SOA-15…21 Product Done Soft≠Live · Live Pass Absent) |
| 5 | Family pilot | Todo |

| Metric | Value |
|--------|-------|
| Phases Done | 1 / 6 |
| **Overall progress (Target Path disk)** | Phase 0–1 heavy Done · Phase 2 ACL gate Pending · Phase 3 PGDUR/JCUT Soft≠Live + JNORM 01–13 Done Soft≠Live (tip pkg-000135 Soft≠Live · Live remigrate/view/DROP residual Soft≠Live) · Phase 4 MCP/MHARD Soft≠Live residual — not §Now until OP shifts |
| Phase 0 REQ | 01…06 Present · INDEX Present |
| Phase 1 REQ | REQ-07 Accepted |
| Phase 2 REQ | REQ-08 Draft · REQ-09/10 **Accepted** |
| Phase 3 REQ | REQ-12 Draft · PGDUR Done Soft≠Live · REQ-14 JCUT Soft≠Live · REQ-16 Draft · JNORM-01…13 Done Soft≠Live · tip pkg-000135 Soft≠Live |
| Phase 4 REQ | REQ-13 MCP · REQ-15 MHARD · REQ-18 SOA Soft≠Live · REQ-19 money SOA Soft≠Live · REQ-20 domain merge Draft Soft≠Live · REQ-21 hygiene Draft Soft≠Live · Soft≠Live residual |
| Target Path stories | … + PGDUR Done Soft≠Live · JCUT Soft≠Live · JNORM-01…13 Done Soft≠Live · tip pkg-000135 Soft≠Live · MCP/MHARD residual |

*EDGE/WPROOF/PGDUR/JCUT/MCP/MHARD disk Soft≠Live; JNORM 01…13 Done Soft≠Live (tip pkg-000135 Soft≠Live · Live Pass Absent Soft≠Live).

---

## §Now

**REQ-08** live ACL / unauth deny gate — Phase 2 focus.
Phase 3 JNORM Soft Done Soft≠Live (01…13 · tip pkg-000135 Soft≠Live · Live remigrate/view/DROP residual Soft≠Live) · LPOST-15 / MHARD-15 / MHARD-16 Product Done Soft≠Live — **not §Now** · JCUT-06 Confirm Soft≠Live · Phase 4 MCP-01…11 Done Soft≠Live, открытый остаток MCP-07 и MHARD-04 · REQ-18 SOA Soft≠Live · REQ-19 SOA-05…09 Soft≠Live · REQ-20 SOA Soft≠Live · REQ-21 SOA-15…21 Product Done Soft≠Live — **not §Now** until OP shifts.

---

## Remaining (active Target Path) Soft≠Live

| Key | Essence Soft≠Live |
|-----|-------------------|
| REQ-08 ACL | Live ACL Soft≠Live — **§Now Soft≠Live** |
| EDGE-10 | Auth clean Live Soft≠Live — **Todo Soft≠Live** · Residual queue #1 Soft≠Live |
| JNORM-14…18 | **Todo Soft≠Live** · payload retire Soft≠Live · JNORM-18 attr rows Soft≠Live · plan Soft≠Live Present Soft≠Live |
| LPOST-01…06 | LPOST-01…05 Done Soft≠Live · LPOST-06 **Todo** · REQ-17 Draft · `v_child_ledger_columns` · LPOST-15 Product Done Soft≠Live · ≠ REQ-17 Accept |
| DOC-05 | INDEX/dashboard sync Soft≠Live — **Todo Soft≠Live** |
| CAPY-13 | Postgres+RPC snapshot Soft≠Live — **Todo Soft≠Live** · soft JNORM-11 Soft≠Live |
| SOA-01…04 | Parent SOA + `statement.report` + tails Soft≠Live — Soft Done Soft≠Live (disk recount vs package INDEX may desync) · REQ-18 · **not §Now** |
| SOA-05…09 | Money/debt/advance → shared SOA Soft≠Live — REQ-19 · **not §Now** |
| SOA-10…14 | Domain merge (не wrap) Soft≠Live — Product Done Soft≠Live (package INDEX recount `2026-12-14T12:44:14Z`) · REQ-20 Draft Soft≠Live · **not §Now** |
| SOA-15…21 | SOA domain hygiene Soft≠Live — **Product Done Soft≠Live** · REQ-21 Draft · ≠ Accept/Live · **not §Now** |
| WPROOF-11 | Local `:18080` launch → Connector `http://127.0.0.1:8080/` Soft≠Live — **Open** · materialize only · tip WPROOF-10 no flip · **not §Now** |

**Not Remaining Soft≠Live:** CORE/SRV/UI/DATA Express·Mongo·SPA · DOC-01/03/04 — **⛔ Cancelled Soft≠Live**.

## Residual queue (process-ready Soft≠Live)

**SSOT:** [`residual-live-pass-queue.md`](residual-live-pass-queue.md) Soft≠Live · ≠ invent Live Pass Soft≠Live · tip ≠ Residual Soft≠Live

| Order Soft≠Live | Key Soft≠Live | State Soft≠Live |
|-----------------|---------------|----------------|
| 1 | EDGE-10 Soft≠Live | Todo Soft≠Live · process-ready Soft≠Live |
| 2 | PGDUR-05 Soft≠Live | Residual Soft≠Live · process-ready Soft≠Live |
| 3 | EDGE-08 Soft≠Live | Residual Soft≠Live · process-ready Soft≠Live |
| 4 | EDGE-09 Soft≠Live | Residual Soft≠Live · process-ready Soft≠Live · REQ-08 Soft≠Live |
| 5 | JCUT-05 Soft≠Live | Residual Soft≠Live · process-ready Soft≠Live |
| 6 | MCP-07 Soft≠Live | Done Soft≠Live · Residual Soft≠Live · process-ready Soft≠Live |
| 7 | MHARD-04 Soft≠Live | Residual Soft≠Live · process-ready Soft≠Live · current MCP Live owner Soft≠Live |

---

## By package (Target Path active)

| Package | Stories | Done | Todo | Progress |
|---------|---------|------|------|----------|
| [capybara-family-roles](backlog-stories/capybara-family-roles/) | 4 | 4 | 0 | 100% `████████████` |
| [capybara-dual-auth](backlog-stories/capybara-dual-auth/) | 7 | 7 | 0 | Done incl. AUTH-07 Soft≠Live |
| [capybara-family-invite](backlog-stories/capybara-family-invite/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-capability-catalog](backlog-stories/capybara-capability-catalog/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-railway-host](backlog-stories/capybara-railway-host/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-identity-http-edge](backlog-stories/capybara-identity-http-edge/) | 13 | 12 | 1 | EDGE-10 held · EDGE-11…13 Done Soft≠Live |
| [capybara-wallet-address-proof](backlog-stories/capybara-wallet-address-proof/) | 10 | 10 | 0 | 01…10 Done Soft≠Live |
| [capybara-live-supabase-auth-port](backlog-stories/capybara-live-supabase-auth-port/) | 5 | 5 | 0 | 100% `████████████` |
| [capybara-postgres-family-identity-and-journals](backlog-stories/capybara-postgres-family-identity-and-journals/) | 6 | 6 | 0 | Done 01…06 Soft≠Live |
| [capybara-live-journals-supabase-cutover](backlog-stories/capybara-live-journals-supabase-cutover/) | 6 | 5 + 1 Residual | 0 | JCUT Soft≠Live · JCUT-06 Done · REQ-14 Soft≠Live |
| [capybara-journal-normalize-user-bind-remigration](backlog-stories/capybara-journal-normalize-user-bind-remigration/) | 18 | 13 Done Soft≠Live | 5 | JNORM-01…13 Done Soft≠Live · JNORM-14…18 Todo Soft≠Live · tip pkg-000135 Soft≠Live · REQ-16 Draft Soft≠Live |
| [capybara-ledger-postings-and-documents](backlog-stories/capybara-ledger-postings-and-documents/) | 15 | LPOST-01…05 Done · LPOST-07…09/11…15 follow-on Soft≠Live | LPOST-06 Todo · LPOST-10 Todo | package INDEX Soft≠Live · REQ-17 Draft · LPOST-14 Done · LPOST-15 Product Done |
| [capybara-mcp-family-tools-and-skill](backlog-stories/capybara-mcp-family-tools-and-skill/) | 11 | 11 | 0 | Done Soft≠Live · MCP-01…11 Done · queue exhausted Soft≠Live |
| [capybara-mcp-live-hardening](backlog-stories/capybara-mcp-live-hardening/) | 16 | MHARD-01…03,05…11,14,15,16 Product Done Soft≠Live · MHARD-04 Residual | MHARD-12 BLOCKED · MHARD-13 BLOCKED | REQ-15 Draft · tip **pkg-000223** · tip no flip MHARD-12/13 |
| [capybara-parent-soa-statement-wave](backlog-stories/capybara-parent-soa-statement-wave/) | 4 | 0 | 4 | SOA-01…04 package INDEX Todo Soft≠Live · REQ-18 · `░░░░░░░░░░░░` |
| [capybara-parent-money-journal-soa-strangler](backlog-stories/capybara-parent-money-journal-soa-strangler/) | 5 | 0 | 5 | SOA-05…09 Todo Soft≠Live · REQ-19 · `░░░░░░░░░░░░` |
| [capybara-parent-soa-domain-merge](backlog-stories/capybara-parent-soa-domain-merge/) | 5 | 5 Soft Done Soft≠Live | 0 | SOA-10…14 Product Done Soft≠Live · REQ-20 Draft Soft≠Live · ≠ Accept/Live |
| [capybara-parent-soa-domain-hygiene](backlog-stories/capybara-parent-soa-domain-hygiene/) | 8 | 8 Product Done Soft≠Live | 0 | SOA-15…22 Product Done Soft≠Live (unit) · **SOA-22** P7 PASS OPEN **0** · REQ-21 Draft · ≠ Accept/Live · ≠ lifecycle DONE |

---

## Phase 0 checklist

| Block | Status |
|-------|--------|
| REQ-03…06 + INDEX | Present |
| ROLE-01…04 backlog | Present · Done |
| AUTH-01…04 backlog | Present · Done |
| INV-01…03 backlog | Present · Done |
| CAT-01…03 backlog | Present · Done |
| Operator accept REQ AC | Pending |
| Arch-03 / 04 / 05 / 06 tech packages | Present |

## Phase 1 checklist

| Block | Status |
|-------|--------|
| REQ-07 Railway family host | Accepted |
| Arch-07 tech package | Present |
| HOST-01…03 backlog | Present · Done |
| Remote health OK | Present (`capybara-mvp.up.railway.app/health`) |
| Operator accept REQ-07 AC | Accepted |

## Phase 2 checklist

| Block | Status |
|-------|--------|
| REQ-08 Identity HTTP edge | Present · arch-08 Present · EDGE Done · **live ACL residual** |
| REQ-09 Live Supabase Auth port | **Accepted** · SBPORT-01…05 Done · Pass evidence Present |
| REQ-10 Wallet proof client | **Accepted** · arch-10 Present · WPROOF-01…10 Done Soft≠Live · WPROOF-11 Open |
| EDGE-01…06 backlog | Present · Done |
| WPROOF-01…06 backlog | Present · Done |
| SBPORT-01…05 backlog | Present · Done |
| Live unauth deny + role ACL | Pending (REQ-08) |
| Operator accept REQ-08…10 AC | REQ-09/10 Accepted · REQ-08 Pending |

## Phase 3 checklist

| Block | Status |
|-------|--------|
| REQ-12 Postgres identity + journals + verified proofs | **Draft** Present · Soft≠Live |
| Arch-12 tech package | Present |
| PGDUR-01…06 backlog | Done Soft≠Live Residual |
| REQ-14 Live journals cutover | **Draft** Present · arch-14 Present · JCUT Soft≠Live |
| JCUT-01…06 backlog | Done Soft≠Live / JCUT-05 Residual · Live Pass OOS |
| REQ-16 journal normalize + user_id remigrate | **Draft** Present · arch-16 Present |
| REQ-17 postings and documents | **Draft** Present · arch-17 Present · LPOST-01…05 Done Soft≠Live · LPOST-06 Todo · **LPOST-14** Done Soft≠Live · **LPOST-15** Product Done Soft≠Live · **7** tests · §Now не сдвинут |
| JNORM-01…07 backlog | 01…07 **Done Soft≠Live** (Live Pass / evidence path Absent Soft≠Live residual on 05) |
| JNORM-08…13 backlog | 08…13 **Done Soft≠Live** · tip pkg-000135 Soft≠Live · Live remigrate/view/DROP Pass Absent Soft≠Live |
| Import / Live inject / cutover Pass | residual / Live Pass Absent · remigrate apply Soft≠Live Present Soft≠Live |
| Operator accept REQ-12/14/16 AC | Pending |

### Phase 4 checklist

| Block | Status |
|-------|--------|
| REQ-13 MCP family tools + Skill | **Draft** Present |
| Arch-13 tech package | Present |
| Proposal MCP (approved) | Present `2026-11-27T21:27:20Z` |
| MCP-01…11 backlog | Done Soft≠Live · OPEN TASKED empty · MCP-07 Residual |
| MCP-08…11 gap docs | Done Soft≠Live · G-AUTH-01, G-BAL-01, G-LEDGER-01, G-PAY-01 закрыты как документы |
| MHARD-05 | Done Soft≠Live · P3 `2026-12-08T17:34:42Z` |
| MHARD-06…09 | Product Done Soft≠Live · bake/fail-soft/checklist/orphan docs · ≠ lifecycle DONE |
| MHARD-10·11 | Product Done Soft≠Live · P8 trail on disk |
| MHARD-12 | Execute **BLOCKED** Soft≠Live · historical E24 residual @ `2026-12-19T13:39:15Z` · later MHARD-15 matrix E24 **pass** @ `2026-12-21T11:14:31Z` · Status not flipped · matrix **43/43** · SoT drift `posting=61→84` post-mutator @ VAL · **pkg-000204** · [reentry audit](../analysis/audit-STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute-reentry-2026-12-19.md) |
| MHARD-13 | **BLOCKED** overall · AC execute pass · LPOST archive inventory P6 `2026-12-19T13:57:35Z` · F-HYG-01 operator · **pkg-000205** |
| LPOST-14 | **Done Soft≠Live** · P7 PASS · P8 trail · gate PASS unit · OPEN **0** · feeds MHARD-14 · **≠** §Now / Live Pass |
| MHARD-14 | **Product Done Soft≠Live** · P7 r2 PASS · P8 `becc304` `ac01f69` `f5539c9` · gate PASS execute · OPEN **0** · MHARD-12/13 stay BLOCKED · **≠** §Now / Live Pass |
| LPOST-15 | **Product Done Soft≠Live** · P6/P7 gap closed Soft≠Live · gate PASS unit · **pkg-000213** · **7** tests · OPEN **0** · feeds MHARD-15 · **≠** lifecycle DONE · **≠** §Now / Live Pass / REQ-17 Accept |
| MHARD-15 | **Product Done Soft≠Live** · P7 r2 PASS · OPEN **0** · P6 matrix `2026-12-21T11:14:31Z` · P8 `e5831da` `a2c3e59` `e9d622b` · **pkg-000215** · MHARD-12/13 stay BLOCKED · **≠** lifecycle DONE · **≠** §Now / Live Pass / REQ-15 Accept |
| MHARD-16 | **Product Done Soft≠Live** · P7 r1 PASS · OPEN **0** · P3 continuation `2026-12-21T13:49:30Z` · P8 `ba7b8ef` `cfe6d23` · evidence Present · gate PASS · **pkg-000223** · **pkg-000224** none · MHARD-12/13 stay BLOCKED · **≠** lifecycle DONE · **≠** §Now / Live Pass / REQ-15 Accept |
| MCP Live Pass (full) | Residual · владелец MHARD-04 · `live-mcp-hardening-pass-result.md` отсутствует |
| Operator accept REQ-13 AC | Pending |
| REQ-20 domain merge | **Draft** Present · arch-20 Present · SOA-10…14 Soft≠Live · Soft wire |
| REQ-21 SOA domain hygiene | **Draft** Present · arch-21 Present Soft≠Live · SOA-15…21 Product Done Soft≠Live · gap Soft · ≠ Accept/Live |

### Deferred beyond Phase 0

Address rebind / recovery · Phase 5 pilot · deep Skill sibling REQ.

---

## Epic status (Target Path)

| Epic | Status | Notes |
|------|--------|-------|
| **EPIC-SCR-CAPY-ROLE** | Done | Phase 0 |
| **EPIC-SCR-CAPY-AUTH** | Done | Phase 0 |
| **EPIC-SCR-CAPY-INV** | Done | Phase 0 |
| **EPIC-SCR-CAPY-CAT** | Done | Phase 0 |
| **EPIC-SCR-CAPY-HOST** | Done | Phase 1 |
| **EPIC-SCR-CAPY-EDGE** | Done | Phase 2 disk · ACL gate residual |
| **EPIC-SCR-CAPY-WPROOF** | In Progress | REQ-10 Accepted · WPROOF-01…10 Done Soft≠Live · WPROOF-11 Open materialize |
| **EPIC-SCR-CAPY-SBPORT** | **Done** | REQ-09 Accepted `2026-11-25` |
| **EPIC-SCR-CAPY-PGDUR** | Done Soft≠Live | REQ-12 · Phase 3 · 6 stories |
| **EPIC-SCR-CAPY-JCUT** | Soft≠Live Residual | REQ-14 · Phase 3 cutover |
| **EPIC-SCR-CAPY-JNORM** | Active Soft≠Live | REQ-16 · Phase 3 · JNORM-01…13 Done Soft≠Live · JNORM-14…18 Todo Soft≠Live · tip pkg-000135 Soft≠Live · Live residual Soft≠Live |
| **EPIC-SCR-CAPY-LPOST** | Soft≠Live Residual | REQ-17 · Phase 3 · LPOST-01…05 Done Soft≠Live · LPOST-06 Todo · **LPOST-15** Product Done Soft≠Live · **7** tests · **LPOST-14** Done Soft≠Live · §Now не сдвинут |
| **EPIC-SCR-CAPY-MCP** | Done Soft≠Live Residual | REQ-13 · Phase 4 · MCP-01…11 Done · открыт residual MCP-07 |
| **EPIC-SCR-CAPY-MHARD** | Soft≠Live Residual | REQ-15 · Phase 4 · MHARD-12 BLOCKED Soft≠Live (historical E24; later E24 pass; Status not flipped) · MHARD-13 BLOCKED overall · MHARD-14 Product Done Soft≠Live · **MHARD-15** Product Done Soft≠Live P8 `e5831da` `a2c3e59` `e9d622b` · **MHARD-16** Product Done Soft≠Live P7 OPEN **0** P8 `ba7b8ef` `cfe6d23` · tip **pkg-000223** · MHARD-04 Residual owner |
| **Target Phase 2** | **In progress** | next REQ-08 ACL |
| **Target Phase 3** | Soft≠Live Residual | PGDUR · JCUT Soft≠Live · JNORM Soft Done Soft≠Live (tip pkg-000135) · Live remigrate/view/DROP residual Soft≠Live |
| **EPIC-SCR-CAPY-DMRG** | Soft Done Soft≠Live Residual | REQ-20 Draft Soft≠Live · SOA-10…14 Product Done Soft≠Live · ≠ Accept/Live |
| **EPIC-SCR-CAPY-DEBT** | Product Done Soft≠Live (tip) | REQ-01 Draft · Phase J · DEBT-01…09 Done · **DEBT-10** Product Done Soft≠Live (unit) · **4** mocha · tip **pkg-000220** · gap OPEN **0** · ≠ Accept/Live · §Now REQ-08 |
| **EPIC-SCR-CAPY-HYGN** | Product Done Soft≠Live | REQ-21 · Phase 4 · SOA-15…22 Product Done Soft≠Live (unit) · **SOA-22** P7 OPEN **0** · tip **pkg-000218** · ≠ Accept/Live · §Now REQ-08 |
| **Target Phase 4** | Soft≠Live Residual | MCP/MHARD Present · hygiene Soft Done Soft≠Live · Live Pass Absent |

## Mermaid — PGDUR package Meta

```mermaid
flowchart LR
  P01[PGDUR-01] --> P02[PGDUR-02]
  P01 --> P03[PGDUR-03]
  P01 --> P04[PGDUR-04]
  P02 --> P05[PGDUR-05]
  P03 --> P05
  P04 --> P05
```
