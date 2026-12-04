# EPIC-SCR-CAPY-MHARD — MCP Live hardening

**UTC:** `2026-11-28T09:23:25Z`  
**Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md)  
**Architecture:** [`../../architecture/15-mcp-live-hardening/00-overview.md`](../../architecture/15-mcp-live-hardening/00-overview.md)  
**Interview:** [`../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md)  
**Package:** [`INDEX.md`](./INDEX.md)  
**Phase:** Target State Phase 4 (Live wire after Soft MCP-01…07)  
**Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present on MHARD-01…04 · Soft≠Live

## Goal

Close Live MCP wire gaps: Phase A/B confirm visible + read-only carve-out; advance CatalogAlias; Soft stub retire; `EMCP_CONFIG_MONEY`; Live Pass evidence Soft≠Live (journals AC consume REQ-14/JCUT).

## Stories

| # | Key | Title | Status |
|---|-----|-------|--------|
| 01 | MHARD-01 | Confirm Phase A/B wire + read-only carve-out | 🟢 Done Soft |
| 02 | MHARD-02 | Advance CatalogAlias + Soft stub retire | 🟢 Done Soft |
| 03 | MHARD-03 | Money config preflight `EMCP_CONFIG_MONEY` | 🟢 Done Soft |
| 04 | MHARD-04 | Live MCP hardening Pass evidence Soft≠Live | 🟡 Soft Residual |
| 05 | MHARD-05 | Live debt/advance limits residual honesty | 🔵 Todo · G-OPS-01 |

**Order:** `(01 ∥ 02 ∥ 03) → 04` · residual Soft `05` Soft. **name≠create** epic tree Soft.

## Locks

Arch-15 interview Q1–Q10 · U1–U3 (`EMCP_CONFIG_MONEY` · preview U2 · evidence U3). Soft≠Live. ≠ invent Phase 4 Done / REQ-13 Accept from Soft alone. Confirm store Soft Present MCP-05 (no durable invent). Fast-path invent-risk (OP 2026-11-28).
