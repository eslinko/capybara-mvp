# Story acceptance gate — STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain

- **Story:** Connector Origin → SIWE domain/URI
- **Package:** `pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T13:29:40Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **567** passing

Allowlisted Connector Origin → SIWE domain=host · URI=absolute origin. Forbidden defaults refused on Connector path. Exact UTF-8 message verified. Soft≠Live — Live Connector Pass not invented.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-EDGE-12-01: domain = Connector signing host | **PASS** | harness local + HTTPS |
| AC-EDGE-12-02: URI = absolute Connector origin | **PASS** | `URI: http(s)://…` in message |
| AC-EDGE-12-03: no `capybara.local` / `capybara://…` on Connector | **PASS** | assert + harness |
| AC-EDGE-12-04: exact UTF-8 message signed | **PASS** | verify with `signMessage(message)` |
| AC-EDGE-12-05: Soft≠Live honesty | **PASS** | harness honesty · manual |

## OPEN

0 TASKED · Live Connector Pass residual honesty — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
