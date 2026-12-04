# 04 — Optional activity / work date on payouts Soft≠Live

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-01T16:50:59Z`  
**Story:** [`STORY-SCR-CAPY-ACT-05-optional-activity-work-date`](../../tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-05-optional-activity-work-date.md)  
**Nested tech (story-wave layer 2):** arch sibling Soft — **not** a second REQ Soft≠Live

## Problem (verified Soft)

- Action 4 journal `activity_validated` / `payout` use server `ts = new Date().toISOString()` Soft ([`activityJournal.js`](../../../packages/core/src/daily-payments/activityJournal.js)).
- MCP/CLI args Soft: **no** optional work-date / activity-date Soft (`toolRegistry.js` activity.validate_payout schema Soft).
- Soft **comment** Present on **debt** events Soft — **Absent** on activity payout Soft.
- Soft interim ops: optional `period` string Soft may carry ISO work-date Soft (inventory period ≠ calendar work-date Soft residual).

## Target Soft (U locks for Execute)

1. Optional calendar **work date** (`YYYY-MM-DD`) Soft on action 4 Soft (and Soft design note for action 2 daily later Soft) — omit OK Soft.
2. Persist on journal payload Soft (Postgres SoT Soft when journalStore Present Soft) Soft≠Live.
3. Soft MCP/CLI surface Soft: optional arg Soft; Soft≠Live ≠ invent Live Pass Soft.
4. Soft backfill Soft: operator later Soft parses interim markers Soft → writes dates Soft (OOS invent Soft in this arch Soft).

## Rejected Soft

- Required date Soft (breaks existing callers Soft).
- Inventing Soft comment field Soft as sole SoT Soft without durable date Soft.
- Second REQ Soft for this Nested tech Soft.

## Soft≠Live

Soft arch Soft ≠ invent Live Pass Soft / Phase Done Soft. Live wire Soft → Soft evidence Soft after Soft Execute Soft.
