# 02 — Statement contract and mapping

**Package:** `18-parent-soa-statement-wave` · parent [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-12T15:46:26Z`

## Product source

- REQ-18 §2 / AC-S01 / AC-S02  
- Field contract: [`../../analysis/statement-views-mapping-2026-12-11.md`](../../analysis/statement-views-mapping-2026-12-11.md)  
- Form reference: Tristan / Bastian live analysis (данные, не md в tool)

## Target contract

| Item | Decision (DP3) |
|------|----------------|
| Surface | **Один** parent MCP tool |
| Payload | `{ movement, debt, advance }` — секции = три view |
| Filters | `child_membership_id`, `mode`, `date_from`, `date_to` (период снаружи views — mapping) |
| Format | Структурированные данные; **не** markdown-рендер в tool |
| Non-substitutes | `debt.summary` / `advance.summary` ≠ AC-S01 |
| Joins | Только если mapping/поля референса требуют поле вне view |

Имя tool: **`statement.report`** (U1 locked). Thin CLI facade той же команды — SOA-03 (U2 locked). **Один statement service** обязателен для обоих фасадов.

## As-is

- Views Present в миграции `20261211203000_drop_v_child_ledger_columns.sql`  
- Runtime JS reader `v_statement_*`: **Absent** (Grep `.js` = 0)

## Verify class

Soft unit: mapping store args → service query shape согласован с mapping columns.  
Production entry: MCP tool (и CLI thin, если появится) бьёт **тот же** service.

## Not in this doc

Invent полей сверх mapping · NEW STORY · SQL rewrite views
