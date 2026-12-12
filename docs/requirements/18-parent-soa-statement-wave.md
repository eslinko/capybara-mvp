# 18 — Волна родителя: общий SOA-слой, выписка на MCP, снятие хвостов журнала

Дата: `2026-12-12T15:30:23Z`  
Источник: operator docking пяти стыковок (выписка · 51/52 клиент · SOA · хвосты · CLI/MCP фасады) → triage: **один** REQ на волну, не пять siblings  
Status: **Draft Soft Soft≠Live Soft** — текст требований Present; architecture package Present Soft≠Live · stories · wire code **Absent** (name ≠ create) · ≠ invent Phase 4 Done / REQ-13 Accept / Live Pass  
Profile: `capybara` · focus `capybara/`  
Related: MCP catalog [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) · Live MCP hardening [`15-mcp-live-hardening.md`](15-mcp-live-hardening.md) · проводки и views [`17-ledger-postings-and-documents.md`](17-ledger-postings-and-documents.md) · mapping выписки [`../analysis/statement-views-mapping-2026-12-11.md`](../analysis/statement-views-mapping-2026-12-11.md) · референс Tristan [`../analysis/tristan-statement-gfl-reality-live-2026-12-11.md`](../analysis/tristan-statement-gfl-reality-live-2026-12-11.md) · референс Bastian [`../analysis/bastian-statement-gfl-reality-live-2026-12-11.md`](../analysis/bastian-statement-gfl-reality-live-2026-12-11.md) · catalog deny mint/deploy [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) · USER-MANUAL [`../manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md) · CLI [`../../cli/capybara.js`](../../cli/capybara.js) · MCP host [`../../host/mcp/`](../../host/mcp/) · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 4 · parent PRD [`../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md`](../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md)  
Architecture: [`../architecture/18-parent-soa-statement-wave/00-overview.md`](../architecture/18-parent-soa-statement-wave/00-overview.md) (system 00–04) · interview [`../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md`](../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md) — target tech arch **Present Soft Soft≠Live Soft**; stories / wire code **Absent** (name ≠ create)

Пометка: этот файл фиксирует **продуктовый** контракт ближайшей волны роли **parent**. Tech arch package Present; backlog stories, SQL, runtime code и evidence этим REQ **не** создаются. Soft≠Live: Draft ≠ Accept ≠ Phase 4 Done.

---

## 0. Verified as-is (`2026-12-12` · Soft≠Live)

| Seam | Fact |
|------|------|
| `v_statement_movement` / `v_statement_debt` / `v_statement_advance` | **Present** live и в [`../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql`](../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql); контракт полей — mapping doc |
| Референсные выписки gfl_reality | **Present** как analysis markdown (Tristan, Bastian); собраны запросом к views, не runtime tool |
| MCP tool «данные референсного отчёта» | **Absent** — `FAMILY_MCP_TOOLS` не читает `v_statement_*`; `debt.summary` ≠ выписка |
| Общий SOA-слой сервисов + DI + один mapping store | **Absent** — MCP → `actionInvoker` → те же Node actions; CLI compose отдельно |
| Три старые journal-таблицы в live DB | **Сняты** (`--drop-old` выполнен ранее; ≠ invent Live Pass / REQ-17 Done) |
| Хвосты имён / NDJSON SoT в runtime-пути | **Present** — `LEGACY_JOURNAL_TABLES` в [`../../packages/core/src/journals/PostgresJournalStore.js`](../../packages/core/src/journals/PostgresJournalStore.js); `appendTypedLedgerEntries` / NDJSON path; USER-MANUAL указывает `capybara/logs/capybara/` |
| Actions 51 / 52 + browser mint как MCP tools | **Forbidden** — уже REQ-13 §2 / §3.5 · REQ-06 AC-C05 · `EXPLICIT_NON_TOOLS` в toolRegistry |

---

## 1. Назначение

Закрыть одну волну для роли **родителя**:

1. Данные референсной выписки доступны parent через отдельное MCP-действие (тот же контракт, что mapping + живые отчёты).  
2. CLI и MCP — тонкие фасады **одного** слоя доменных сервисов (SOA, DI); в базу ходит только этот слой по ключам `SUPABASE_*` из `.env`.  
3. Runtime и руководство не держат SoT на старых journal-именах и файловом NDJSON-журнале.  
4. Deploy/mint (51/52) остаются на операторском клиенте; в MCP parent surface не входят (lock REQ-13, без отдельного sibling REQ).

Tech architecture package и нарезка на stories этим файлом **не** выполняются.

---

## 2. Подтверждённые решения (product lock)

| Область | Требование |
|---|---|
| Роль | **Parent** allow для in-scope surface этой волны; **child** MCP grants — deferred (как REQ-13) |
| 51 / 52 + browser mint | Только локальный операторский клиент / admin CLI; **не** MCP tools; без смены семантики deploy/mint; ссылка на REQ-13 §3.5 / REQ-06 AC-C05 |
| Источник выписки | `v_statement_movement`, `v_statement_debt`, `v_statement_advance`; недостающее поле — join таблиц; поля — [`../analysis/statement-views-mapping-2026-12-11.md`](../analysis/statement-views-mapping-2026-12-11.md) |
| Форма отчёта | Референс — живые выписки Tristan / Bastian; MCP отдаёт **данные** для отчёта, не markdown-рендер в tool |
| MCP surface | Отдельное действие родителя «данные референсного отчёта»; **не** подмена `debt.summary` / `advance.summary` |
| Сервисный слой | Один общий набор сервисов с DI; правила журнала, выписки и money-действий живут в сервисах, не в фасадах |
| Mapping | Один mapping store (вход контракта → сервис); класс приёмки — тесты маппинга (файлы тестов этим REQ не invent) |
| Доступ к БД | Только общий слой; ключи `SUPABASE_*` (и принятые синонимы проекта) из `.env`, как текущий host/CLI compose |
| CLI | Локальный процесс [`../../cli/capybara.js`](../../cli/capybara.js); вызывает общий слой; **не** REST к host как продуктовый канал этих ops |
| MCP | HTTP-фасад на том же family host (`host/mcp/*`); вызывает **тот же** слой, что CLI |
| SoT | Таблицы и представления REQ-17 (posting + documents + statement views) |
| Хвосты | Runtime path и USER-MANUAL **не** опираются на `activity_journal_entries` / `advance_journal_entries` / `debt_journal_entries` и на NDJSON в `capybara/logs/capybara/` как SoT |
| Archive carve-out | Исторические миграции LPOST на диске допустимы; migrate CLI как одноразовый читатель `*.ndjson` — только с явной пометкой archive и вне runtime host/MCP/CLI path |
| Soft≠Live | Этот Draft / Soft units ≠ Phase 4 Done · ≠ REQ-13/15/17 Accept · ≠ invent Live Pass (MCP-07 / MHARD-04) |

```mermaid
flowchart LR
  CLI[CLI_facade]
  MCP[MCP_facade]
  SOA[shared_services]
  DB[(Supabase_PG)]
  CLI --> SOA
  MCP --> SOA
  SOA --> DB
  MCP -->|statement_report| SOA
```

---

## 3. Acceptance criteria

| ID | Criterion |
|----|-----------|
| AC-S01 | Parent MCP имеет действие, которое возвращает данные референсной выписки из трёх `v_statement_*` (и join при необходимости), согласованные с mapping doc |
| AC-S02 | `debt.summary` / `advance.summary` **не** считаются выполнением AC-S01 |
| AC-S03 | CLI и MCP вызывают один и тот же сервисный слой для journal / statement / in-scope money ops; логика не дублируется в фасадах |
| AC-S04 | Доступ к Postgres для этих ops идёт через общий слой и `.env` SUPABASE-ключи; CLI не использует REST-к-host как продуктовый канал этих ops |
| AC-S05 | Runtime host/MCP/CLI path и USER-MANUAL не используют три старых journal-имени и `logs/capybara/` NDJSON как SoT |
| AC-S06 | Actions 51/52 и browser mint остаются вне `FAMILY_MCP_TOOLS` / parent MCP surface |
| AC-S07 | Child MCP grants этой волной не открываются |
| AC-S08 | Soft unit / этот Draft alone ≠ Phase 4 Done / REQ-18 Accepted / invent Live Pass |

---

## 4. Out of scope

- Создание architecture package, target-tech-arch interview, backlog stories, SQL миграций, runtime code, evidence files в поставке **этого** REQ-текста  
- Markdown-сборка отчёта внутри MCP tool (данные — да; форматированный md — нет)  
- Повторный DROP уже снятых journal-таблиц  
- Закрытие residual MCP-07 / MHARD-04 (живой прогон оператора)  
- Child MCP surface · deep Skill packaging · второй money microservice · смена семантики 51/52  

---

## 5. Зависимости и фаза

| Item | Note |
|------|------|
| Consumes | REQ-13 catalog + 51/52 forbid · REQ-17 schema/views · mapping + live statement analysis |
| Honesty overlap | REQ-15 AC-H07 (Postgres primary / no ephemeral NDJSON SoT) — эта волна усиливает SoT; не заменяет Live confirm/schema Pass REQ-15 |
| Phase | **Phase 4** (MCP parent surface + facades); Phase 3 checklist держит указатель на снятие хвостов journal → этот REQ |
| Next processes | Tech architecture · stories — **отдельно**; name ≠ create |

---

## 6. Verified state summary (honesty)

| Deliverable | State |
|-------------|-------|
| Этот REQ markdown | Present (Draft) |
| Architecture `18-parent-soa-statement-wave/` | **Present Soft Soft≠Live Soft** (00–04 + interview) |
| Backlog stories for REQ-18 | **Present Soft Soft≠Live Soft** Todo — [`../tasks/backlog-stories/capybara-parent-soa-statement-wave/`](../tasks/backlog-stories/capybara-parent-soa-statement-wave/) SOA-01…04 · tool lock `statement.report` |
| Statement MCP tool | **Absent** |
| Shared SOA layer | **Absent** |
| Legacy journal / NDJSON runtime tails removed | **Absent** (tables dropped live; code/manual tails Present) |
