# Package INDEX — capybara-capability-catalog

**Epic:** [EPIC-SCR-CAPY-CAT.md](EPIC-SCR-CAPY-CAT.md)  
**Parent REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md)  
**Architecture:** [`../../architecture/06-role-scoped-capability-catalog/00-overview.md`](../../architecture/06-role-scoped-capability-catalog/00-overview.md)  
**Materialized:** `2026-11-20T13:19:08Z`

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| CAT-01 | CatalogAlias + seed map | Done (P3 2026-11-20T14:20:09Z) | — (soft: ROLE-02) |
| CAT-02 | Deny-always mint/deploy + alias bind order | Done (P3 2026-11-20T14:32:57Z) | CAT-01 |
| CAT-03 | Alias role cases + coexistence | Done (P3 2026-11-20T14:48:07Z) | CAT-01, CAT-02 |

**Порядок:** 01 → 02 → 03.

**Operator lock:** Alias layer (not full §3 expand) · seed from REQ §0 / arch-01 · deny-always mint/deploy · AC-C02 residual honesty · modules+tests first.
