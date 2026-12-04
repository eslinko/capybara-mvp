# Story acceptance gate — STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed

- **Story:** Host/CLI/MCP journalStore inject + FailClosed
- **Package:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T09:52:46Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Soft residual (Live Pass Absent → JCUT-05)
- **Lock:** Soft≠Live · host/CLI/MCP inject Soft · FailClosed Soft · AC-J03 Soft · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live → JCUT-05
- **npm test:** **655** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J02: host + CLI + MCP inject when client Present; FailClosed when Absent on prod journal path | PASS Soft | createAuthRuntime · ActionsManager · actionInvoker · FailClosedJournalStore Soft≠Live |
| AC-J03: store Present → NDJSON not primary for new writes | PASS Soft | appendDailyPaymentsLog / writers store branch Soft≠Live |
| Soft unit compose/inject; Soft≠Live ≠ Live Pass | PASS Soft | jcut02 · npm 655 Soft≠Live |

## OPEN

gap IDs: none TASKED. Soft residual honesty: Live Pass Absent → JCUT-05.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
