## Task workspace — `task-scr-capybara-t02-debt-summary-bastian-tristan-after-seam`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done · P3 `2026-12-21T11:05:42Z`
**Wave:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T t02 · AC-H15-02
**Scaffolded:** `2026-12-21T11:00:53Z`
---

## Task: runtime — `debt.summary` bastian/tristan after LPOST-15 + backfill

### Purpose
After LPOST-15 and that local backfill (or a recorded no-op if no NULL repay remains): `debt.summary` bastian/tristan no longer `EDEBT_CORRUPT` because of these repay rows (AC-H15-02).

### Code Facts
- Rerun FAIL: [`mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`](../../../../../../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md) E10 L47 · E11 L48 `EDEBT_CORRUPT`
- Remainder fail-closed: [`debtProjection.js`](../../../../../../../packages/core/src/debt/debtProjection.js) L98–103 · `repay-settled` only
- Read map post-LPOST-15: [`section4JournalRead.js`](../../../../../../../packages/core/src/journals/section4JournalRead.js) L18

### AC/DoD
- [x] AC-H15-02: after LPOST-15 + backfill (or recorded no-op) summary of the two wallets does not fail on these repay

### Where to change (execute)
- Host MCP `debt.summary` for bastian/tristan · local contour `127.0.0.1:18080` · dumps `/tmp` only

### Verification
```bash
curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:18080/health
# MCP debt.summary evidence in new mhard15-* file (execute wave)
```