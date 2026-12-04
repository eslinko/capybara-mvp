## Task workspace — `task-scr-capybara-t03-export-config-fields`

- Story: [`../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`](../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-01 · t03  
**Scaffolded:** 2026-10-20T11:36:35Z  
**Closed:** 2026-10-20T11:39:35Z  
---

## Task: Export config fields

### Цель
`reconcileMode` + `actualSource` (или эквивалент).

### Interview lock
Q0–Q3=A. Export the parsed mode and the derived source from `buildConfigFromEnv`. Keep CommonJS `module.exports`.

### Code Facts
- `buildConfigFromEnv` returns mode, scanner keys, chain id, wallets, and daily rates. It does not return `reconcileMode` or `actualSource`.
- `module.exports` lists `buildConfigFromEnv` and `resolveScannerApiKey` and does not export a reconcile helper yet.
- Export the two fields on the config object. Export the pure helpers if tests need them. Do not change `reconcileEngine.js`.

### AC/DoD
- [x] Config экспортирует reconcile mode + derived `actualSource`

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Логика чтения NDJSON (REC-02)
- Текст WARN (REC-03)

### Проверка
Unit reads `config.reconcileMode` and `config.actualSource`.
