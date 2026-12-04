## Task workspace — `task-scr-capybara-t08-audit-l1-fail-safe-transfer-gate`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: CAPY-03 P3 functional baseline (t01–t07 done)
- Gap: **GAP-CAPY03-L1** (audit L1)

---
**Приоритет:** P2  
**Сложность:** S  
**Статус:** done (P6 2026-07-01T07:07:39Z)  
**Wave:** `run_mode=capy03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-03-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-03-2026-07-01.md) L1  
---

## Task: fix — fail-safe transfer gate (explicit gfl_reality only)

### Цель
Инвертировать полярность safety-gate: реальный `transfer` **только** при `mode === 'gfl_reality'`; любое иное значение (включая typo при обходе валидации) → mock path, без отправки $CAPY.

### Почему это важно
Сейчас gate «mock → safe, **else → real**» ([`CapyToken.js:115-138`](../../../../../../../lib/capybara/CapyToken.js#L115)). CLI защищён `loadAndValidateConfig`, но defense-in-depth требует: неизвестный mode не должен слать деньги.

### Факты из кода
1. Mock-only branch: [`CapyToken.js:115`](../../../../../../../lib/capybara/CapyToken.js#L115) `if (this.mode === 'mock')` → else real send.
2. Sweep mock check: [`SweepToParentAction.js:159`](../../../../../../../lib/capybara/actions/SweepToParentAction.js#L159) `config.mode === 'mock'`.
3. `resolveCapyMode` returns raw trim without re-check: [`build.js:20-26`](../../../../../../../lib/capybara/config/build.js#L20); validation only in `validateCapybaraEnv` [:54-60](../../../../../../../lib/capybara/config/build.js#L54).
4. Audit closure direction: send only on explicit `gfl_reality`; otherwise mock/refuse.

### Gap / Проблема
Typo-mode (e.g. `realty` if validation bypassed) falls through to real `contractWithSigner.transfer`.

### AC/DoD
- [x] (P0) `CapyToken.transfer` with `mode !== 'gfl_reality'` → **не** вызывает `ethers.Wallet` / `contractWithSigner.transfer`.
- [x] (P0) `mode === 'gfl_reality'` → текущее реальное поведение без регрессии (48 tests baseline).
- [x] (P0) `SweepToParentAction` mock shortcut aligned: `isMockMode = config.mode !== 'gfl_reality'`.
- [x] (P1) Unit test: `CapyToken` constructed with `mode: 'typo'` directly → no contract transfer, synthetic/mock path.

### Где менять код
- `scripts/lib/capybara/CapyToken.js` — invert `transfer` gate
- `scripts/lib/capybara/actions/SweepToParentAction.js` — `isMockMode` polarity
- `scripts/tests/unit/capybara/capy-mode.test.js` — fail-safe typo-mode test

### Out of scope
- Case-normalization of `CAPY_MODE` (audit I2 — intentional strict)
- CAPY-02 banner for future write actions (audit I1)
- Story gate reopen (functional AC met; L1 is defense-in-depth)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/capy-mode.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
