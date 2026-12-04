# STORY-SCR-CAPY-EVM-05 — USER-MANUAL + ARCHITECTURE switch-network runbook

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-05-docs-switch-runbook`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Pipeline Done (P3 2026-10-14T14:20:07Z) · pkg-000027 · gate PASS
- **Depends:** EVM-01..03 (env names in code or at least locked); EVM-04 notes
- **Blocks:** —
- **Interview SSOT:** [INTERVIEW…](INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q1=A, Q4=A, Q5=A, Q6=A, Q7=A+B+C** (locked 2026-10-14)
- **Execution skill:** `code-documenter`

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

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Env table refresh | USER-MANUAL: NETWORK_SCANNER, SCANNER_API_*, aliases, multi-EVM RPC/chain |
| t02 | Switch network runbook | Checklist A+B+C; DogeOS↔Polygon example; WARN OK |
| t03 | Action 2 WARN wording | Согласовать с Q5=A |
| t04 | ARCHITECTURE indexer | Optional Etherscan; CAPY_CHAIN_ID; blockscan fallback |
| t05 | Mint out-of-scope note | Q6=A → Phase F / не CAPY-EVM |
| t06 | Cross-links | EPIC + INTERVIEW в Related |

## Validation Gate
- [x] Doc review: links resolve; no secrets
- [x] Dry-read runbook оператором
**Validated:** PASS 2026-10-14T14:20:07Z · docs-only, npm test not required
