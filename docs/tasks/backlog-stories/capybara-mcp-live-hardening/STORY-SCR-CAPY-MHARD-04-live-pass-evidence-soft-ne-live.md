# STORY-SCR-CAPY-MHARD-04 — Live MCP hardening Pass evidence Soft≠Live

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · **current MCP Live residual owner Soft≠Live** · tip pkg-000121 Soft≠Live · P4 OPEN invent=0 Soft≠Live
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) FR-H06 · AC-H07…H09 · H6/H8
- **Architecture:** [`../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) (Q7–Q9 · U3)
- **Siblings:** MHARD-01…03
- **Depends:** soft MHARD-01…03 · soft JCUT-05 / REQ-14 Accept (for AC-H07 journal SoT)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:23:25Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; evidence Absent until Pass
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live/`](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live/) · pkg-000121 · Closed Residual `2026-11-29T13:34:42Z` · KEEP source · !=Live

## Scope
- Operator Live evidence: `family.check` + `debt.summary` with `result` + one mutating Phase A→B Pass.
- Evidence target name (U3): `docs/manuals/evidence/live-mcp-hardening-pass-result.md` — **Absent until Pass** (name ≠ create in -only Done).
- AC-H07: after REQ-14/JCUT — MCP journal read/write uses Postgres primary (consume JCUT; **не** re-implement inject).
- Bearer wipe honesty (H8 residual) documented in checklist/evidence.
- AC-H09: Soft units / REQ text alone ≠ Phase 4 Done / REQ-13 Accepted.

## Out of scope
- REQ-14 import/inject bodies · durable Bearer invent · Skill pack rewrite · claiming Phase 4 Done from alone

## Verified current state Soft≠Live
- Checklist Present Soft≠Live: [`../../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md) Soft≠Live
- Residual Present Soft≠Live: [`../../../manuals/evidence/live-mcp-hardening-pass-residual.md`](../../../manuals/evidence/live-mcp-hardening-pass-residual.md) Soft≠Live
- Pass U3 path: **Absent Soft≠Live** — `docs/manuals/evidence/live-mcp-hardening-pass-result.md` Soft≠Live (name≠create Soft≠Live)
- Journals Soft≠Live: soft JCUT-05 Soft≠Live · Bearer honesty Soft≠Live (H8 Soft≠Live)

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #7 Soft≠Live (after soft JCUT-05 Soft≠Live · soft MCP-07 Soft≠Live)
- Next OP Soft≠Live: Live matrix Soft≠Live (`family.check` Soft≠Live · `debt.summary` Soft≠Live · mutate A→B Soft≠Live · …) Soft≠Live · write Pass result Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [ ] AC-H07 after JCUT/REQ-14: MCP journal path Postgres primary (Blocked -alone)
- [ ] AC-H08 Live evidence Pass matrix + Bearer honesty
- [ ] AC-H09 Soft≠Live honesty explicit in evidence/story
- [ ] prep (checklist links) OK without inventing Live Pass file

## Technical solution

1. ** prep only until Live:** link checklist; do **not** create U3 evidence file in -only Done.
2. **Live Pass matrix (Q9·U3):** after MHARD-01…03 + Live redeploy: `family.check` · `debt.summary` (no token) · mutate Phase A→B · `advance.summary` · money-miss → `EMCP_CONFIG_MONEY` · Bearer honesty (Q8).
3. **Journals (Q7):** AC-H07 consume REQ-14/JCUT — Postgres primary; **no** re-implement inject; -alone Blocked for journal durability claim.
4. Write evidence **only after Pass** to `docs/manuals/evidence/live-mcp-hardening-pass-result.md` (U3); explicit Soft≠Live / AC-H09.

## Точки в коде / docs
- [`../../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md)
- Evidence path U3 (Absent): `docs/manuals/evidence/live-mcp-hardening-pass-result.md`
- JCUT-02/05 / arch-14 (consume)
- Arch: [`../../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md)

## Dependencies
: MHARD-01…03. -gate Live AC-H07: JCUT-05 / REQ-14.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | prep checklist / blockers | MHARD-01…03 + soft JCUT-05 gate; ≠ invent Pass file. **Arch:** [`03-…`](../../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) Q7/Q9 |
| t02 | Live Pass matrix execute | check · debt.summary · Phase A→B · advance.summary · money code. **Arch:** 03 Pass matrix |
| t03 | Journal SoT consume JCUT | AC-H07 after REQ-14; no inject re-do. **Arch:** Q7 |
| t04 | Bearer residual honesty | Document H8 / Q8 in evidence — not packaging defect |
| t05 | Evidence U3 write-after-Pass | Create `…/live-mcp-hardening-pass-result.md` only post-Pass; AC-H08/H09 Soft≠Live. **Arch:** U3 |

## Validation Gate
- Live evidence file Present only after Pass
- prep ≠ invent AC-H07/H08 Done
