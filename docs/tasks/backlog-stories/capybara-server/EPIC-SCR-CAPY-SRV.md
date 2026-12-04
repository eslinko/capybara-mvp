# EPIC-SCR-CAPY-SRV — HTTP API layer (Express)

> **Профиль:** server · **Префикс story:** `STORY-SCR-CAPY-SRV-*`  
> **Package:** `capybara/packages/server`  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · stories #20–24

## Зачем

Отделить HTTP/API от Vue frontend. Server реюзает `@capybara/core` и отдаёт контракт для CAPYUI stories. Readonly profile не монтирует product-actions routes (R6).

## API contract (v1)

```
GET  /api/health
GET  /api/dashboard
GET  /api/logs
GET  /api/daily-payment/preview
POST /api/product-actions/:key          [local only]
POST /api/product-actions/:key/confirm  [local only]
```

Env: `CAPYBARA_UI_MODE=readonly|local`

## Stories

| # | Story | Depends |
|---|-------|---------|
| 01 | [SRV-01 — server scaffold](STORY-SCR-CAPY-SRV-01-server-scaffold.md) | MIG-01 |
| 02 | [SRV-02 — GET /api/health](STORY-SCR-CAPY-SRV-02-api-health.md) | SRV-01, MIG-05 |
| 03 | [SRV-03 — GET /api/logs](STORY-SCR-CAPY-SRV-03-api-logs.md) | SRV-01, CAPY-06 |
| 04 | [SRV-04 — product actions API](STORY-SCR-CAPY-SRV-04-product-actions-api.md) | SRV-01, CAPY-12, 07–11 |
| 05 | [SRV-05 — GET /api/dashboard](STORY-SCR-CAPY-SRV-05-api-dashboard.md) | SRV-02, CAPY-13 |

## Epic Goal

- [ ] Express app starts; readonly vs local route mounting verified
- [ ] All GET endpoints work without private keys in readonly mode
- [ ] POST product-actions blocked in readonly build

## Зависит от

EPIC-SCR-CAPY-MIG (MIG-01), EPIC-SCR-CAPY-CORE (partial, per story).
