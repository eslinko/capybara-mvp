# EPIC-SCR-CAPY-REC — Reconcile modes: indexer / blockscan / journal-trust

> **Профиль:** rec · **Префикс story:** `STORY-SCR-CAPY-REC-01..04`  
> **Interview SSOT:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Phase I  
> **Связь:** CAPY-04 (indexer+blockscan) · CAPY-EVM Q2=A (blockscan guaranteed) — этот эпик **добавляет** journal-trust и уточняет приоритет источников `actual`.

## Зачем

На сетях без Etherscan-compatible API (DogeOS testnet) action 2 без ключа уходит в многочасовой RPC blockscan. Оператор принимает риск: **все выплаты идут через CLI и журнал**; ручных on-chain без логов нет. Нужен режим, где `actual` берётся из NDJSON (или 0 на открытых днях), без `eth_getLogs`.

## Архитектурный контракт (целевой, после interview)

```
Action 2 reconcile actual_by_day
  ├── indexer     если SCANNER_API_KEY и режим позволяет (Q3)
  ├── journal     journal-trust (Q0/Q1) — NDJSON / нули на gap
  └── blockscan   escape или legacy (Q2)
```

Период по-прежнему: `resolvePeriod` + `readLastLogDate` (не ломать empty_period).

## Stories

| # | Story | Interview | Depends |
|---|-------|-----------|---------|
| 01 | [REC-01 — config reconcile mode](STORY-SCR-CAPY-REC-01-reconcile-mode-config.md) | Q1–Q3 | — |
| 02 | [REC-02 — journal actual in reconcileEngine](STORY-SCR-CAPY-REC-02-journal-actual-engine.md) | Q0, Q5 | REC-01 |
| 03 | [REC-03 — action 2 wire + WARN/TTY](STORY-SCR-CAPY-REC-03-action2-wire-warn.md) | Q4 | REC-02 |
| 04 | [REC-04 — tests + USER-MANUAL](STORY-SCR-CAPY-REC-04-tests-and-manual.md) | — | REC-03 |

## Epic Goal

- [x] Явная политика источников `actual` (env / auto per interview)
- [x] Journal-trust: нет тысяч `eth_getLogs` на DogeOS без ключа
- [x] Indexer path при ключе не регрессирует
- [ ] Blockscan доступен если Q2 это требует
- [x] WARN (и опц. TTY) про риск journal-trust
- [x] USER-MANUAL + unit tests

## Порядок

Interview Q1–Q5 → REC-01 → REC-02 → REC-03 → REC-04.

**Interview locked 2026-10-20** (Q0 + Q1–Q5 = A). Код — только по явной команде implement REC-01..04.

## Вне scope

- Blockscout/L2Scan adapter (отдельный эпик / EVM follow-up C)  
- HTML mint  
- Изменение формулы `owed` / daily rate  
- Удаление blockscan из кодовой базы (только смена default path)
