# STORY-SCR-CAPY-EVM-05 — USER-MANUAL + ARCHITECTURE switch-network runbook

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-05-docs-switch-runbook`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T14:20:07Z)
- **Depends:** EVM-01..03 (env names in code or at least locked); EVM-04 notes. All four are Done on disk.
- **Blocks:** —
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q1=A, Q4=A, Q5=A, Q6=A, Q7=A+B+C** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`
- **Package:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`

Story Meta names `code-documenter`. This wave declares `javascript-pro` from the operator fence. Docs/runbook only. No runtime code. No secrets.

## Interview lock (этот story)

| Q | Решение | Следствие для docs |
|---|---------|-------------------|
| **Q1 = A** | `NETWORK_SCANNER` = human base | Таблица env + runbook |
| **Q4 = A** | `SCANNER_API_*` + aliases `POLYGONSCAN_*` | Оба имени в мануале |
| **Q5 = A** | Нейтральный WARN | Описание action 2 без Polygon-only branding |
| **Q6 = A** | Mint HTML out of epic | Явная пометка Phase F / не этот эпик |
| **Q7 = A+B+C** | env + compile + runbook; не D | Checklist раздела Switch network |

## Зачем простыми словами
Один раздел мануала: как сменить Polygon ↔ DogeOS (и любую EVM) без чтения исходников.

## Scope
- `USER-MANUAL.md`: env table multi-EVM; `NETWORK_SCANNER`; `SCANNER_API_*` + deprecated `POLYGONSCAN_*`; WARN action 2 (Q5).
- Раздел **Switch network (EVM)** checklist Q7:
  - **A:** RPC, CHAIN_ID, TOKEN, wallets/deployer, NETWORK_SCANNER, optional SCANNER_API_*
  - **B:** `cd capybara && npm run compile` если нужны 51/52 и нет artifacts
  - **C:** пример DogeOS (`6281971`, explorer l2scan) ↔ Polygon `137` — без секретов
  - **не D:** WARN на blockscan допустим
- `ARCHITECTURE.md`: indexer optional; chainId from CAPY; blockscan fallback; не «всегда chainid=137 only».
- Cross-link EPIC + INTERVIEW.

## Acceptance Criteria
- [x] USER-MANUAL: Switch network runbook (A+B+C)
- [x] SCANNER_API_* + POLYGONSCAN_* aliases описаны
- [x] ARCHITECTURE согласован с Q2/Q3/Q5
- [x] Mint HTML = out (Q6=A)
- [x] Нет секретов / private keys в доках

## Вне scope
- Runtime code (кроме уже сделанного в EVM-01..04)
- Полный EN-перевод мануала
- Verification file materialization до execute-волны

## Точки в доках
- `capybara/docs/manuals/USER-MANUAL.md`
- `capybara/docs/ARCHITECTURE.md`
- `capybara/.env.example` (sync if needed)
- EPIC / INTERVIEW links

## Task queue (pkg-000027)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-env-table-refresh](task-scr-capybara-t01-env-table-refresh/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-switch-network-runbook](task-scr-capybara-t02-switch-network-runbook/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-action2-warn-wording](task-scr-capybara-t03-action2-warn-wording/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-architecture-indexer](task-scr-capybara-t04-architecture-indexer/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-mint-out-of-scope-note](task-scr-capybara-t05-mint-out-of-scope-note/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-cross-links](task-scr-capybara-t06-cross-links/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-architecture-indexer-hrefs](task-scr-capybara-t07-architecture-indexer-hrefs/README.md) | ✅ Done |

## Validation Gate
- [x] Doc review: links resolve; no secrets
- [x] Dry-read runbook оператором
**Validated:** PASS 2026-10-14T14:20:07Z · docs-only, npm test not required  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md](story-acceptance-gate-STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
