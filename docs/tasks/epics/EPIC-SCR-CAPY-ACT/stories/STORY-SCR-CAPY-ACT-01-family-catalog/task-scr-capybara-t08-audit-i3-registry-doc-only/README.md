## Task workspace — `task-scr-capybara-t08-audit-i3-registry-doc-only`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: ACT-01 P3 Done; audit GAP-CAPYACT01-I3
- Wave: `run_mode=capyact01_audit_followup` (pkg-000008 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** done (P6 2026-09-28T13:51:25Z)  
**Wave:** `capyact01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md) · GAP-CAPYACT01-I3  
---

## Task: docs — registry arrays documentation-only

### Цель
В `capybara/config/family-catalog/README.md` явно: корневые `metricRules`/`payoutRules` — documentation/registry only; resolve читает inline `metricRule`/`payoutRule` на system / overrides / templates.

### Почему это важно
Дублирование id в JSON без lookup → риск дрейфа при ручном edit (audit I3).

### Факты из кода / диска
1. `systems.json` содержит `metricRules`/`payoutRules` arrays.
2. [`resolve.js`](../../../../../../../packages/core/src/family-catalog/resolve.js) — только inline fields.
3. Current README one-liner lacks registry note: [`config/family-catalog/README.md`](../../../../../../../config/family-catalog/README.md).

### Gap / Проблема
GAP-CAPYACT01-I3 — unused registry undocumented.

### AC/DoD
- [x] (P0) README states registry arrays = documentation-only; resolve uses inline rules.
- [x] (P0) Do **not** change `resolve.js` / loader contract this wave.
- [x] (P1) Optional: pipeline «Точки в коде» one-line cross-link if needed. — skipped (README sufficient)
- [x] (P0) pkg pointer stays pkg-000008.

### Где менять код
- `capybara/config/family-catalog/README.md`

### Out of scope
- Lookup-by-id implementation; systems.json structural rewrite; CLI action 4

### Проверка
```bash
rg -n 'metricRules|payoutRules|documentation|registry|inline' capybara/config/family-catalog/README.md
```
