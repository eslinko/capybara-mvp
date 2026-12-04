## Task workspace — `task-scr-capybara-t07-audit-m1-friendly-ru-logging`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t08, t09 (amount logic stable before comms polish)
- Gap: **GAP-CAPY01-M1** (+ L1 test coupling)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-07-01T06:18:25Z)  
**Wave:** `run_mode=capy01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-01-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-01-2026-07-01.md) M1; backlog §«Доработка коммуникации»  
---

## Task: fix / UX — friendly Russian emoji logging for action 1

### Цель
RU+emoji user-facing messages per backlog §«Доработка коммуникации»; human amounts (`1 000 CAPY`); remove English `[CAPY]` tags from user output.

### Почему это важно
Functional sweep works but logs are English structured tags — operator cannot read friendly output for fiat reconciliation with children.

### Факты из кода
1. English log tags: [`SweepToParentAction.js:88`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L88), [:116](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L116).
2. `grep -i "🦫\|перевожу" scripts/lib/capybara/actions/` → **0** hits (audit 2026-07-01).
3. Logger API: [`scripts/lib/utils/Logger.js`](../../../../../../../lib/utils/Logger.js) — `section`/`info`/`success`/`warn`/`error`.
4. Test coupling L1: [`sweep-to-parent.test.js:90`](../../../../../../../tests/unit/capybara/sweep-to-parent.test.js#L90), [:120](../../../../../../../tests/unit/capybara/sweep-to-parent.test.js#L120) assert English strings.

### Gap / Проблема
Comms AC block (2026-07-01) unbuilt; M1 OPEN per audit.

### AC/DoD
- [x] (P0) All user messages action 1 — Russian + emoji + human-readable sums (backlog comms AC #1).
- [x] (P0) Start/success/zero/error in friendly style; no English `[CAPY] …` in user-facing output (comms AC #2).
- [x] (P0) Offline tests remain green; update log-string asserts in `sweep-to-parent.test.js` (comms AC #3, L1).
- [x] (P1) Section header `🦫 Capybara · Вывод $CAPY на родителя` per backlog orientir.

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js` (message strings only — no transfer logic change)
- `scripts/tests/unit/capybara/sweep-to-parent.test.js`

### Out of scope
- Amount validation logic (t08, t09)
- CAPY-02/03 features
- `CAPY_MODE` dry-run (CAPY-03)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -i "🦫\|перевожу" scripts/lib/capybara/actions/SweepToParentAction.js
npm run test:unit -- --grep 'sweep-to-parent'
```
