# P4 Audit — STORY-SCR-CAPY-MHARD-04 (Live pass evidence Soft!=Live)

- **Тип:** hard audit code/docs vs story AC · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-29
- **builder_project:** `capybara`
- **Story source:** [`STORY-SCR-CAPY-MHARD-04-…`](../tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md) + pipeline twin
- **Pkg tip:** `pkg-000121-20261129-capy-mhard-04-live-pass-evidence-soft-ne-live`
- **Method fence:** Read/Glob only; findings-only; no implementation

---

## Scope

| Item | Anchor |
|------|--------|
| AC-H07/08/09 live-evidence track with Soft!=Live honesty | story + pipeline `STORY-SCR-CAPY-MHARD-04-…` |
| Evidence target path U3 | `capybara/docs/manuals/evidence/live-mcp-hardening-pass-result.md` |
| Checklist/residual docs | `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md` + `docs/manuals/evidence/mcp-live-tool-pass-residual.md` |

---

## 0. Facts table

| Claim | Evidence path | Result |
|------|---------------|--------|
| MHARD-04 is scaffolded/not executed; gate pending | `.../STORY-SCR-CAPY-MHARD-04-.../story-acceptance-gate-...md` (`Result: PENDING`, AC TODO) | **Pass (state honesty)** |
| Soft!=Live lock is explicit and forbids fake live claims | backlog + pipeline story lock (`Soft!=Live`, `no invent AC-H07/H08 done`) | **Pass** |
| U3 live-pass evidence file is absent on disk before pass | glob on `docs/manuals/evidence/*live-mcp-hardening-pass-result*.md` returns 0 | **Pass (name != create)** |
| Residual documentation for live pass absent exists and is explicit | `docs/manuals/evidence/mcp-live-tool-pass-residual.md` (`Label: Residual`, `Live ... Pass ... Absent`) | **Pass** |
| Operator checklist exists and encodes pass-vs-residual rule | `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md` | **Pass** |
| Q7 dependency on JCUT/REQ-14 is documented as consume-only (no reinvention) | `docs/architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md` | **Pass** |
| Active queue points MHARD-04 as next/execution pending, not done | `docs/tasks/bullrun-launch-index.md` (`Active wave: P1.3 scaffold`, `execution pending`) | **Pass** |

---

## 1. Story status audit

| Item | Current state | Auditor |
|------|---------------|---------|
| STORY-SCR-CAPY-MHARD-04 | Todo / scaffold only | **Confirmed** |
| t01..t05 | Todo | **Confirmed** |
| AC-H07/08/09 | TODO / blocked-soft-only as declared | **Confirmed (no contradiction)** |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN gaps)

| ID | Note | Disposition |
|----|------|-------------|
| R-01 | Live Pass evidence for MHARD-04 is **Absent** and properly documented as residual Soft!=Live | Expected residual until live matrix executes; do **not** invent OPEN gap for absence alone |
| R-02 | AC-H07 remains blocked soft-only until JCUT/REQ-14 live consume | Documented dependency; no invent Done |
| R-03 | U3 file `live-mcp-hardening-pass-result.md` remains Absent by design until real Pass | Name != create; residual honesty OK |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete invent-gap set = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Soft story claims Live Pass done | **None** |
| Soft invents U3 Pass evidence file | **None** (Absent confirmed) |
| Soft invents Phase 4 / REQ Accept | **None** |

---

## 4. Verdict

**PASS Soft Residual Soft!=Live**

Live Pass Absent is documented residual, not an inventable OPEN defect for this audit fence.
Await OP for live execution; VAL does not advance phases.
