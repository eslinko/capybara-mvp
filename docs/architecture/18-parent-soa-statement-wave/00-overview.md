# Target technical architecture — Parent SOA + statement MCP + journal tails

**UTC:** `2026-12-12T15:46:26Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `18-parent-soa-statement-wave`  
**Mode:** system package (this overview + siblings)  
**Packaging pack:** N/A (services live in `@capybara/core` already shipped in Railway host image; no new image deps)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/18-parent-soa-statement-wave.md`](../../requirements/18-parent-soa-statement-wave.md) | Functional REQ (AC-S01…S08 · parent SOA · statement · tails · 51/52 lock) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md`](../../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md) |
| Sibling arch | [`../13-mcp-family-tools-and-skill/00-overview.md`](../13-mcp-family-tools-and-skill/00-overview.md) · [`../15-mcp-live-hardening/00-overview.md`](../15-mcp-live-hardening/00-overview.md) · [`../17-ledger-postings-and-documents/00-overview.md`](../17-ledger-postings-and-documents/00-overview.md) |
| Statement contract | [`../../analysis/statement-views-mapping-2026-12-11.md`](../../analysis/statement-views-mapping-2026-12-11.md) · Tristan/Bastian live analysis |
| As-is seams | `host/mcp/actionInvoker.js` · `host/mcp/toolRegistry.js` · `packages/core/src/journals/composeJournalStore.js` · `PostgresJournalStore.js` LEGACY map · `ndjsonLogWriter.js` |

**Split:** REQ-18 stays product-facing (что родитель получает, SoT, OOS). Этот пакет — **как** CLI и MCP садятся на один сервисный слой, отдают данные выписки и снимают хвосты — не NEW STORY/pkg/code.

**Level:** Mixed functional+tech · packaging N/A.

**Use case:** Target tech arch волны родителя: strangler SOA в `@capybara/core`, один statement tool, порядок coexistence хвостов, те же SUPABASE env, Soft≠Live.

## Target technical architecture of the focus

**Strangler:** общий сервисный слой с DI в `@capybara/core`. Сразу — statement read + единый compose клиента БД. Money/journal ops переводятся на сервисы в той же волне по мере закрытия SoT/хвостов; не big-bang всех Action-классов в день один.

**Facades:** CLI (`cli/capybara.js`) и MCP (`host/mcp/*`) тонкие. `actionInvoker` остаётся MCP-адаптером (DualAuth / confirm wire arch-15), без доменных правил выписки/журнала.

**Statement:** один parent MCP tool → `{ movement, debt, advance }` из `v_statement_*` (+ join); фильтры `child_membership_id`, `mode`, `date_from`, `date_to`; не markdown; не `debt.summary`.

```mermaid
flowchart LR
  CLI[CLI_facade]
  MCP[MCP_facade]
  Inv[actionInvoker_thin]
  SOA[core_shared_services]
  DB[(Supabase_PG)]
  CLI --> SOA
  MCP --> Inv
  Inv --> SOA
  SOA --> DB
  MCP -->|statement_tool| SOA
```

## Operator locks (interview · recommendations auto-accepted)

| ID | Lock |
|----|------|
| DP1 | Strangler SOA (не big-bang; не statement-only) |
| DP2 | Сервисы в `@capybara/core` (не host-only; не новый top-level package) |
| DP3 | Один statement tool → три секции + фильтры периода/ребёнка/mode |
| DP4 | `actionInvoker` = тонкий MCP-адаптер → services |
| DP5 | Порядок: compose+statement → redirect write SoT → strip LEGACY/NDJSON/manual |
| DP6 | Packaging N/A |
| DP7 | `SUPABASE_URL` + `SUPABASE_SECRET_KEY` (+ alias SERVICE_ROLE); fail-closed без тихого NDJSON SoT |
| DP8 | Soft unit mapping/service; production entry = MCP tool (+ CLI thin same service); Soft ≠ Live Pass |
| DP9 | Migrate/`*.ndjson` reader = archive carve-out вне runtime path |
| DP10 | Success = AC-S01…S07; OOS = REQ-18 §4; 51/52 остаются non-tools |

## Ownership / contracts

| Artifact | Ownership |
|----------|-----------|
| Shared services + mapping store | Git `@capybara/core` |
| MCP facade / toolRegistry / actionInvoker | Git `host/mcp/*` |
| CLI facade | Git `cli/capybara.js` |
| Statement views / posting SoT | Supabase PG (REQ-17) |
| Archive migrate + historical LPOST SQL | Git; **not** runtime SoT |
| Evidence Live Pass | Operator residual (MCP-07 / MHARD-04) — OOS this package |

## Siblings

| Doc | Concern |
|-----|---------|
| [`01-components-soa-facades-trust.md`](./01-components-soa-facades-trust.md) | Components · trust · 51/52 |
| [`02-statement-contract-and-mapping.md`](./02-statement-contract-and-mapping.md) | Statement tool · views · filters |
| [`03-tail-removal-coexistence.md`](./03-tail-removal-coexistence.md) | LEGACY / NDJSON / archive order |
| [`04-runtime-env-verify-residual.md`](./04-runtime-env-verify-residual.md) | Runtime · env · verify · Soft≠Live |

## Open Unknowns

| ID | Unknown | Disposition |
|----|---------|-------------|
| U1 | Точное имя MCP tool | **Locked** `statement.report` (materialize 2026-12-12 · clarity) |
| U2 | CLI выписка | **Locked** thin CLI facade in SOA-03 → same statement service |
| U3 | JSON поля сверх колонок mapping | Не invent; только mapping + необходимые join |

## Explicit not in this doc

NEW STORY/pkg/P3 · runtime code · SQL · invent Live Pass · child MCP · markdown-рендер в tool · повторный DROP уже снятых journal-таблиц · смена семантики 51/52
