# Capybara Target State dashboard

> **SSOT:** [`backlog-stories/ROADMAP.md`](backlog-stories/ROADMAP.md) (Target State phases 0–5)  
> **Legacy archive:** [`backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md`](backlog-stories/ROADMAP-archive-2026-10-legacy-68-stories.md)  
> **Story registry (historical + Done):** [`backlog-stories/INDEX.md`](backlog-stories/INDEX.md)  
> **Bullrun tip (CLI waves):** [`bullrun-launch-index.md`](bullrun-launch-index.md)  
> **Updated:** `2026-11-28T09:05:35Z` · **Last change:** REQ-14 JCUT backlog Present — JCUT-01…05 Todo · package `capybara-live-journals-supabase-cutover` · §Now stays REQ-08 ACL

---

## Summary — Target phases

| Phase | Name | Status |
|-------|------|--------|
| 0 | Roles & access contract | **In progress** (ROLE+AUTH+INV+CAT Done; operator accept pending) |
| 1 | Railway host | **Done** (REQ-07 Accepted; HOST-01…03 Done on disk; remote health OK) |
| 2 | Identity runtime | **In progress** (EDGE+WPROOF+SBPORT Done · REQ-09/10 Accepted · REQ-08 ACL residual) |
| 3 | Postgres durability (identity + journals) | **Todo** (REQ-12 Soft≠Live · REQ-14 Draft · PGDUR Soft Done · **JCUT-01…05 Todo**) |
| 4 | MCP + Skill | **Todo** (REQ-13 Draft · arch-13 Present · MCP-01…07 backlog Present) |
| 5 | Family pilot | Todo |

| Metric | Value |
|--------|-------|
| Phases Done | 1 / 6 |
| **Overall progress (Target Path disk)** | Phase 0–3 Soft Done heavy · Phase 2 ACL gate Pending · **Phase 4 MCP 0/7 Todo** — not in §Now until OP shifts |
| Phase 0 REQ | 01…06 Present · INDEX Present |
| Phase 1 REQ | REQ-07 Accepted |
| Phase 2 REQ | REQ-08 Draft · REQ-09/10 **Accepted** |
| Phase 3 REQ | REQ-12 Draft · PGDUR Soft Done Soft≠Live · **REQ-14 Draft · JCUT 5 Todo** |
| Phase 4 REQ | REQ-13 Draft · arch-13 Present · MCP Soft≠Live residual |
| Target Path stories | … + PGDUR Soft Done · **JCUT 5 Todo** · MCP Soft residual |

\*EDGE/WPROOF/PGDUR/MCP disk Soft≠Live; JCUT recount disk-true Todo.

---

## §Now

**REQ-08** live ACL / unauth deny gate — Phase 2 focus. Phase 3 JCUT-01…05 Present (Todo) — not §Now until OP shifts.

---

## Remaining (active Target Path)

| Key | Essence |
|-----|---------|
| REQ-08 ACL | Live unauth deny + role ACL on host (Phase 2 gate) — **§Now** |
| EDGE-10 | Auth clean live proof — draft held |
| JCUT-01…05 | REQ-14 Live journals cutover Todo (not §Now until OP) |
| PGDUR Soft≠Live | Live Residual honesty (01…06 Soft Done — tip no invent Pass) |
| MCP Soft≠Live | Live tool Pass residual (Soft Done on disk — tip no invent Pass) |

---

## By package (Target Path active)

| Package | Stories | Done | Todo | Progress |
|---------|---------|------|------|----------|
| [capybara-family-roles](backlog-stories/capybara-family-roles/) | 4 | 4 | 0 | 100% `████████████` |
| [capybara-dual-auth](backlog-stories/capybara-dual-auth/) | 7 | 7 | 0 | Soft Done incl. AUTH-07 Soft≠Live |
| [capybara-family-invite](backlog-stories/capybara-family-invite/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-capability-catalog](backlog-stories/capybara-capability-catalog/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-railway-host](backlog-stories/capybara-railway-host/) | 3 | 3 | 0 | 100% `████████████` |
| [capybara-identity-http-edge](backlog-stories/capybara-identity-http-edge/) | 13 | 12 | 1 | EDGE-10 held · EDGE-13 Soft Done Soft≠Live |
| [capybara-wallet-address-proof](backlog-stories/capybara-wallet-address-proof/) | 6 | 6 | 0 | 100% `████████████` |
| [capybara-live-supabase-auth-port](backlog-stories/capybara-live-supabase-auth-port/) | 5 | 5 | 0 | 100% `████████████` |
| [capybara-postgres-family-identity-and-journals](backlog-stories/capybara-postgres-family-identity-and-journals/) | 6 | 6 | 0 | Soft Done 01…06 Soft≠Live |
| [capybara-live-journals-supabase-cutover](backlog-stories/capybara-live-journals-supabase-cutover/) | 5 | 0 | 5 | JCUT-01…05 Todo · REQ-14 |
| [capybara-mcp-family-tools-and-skill](backlog-stories/capybara-mcp-family-tools-and-skill/) | 7 | 7 | 0 | Soft Done Soft≠Live residual |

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
| PGDUR-01…06 backlog | Soft Done Soft≠Live Residual |
| REQ-14 Live journals cutover | **Draft** Present · arch-14 Present |
| JCUT-01…05 backlog | Present · **Todo** |
| Import / Live inject / cutover Pass | Absent |
| Operator accept REQ-12/14 AC | Pending |

### Phase 4 checklist

| Block | Status |
|-------|--------|
| REQ-13 MCP family tools + Skill | **Draft** Present |
| Arch-13 tech package | Present |
| Proposal MCP (approved) | Present `2026-11-27T21:27:20Z` |
| MCP-01…07 backlog | Soft Done Soft≠Live Residual |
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
| **EPIC-SCR-CAPY-PGDUR** | Soft Done Soft≠Live | REQ-12 · Phase 3 · 6 stories |
| **EPIC-SCR-CAPY-JCUT** | **Todo** | REQ-14 · Phase 3 cutover · JCUT-01…05 |
| **EPIC-SCR-CAPY-MCP** | Soft Done Soft≠Live Residual | REQ-13 · Phase 4 |
| **Target Phase 2** | **In progress** | next REQ-08 ACL |
| **Target Phase 3** | Soft + JCUT Todo | PGDUR Soft · JCUT Live cutover backlog |
| **Target Phase 4** | Soft≠Live Residual | MCP Soft Present |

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
