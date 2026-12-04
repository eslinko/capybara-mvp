## Task workspace — `task-scr-capybara-t04-manual-smoke-gate`

- Story: [`../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`](../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000014-20261012-capy-mint-03-wire`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-03 · t04  
**Scaffolded:** 2026-10-12T10:23:50Z  
**Closed:** 2026-10-12T10:28:20Z  
---

## Task: manual smoke + story gate

### Цель
T2 подтверждён структурно; deploy scripts не тронуты.

### Code Facts
- Deploy scripts на диске: `capybara/scripts/deploy.js`, `capybara/scripts/delpoy-family-token.js`. Эта волна их не меняет.
- Gate: [`../story-acceptance-gate-STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`](../story-acceptance-gate-STORY-SCR-CAPY-MINT-03-wire-html-to-module.md) Result PASS.

### AC/DoD
- [x] (P0) Checklist в verification: form renders; validation errors still show; (optional live) mint tx
- [x] (P0) `deploy.js` / `delpoy-family-token.js` не изменены
- [x] (P0) Story gate Result PASS после `--verify --check-dates`

### Где менять
- acceptance-verification этой task-папки
- story gate (Result/Date только после live verify в P3)

### Out of scope
- Операторская дока (MINT-04); CI Playwright

### Проверка
```bash
rg -n 'CONTRACT_ADDRESS' capybara/scripts/capybara-mint-v2.html
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```
