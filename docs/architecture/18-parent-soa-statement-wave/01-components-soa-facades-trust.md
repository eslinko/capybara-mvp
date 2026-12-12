# 01 — Components, SOA facades, trust

**Package:** `18-parent-soa-statement-wave` · parent [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-12T15:46:26Z`

## Target components

| Component | Role |
|-----------|------|
| Shared services (`@capybara/core`) | Правила журнала, выписки, money-ops по мере strangler; DI клиента БД |
| Mapping store | Вход контракта (MCP/CLI args) → вызов сервиса; один store |
| CLI facade | Локальный process; argv → mapping → service; **не** REST-к-host для этих ops |
| MCP facade | `mcpHttp` + DualAuth/RoleGate; tool catalog |
| `actionInvoker` | Тонкий адаптер MCP → service / legacy Action на dual-path strangler |
| Supabase PG | Единственный runtime SoT для journal/statement (views + tables REQ-17) |

## Trust boundaries

- Parent allow; child MCP grants **не** открываются (REQ-18 AC-S07 / REQ-13).
- Actions 51/52 + browser mint: **не** в `FAMILY_MCP_TOOLS` — as-is `EXCLUDED_MCP_TOOL_NAMES` [`../../../host/mcp/toolRegistry.js`](../../../host/mcp/toolRegistry.js) строки 12–20; только операторский клиент / admin CLI.
- Money keys / deployer keys: server `.env` / Railway only (consume REQ-07/13); не в Skill.
- DualAuth + RoleGate остаются на MCP path (consume arch-13/15); сервисы не обходят gate.

## Coexistence with as-is

| Seam | As-is | Target |
|------|-------|--------|
| MCP invoke | `actionInvoker` → Action ctors (`actionInvoker.js` ~214+) | Invoker → shared services; Actions thin or retired per strangler |
| CLI journal | comment compose Soft `capybara.js:67` | Тот же compose/service layer, что host |
| Statement | нет `.js` чтения `v_statement_*` | Statement service + MCP tool |

## Not in this doc

NEW STORY keys · file tree invent beyond «модуль сервисов в core» · P3
