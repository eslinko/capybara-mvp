# EPIC-SCR-CAPY-REC — Reconcile modes: indexer / blockscan / journal-trust

> **Профиль:** rec · **Префикс story:** `STORY-SCR-CAPY-REC-01..04`  
> **Backlog source:** [EPIC-SCR-CAPY-REC.md](../../backlog-stories/capybara-rec/EPIC-SCR-CAPY-REC.md)  
> **Interview SSOT:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](../../backlog-stories/capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md)  
> **Roadmap:** [ROADMAP.md](../../backlog-stories/ROADMAP.md) · Phase I  
> **Active pkg (wave REC-04 P3 2026-10-20T12:03:34Z):** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
> **Связь:** CAPY-04 (indexer+blockscan) · CAPY-EVM Q2=A (blockscan guaranteed) — этот эпик добавляет journal-trust и уточняет приоритет источников `actual`.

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

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [REC-01 — config reconcile mode](stories/STORY-SCR-CAPY-REC-01-reconcile-mode-config/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md) | — | pipeline | 🟢 Done (pkg-000029, P3 2026-10-20T11:39:35Z) |
| 02 | [REC-02 — journal actual](stories/STORY-SCR-CAPY-REC-02-journal-actual-engine/STORY-SCR-CAPY-REC-02-journal-actual-engine.md) | REC-01 | pipeline | 🟢 Done (pkg-000030, P3 2026-10-20T11:47:54Z) |
| 03 | [REC-03 — action 2 wire](stories/STORY-SCR-CAPY-REC-03-action2-wire-warn/STORY-SCR-CAPY-REC-03-action2-wire-warn.md) | REC-02 | pipeline | 🟢 Done (pkg-000033, P3 2026-10-20T11:55:46Z) |
| 04 | [REC-04 — tests + manual](stories/STORY-SCR-CAPY-REC-04-tests-and-manual/STORY-SCR-CAPY-REC-04-tests-and-manual.md) | REC-03 | pipeline | 🟢 Done (pkg-000034, P3 2026-10-20T12:03:34Z) |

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
