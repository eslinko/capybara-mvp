# Capybara Target State dashboard

> **SSOT:** [`backlog-stories/ROADMAP.md`](backlog-stories/ROADMAP.md) (Target State phases 0–5)
> **Legacy archive:** [`backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md`](backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md)
> **Story registry (historical + Done):** [`backlog-stories/INDEX.md`](backlog-stories/INDEX.md)
> **Bullrun tip (CLI waves):** [`bullrun-launch-index.md`](bullrun-launch-index.md)
> **Updated:** `2026-12-08T13:45:00Z` · **Last change:** Residual process-ready Soft≠Live — [`residual-live-pass-queue.md`](residual-live-pass-queue.md) Soft≠Live · EDGE-08 Verified durability Soft≠Live · tip pkg-000129 / Next JNORM-08 Soft≠Live · §Now stays REQ-08 ACL Soft≠Live

---

## Summary — Target phases

| Phase | Name | Status |
|-------|------|--------|
| 0 | Roles & access contract | **In progress** (ROLE+AUTH+INV+CAT Done; operator accept pending) |
| 1 | Railway host | **Done** (REQ-07 Accepted; HOST-01…03 Done on disk; remote health OK) |
| 2 | Identity runtime | **In progress** (EDGE+WPROOF+SBPORT Done · REQ-09/10 Accepted · REQ-08 ACL residual) |
| 3 | Postgres durability (identity + journals) | **Todo** (REQ-12 Draft · REQ-14 JCUT Soft≠Live · REQ-16 Draft · JNORM-01…07 Done Soft≠Live · JNORM-08…13 Todo Soft≠Live · tip pkg-000129) |
| 4 | MCP + Skill | **Todo** (REQ-13 MCP · REQ-15 MHARD · gaps Todo) |
| 5 | Family pilot | Todo |

| Metric | Value |
|--------|-------|
| Phases Done | 1 / 6 |
| **Overall progress (Target Path disk)** | Phase 0–1 heavy Done · Phase 2 ACL gate Pending · Phase 3 PGDUR/JCUT Soft≠Live + JNORM 01–07 Done Soft≠Live / 08…13 Todo Soft≠Live (Next JNORM-08 · tip pkg-000129) · Phase 4 MCP/MHARD Soft≠Live residual — not §Now until OP shifts |
| Phase 0 REQ | 01…06 Present · INDEX Present |
| Phase 1 REQ | REQ-07 Accepted |
| Phase 2 REQ | REQ-08 Draft · REQ-09/10 **Accepted** |
| Phase 3 REQ | REQ-12 Draft · PGDUR Done Soft≠Live · REQ-14 JCUT Soft≠Live · REQ-16 Draft · JNORM-01…07 Done Soft≠Live · JNORM-08…13 Todo Soft≠Live |
| Phase 4 REQ | REQ-13 MCP · REQ-15 MHARD · Soft≠Live residual |
| Target Path stories | … + PGDUR Done Soft≠Live · JCUT Soft≠Live · JNORM-01…07 Done Soft≠Live · JNORM-08…13 Todo Soft≠Live · MCP/MHARD residual |

*EDGE/WPROOF/PGDUR/JCUT/MCP/MHARD disk Soft≠Live; JNORM 01…07 Done Soft≠Live · 08…13 Todo Soft≠Live (tip pkg-000129).

---

## §Now

**REQ-08** live ACL / unauth deny gate — Phase 2 focus.
Phase 3 JNORM (08…13 Todo Soft≠Live · 05 Done Soft≠Live with Live Pass residual) and Phase 4 MCP gaps — **not §Now** until OP shifts.

---

## Remaining (active Target Path) Soft≠Live

| Key | Essence Soft≠Live |
|-----|-------------------|
| REQ-08 ACL | Live ACL Soft≠Live — **§Now Soft≠Live** |
| EDGE-10 | Auth clean Live Soft≠Live — **Todo Soft≠Live** · Residual queue #1 Soft≠Live |
| JNORM-08…13 | **Todo Soft≠Live** · tip Next **JNORM-08 Soft≠Live** |
| JCUT-06 | **Todo Soft≠Live** · pagination Present Soft≠Live · Confirm Soft≠Live |
| MCP-08…11 / MHARD-05 | **Todo Soft≠Live** · tip no invent Pass Soft≠Live |
| DOC-05 | INDEX/dashboard sync Soft≠Live — **Todo Soft≠Live** |
| CAPY-13 | Postgres+RPC snapshot Soft≠Live — **Todo Soft≠Live** · soft JNORM-11 Soft≠Live |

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
| [capybara-live-journals-supabase-cutover](backlog-stories/capybara-live-journals-supabase-cutover/) | 6 | 4 + 1 Residual | 1 | JCUT Soft≠Live · JCUT-06 Todo · REQ-14 |
| [capybara-journal-normalize-user-bind-remigration](backlog-stories/capybara-journal-normalize-user-bind-remigration/) | 13 | 7 Done Soft≠Live | 6 | JNORM-01…07 Done Soft≠Live · JNORM-08…13 Todo Soft≠Live · gap children view Soft≠Live · REQ-16 |
| [capybara-mcp-family-tools-and-skill](backlog-stories/capybara-mcp-family-tools-and-skill/) | 11 | 7 | 4 | Done Soft≠Live · MCP-08…11 Todo |
| [capybara-mcp-live-hardening](backlog-stories/capybara-mcp-live-hardening/) | 5 | 3 + 1 Residual | 1 | MHARD Soft≠Live · MHARD-05 Todo · REQ-15 |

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
| REQ-10 Wallet proof client | **Accepted** · arch-10 Present · WPROOF Done |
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
| JCUT-01…06 backlog | Done / Residual / JCUT-06 Todo |
| REQ-16 journal normalize + user_id remigrate | **Draft** Present · arch-16 Present |
| JNORM-01…07 backlog | 01…07 **Done Soft≠Live** (Live Pass / evidence path Absent Soft≠Live residual on 05) |
| JNORM-08…13 backlog | Present Soft≠Live · **Todo Soft≠Live** (G-MAP…G-PROC children view Soft≠Live) |
| Import / Live inject / cutover Pass | residual / Live Pass Absent · remigrate apply Soft≠Live Present Soft≠Live |
| Operator accept REQ-12/14/16 AC | Pending |

### Phase 4 checklist

| Block | Status |
|-------|--------|
| REQ-13 MCP family tools + Skill | **Draft** Present |
| Arch-13 tech package | Present |
| Proposal MCP (approved) | Present `2026-11-27T21:27:20Z` |
| MCP-01…07 backlog | Done Soft≠Live Residual |
| MCP Live Pass (full) | Residual → REQ-15 |
| Operator accept REQ-13 AC | Pending |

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
| **EPIC-SCR-CAPY-WPROOF** | Done | REQ-10 Accepted |
| **EPIC-SCR-CAPY-SBPORT** | **Done** | REQ-09 Accepted `2026-11-25` |
| **EPIC-SCR-CAPY-PGDUR** | Done Soft≠Live | REQ-12 · Phase 3 · 6 stories |
| **EPIC-SCR-CAPY-JCUT** | Soft≠Live Residual | REQ-14 · Phase 3 cutover |
| **EPIC-SCR-CAPY-JNORM** | Active Soft≠Live | REQ-16 · Phase 3 · JNORM-01…07 Done Soft≠Live · 08…13 Todo Soft≠Live · tip pkg-000129 |
| **EPIC-SCR-CAPY-MCP** | Done Soft≠Live Residual | REQ-13 · Phase 4 · gaps Todo |
| **EPIC-SCR-CAPY-MHARD** | Soft≠Live Residual | REQ-15 · Phase 4 wire |
| **Target Phase 2** | **In progress** | next REQ-08 ACL |
| **Target Phase 3** | + JNORM Active Soft≠Live | PGDUR · JCUT · JNORM 08…13 Todo Soft≠Live |
| **Target Phase 4** | Soft≠Live Residual | MCP/MHARD Present |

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
