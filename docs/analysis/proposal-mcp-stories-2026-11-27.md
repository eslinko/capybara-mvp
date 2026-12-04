# Proposal: MCP stories (REQ-13) — OP approve → materialize

**Дата:** `2026-11-27T21:27:20Z`  
**Статус:** **Approved + Materialized** (OP locks 1–3 + «запиши») · package Present  
**Guide:** [`../../../docs/methodology/Zeya888-builder-queue/guides/high-invent-risk-story-intake.md`](../../../docs/methodology/Zeya888-builder-queue/guides/high-invent-risk-story-intake.md)  
**Package:** [`../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/) (**new**)  
**Epic key:** `EPIC-SCR-CAPY-MCP`  
**Story prefix:** `STORY-SCR-CAPY-MCP-*`  
**Inputs:** REQ-13 [`../requirements/13-mcp-family-tools-and-skill.md`](../requirements/13-mcp-family-tools-and-skill.md) · arch [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) · interview [`zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md`](./zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md)

---

## OP locks (clarifying answers `2026-11-27`)

| # | Topic | Lock |
|---|-------|------|
| 1 | MCP enable env | **`CAPY_MCP_ENABLED=1`** (absent/false → fail-closed, MCP surface not mounted) |
| 2 | MCP HTTP path | **`/mcp`** |
| 3 | `confirm_token` store | **RAM TTL** (ephemeral; wipe on redeploy OK — same class as Bearer) · deepen pick **TTL 300s** |

---

## 1. Обоснование нарезки

| Story | Why separate |
|-------|----------------|
| **MCP-01** Compose + `/mcp` + enable + packaging | Isolates C1–C3 (transport, fail-closed, Git≠image) |
| **MCP-02** DualAuth→RoleGate | Isolates C4–C7 auth invent-risk |
| **MCP-03** Tools 0–4 + wrap + non-tools 51/52 | Isolates C8–C9 catalog money/discovery |
| **MCP-04** Debt/advance + journals | Isolates C10 / AC-M10 |
| **MCP-05** Confirm token + CAPY_MODE | Isolates C11–C12 one-shot token invent-risk |
| **MCP-06** Thin Skill + Bearer | Isolates C13–C14 keys/client |
| **MCP-07** Live honesty | Isolates C15 / AC-M09 Soft≠Live |

**Depends order:** `01 → 02 → (03 ∥ 06) → 04 → 05 → 07` (05 after money tools; 04 after 03).

---

## 2. Proposed stories (one-liners)

| Key | Title | Depends | Primary AC |
|-----|-------|---------|------------|
| MCP-01 | Host MCP compose HTTP/SSE `/mcp` + `CAPY_MCP_ENABLED` + image deps | — | C1–C3 |
| MCP-02 | DualAuth→CatalogAlias→RoleGate; unauth deny; parent-only | MCP-01 | AC-M02 M03 M05 M08 |
| MCP-03 | Tools 0–4 via router wrap; 51/52 not tools | MCP-02 | AC-M01 partial · M04 |
| MCP-04 | Debt + advance tools + journal side-effects | MCP-03 | AC-M01 rest · M10 |
| MCP-05 | `CAPY_MODE` + two-phase confirm_token (RAM TTL) | MCP-03 | AC-M06 |
| MCP-06 | Thin Skill + Bearer secret; keys never | MCP-02 | AC-M07 M08 |
| MCP-07 | Live tool Pass evidence honesty Soft≠Live | MCP-01…06 Soft | AC-M09 |

**Skills:** all `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`).

---

## 3. Coverage matrix

| Id | Owner story | Arch lock | Verification |
|----|-------------|-----------|--------------|
| C1 in-process MCP + HTTP/SSE `/mcp` | MCP-01 | arch-13/01 · 00 · OP lock `/mcp` | unit host compose |
| C2 `CAPY_MCP_ENABLED` fail-closed | MCP-01 | arch-13/03 · OP lock env | unit |
| C3 MCP SDK in same Railway image | MCP-01 | arch-13/03 packaging | packaging Soft |
| C4 unauth tool deny | MCP-02 | arch-13/01 · REQ §4 | unit |
| C5 DualAuth→Alias→RoleGate parent | MCP-02 | arch-13/00 · REQ §4 | unit Soft; Live→MCP-07 |
| C6 chat text ≠ privilege | MCP-02 | REQ AC-M08 | unit / negative |
| C7 child tools Absent | MCP-02 | REQ AC-M05 · §8 | unit list assert |
| C8 51/52 not registered | MCP-03 | REQ AC-M04 · arch-13/02 | unit |
| C9 tools 0–4 → actionInvoker (isolated env / Action ctor; **not** bare `router.route`) | MCP-03 | arch-13/02 · REQ §5 · deepen | unit Soft |
| C10 debt/advance + journals | MCP-04 | REQ §3.3–3.4 · AC-M10 | unit Soft |
| C11 mock default no live funds | MCP-05 | REQ AC-M06 · arch-13/02 | unit |
| C12 two-phase confirm_token RAM TTL **300s** | MCP-05 | arch-13/02 · OP lock RAM · deepen | unit Soft |
| C13 Skill no private keys | MCP-06 | REQ AC-M07 · arch-13/03 | pack assert |
| C14 Bearer out-of-band | MCP-06 | arch-13/03 DP5 | manual Soft |
| C15 unit≠Done / live evidence | MCP-07 | REQ AC-M09 · arch-13/03 | live residual honesty |
| AC-M01 | MCP-03+04 | REQ §3 · arch-13/02 | Soft + Live 07 |
| AC-M02…M05 M08 | MCP-02 (+03 for M04) | REQ §4 · arch-13/01 | unit Soft |
| AC-M06 | MCP-05 | arch-13/02 | unit Soft |
| AC-M07 | MCP-06 | arch-13/03 | pack review |
| AC-M09 | MCP-07 | arch-13/03 | live / residual |
| AC-M10 | MCP-04 | REQ §6 · PGDUR Soft | unit Soft |

Owner story alone is **insufficient** — matrix rows required (guide §3).

---

## 4. Package resolve

| Decision | Path | Why |
|----------|------|-----|
| **new** | `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/` | No MCP package; not reuse EDGE/HOST/SRV |

---

## 5. Explicit non-claims / OOS

Child MCP tools · Miguel · 51/52 as tools · Express family CRUD · invent REQ-08/12 Accept · deep Skill store sibling REQ · P3/code in this proposal wave.

---

## 6. Method notes

- Inputs (REQ/stories) ≠ target tech arch ≠ new work items until this approve.  
- Git ownership ≠ image packaging (MCP-01).  
- Recommendation advisory; OP decided locks 1–3 + materialize.

## 7. Deepen follow-up (`2026-11-27`)

Stories MCP-01…07 gained **Technical solution** + **Technical subtasks** (docs only; no code). Extra locks: `actionInvoker` (isolated env / Action ctor; avoid `process.env` races + `TTY_REQUIRED`); confirm TTL **300s**; Skill path `docs/manuals/mcp-thin-skill/`.
