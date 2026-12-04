# 06 — Role-scoped capability catalog

Дата: 2026-11-19  
Источник: Phase 0 interview (Capybara V / operator) · PRD §5.2 / §6 / §8–14 · REQ-01/02  
Status: Draft — CAT-01…03 **Done** (CatalogAlias modules); §3 product SSOT; coarse `ALLOW_BY_ROLE` ≠ full §3 expand; AC-C02 fine residual  
Profile: `capybara` · focus `capybara/`  
Related: [`03-family-roles-and-capability-matrix.md`](03-family-roles-and-capability-matrix.md) · [`01-child-debt-accounting.md`](01-child-debt-accounting.md) · [`02-activity-payout-advance.md`](02-activity-payout-advance.md) · Phase 4 MCP consume [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) (Draft · AC-C06) · parent PRD · Target ROADMAP Phase 0 · RoleGate [`../../packages/core/src/roleGate/`](../../packages/core/src/roleGate/) · ROLE epic [`../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md`](../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md)  
Implement: [`../tasks/backlog-stories/capybara-capability-catalog/INDEX.md`](../tasks/backlog-stories/capybara-capability-catalog/INDEX.md) · epic [`../tasks/backlog-stories/capybara-capability-catalog/EPIC-SCR-CAPY-CAT.md`](../tasks/backlog-stories/capybara-capability-catalog/EPIC-SCR-CAPY-CAT.md) · wave [`../tasks/run-reports/operator-waves/wave-20261120-capy-cat.md`](../tasks/run-reports/operator-waves/wave-20261120-capy-cat.md)  
Architecture: [`../architecture/06-role-scoped-capability-catalog/00-overview.md`](../architecture/06-role-scoped-capability-catalog/00-overview.md) · interview [`../analysis/zeya888.target-tech-arch-interview-06-role-scoped-capability-catalog-2026-11-20.md`](../analysis/zeya888.target-tech-arch-interview-06-role-scoped-capability-catalog-2026-11-20.md)  
Interview: dialog lock 2026-11-19 (catalog Q1–Q3) · tech-arch auto UX/arch 2026-11-20 · CAT stitch `2026-11-21T12:14:58Z`

Пометка: таблица **capability × parent / child / forbidden** — вход для будущего MCP ACL. Без реализации Skill/MCP. Предметные AC Debt/Cashout/Advance остаются в PRD и REQ-01/02; здесь только **ролевой контроль**. Каталог §3 **не** переписывается под code ids без отдельного решения оператора. Runtime bind = **alias layer** (CAT), не full expand в `ALLOW_BY_ROLE`. Live host proof of DualAuthGate→RoleGate/CatalogAlias = **Phase 2** ([REQ-08](08-identity-http-edge-on-host.md)); catalog expand residual остаётся Phase 0 honesty, не Phase 2 invent.

---

## 0. Verified runtime (as-of CAT Done)

### ROLE-02 coarse RoleGate (unchanged set)

Source: [`../../packages/core/src/roleGate/capabilities.js`](../../packages/core/src/roleGate/capabilities.js).

**Frozen code ids (`CAPABILITIES`):** `pool.balance`, `child.balances`, `payout.fixed_edu_daily`, `education.records`, `capy.return_to_parent`, `multi_child.debit`, `debt`, `sanctions`, `cashout.request`, `profile.self`, `family.members_settings`, `family.journal`.

**Deny-always:** `membership.change_role` (`ROLE_MUTATION_CAPABILITY`); **`token.mint` / `token.deploy`** (`TOKEN_MINT_CAPABILITY` / `TOKEN_DEPLOY_CAPABILITY`) — Present (CAT-02 / AC-C05).

**`ALLOW_BY_ROLE`:** parent/child booleans per coarse id above (child false for `pool.balance`, `multi_child.debit`, `family.members_settings`; others true for both where listed). Do **not** treat coarse allow as full §3 fine coverage.

### CAT modules (Present)

Barrel: [`../../packages/core/src/roleGate/`](../../packages/core/src/roleGate/) ([`index.js`](../../packages/core/src/roleGate/index.js)).

| Seam | Path / fact |
|------|-------------|
| CatalogAlias | [`catalogAlias.js`](../../packages/core/src/roleGate/catalogAlias.js) — `resolveCatalogAlias` → mapped \| passthrough \| unmapped \| deny-always \| non-aliased |
| Seed map | [`catalogAliasSeed.js`](../../packages/core/src/roleGate/catalogAliasSeed.js) — `CATALOG_ALIAS_SEED` (+ unmapped / non-aliased / deny-always sets) |
| Bind order | [`runWithCatalogAliasThenRoleGate.js`](../../packages/core/src/roleGate/runWithCatalogAliasThenRoleGate.js) — Alias → `decide` on coarse |
| Invite coexistence | createInvite still gated by `family.members_settings` (INV); §3 `family.invite_member` aliases to that id — no invent RoleGate id |

### Id divergence (REQ-06 §3 → runtime via alias)

Honest mapping only; alias ≠ full catalog expand into `ALLOW_BY_ROLE`.

| REQ-06 catalog id(s) | Code / status |
|---|---|
| `profile.self` | Present coarse + passthrough/seed |
| `family.invite_member` / `family.settings` | Absent as RoleGate ids; **alias Present** → `family.members_settings`; createInvite flow Present (INV) |
| `family.overview` | Unmapped → deny (`CATALOG_UNMAPPED_EXPLICIT`) |
| `pool.view` | Alias → `pool.balance` |
| `pool.payout_out` / charge / transfer / academic.* | Alias → closest coarse (`payout.fixed_edu_daily` / `multi_child.debit` / `capy.return_to_parent` / `education.records`) |
| `debt.*` fine / `debt.sanction` | Alias → `debt` / `sanctions` (coarse); **AC-C02 residual:** child may still pass RoleGate on coarse `debt` for `debt.create` — fine child-deny incomplete (CAT-03 honesty) |
| `advance.*` | Unmapped → deny (prefix) |
| `cashout.*` | Alias → `cashout.request` |
| `history.family` / `history.self` | Alias → `family.journal` |
| `bootstrap.pool_and_founder` | Non-aliased (AUTH bootstrap flow Present) — not a RoleGate capability id |
| `token.mint` / `token.deploy` | Deny-always Present (CAT-02) |

**AC-C06:** alias layer **decided** (arch-06 + CAT) — MCP ACL successors = §3 ids via documented seed/alias path (`CATALOG_ALIAS_SEED` / `resolveCatalogAlias`), not chat text. Full expand into RoleGate ids = separate operator decision (Still Absent).

**Still Absent (do not claim Done):** full §3 ids in `ALLOW_BY_ROLE`; RoleGate id `family.invite_member`; mapped `advance.*` / `family.overview`; Railway host; MCP/Skill implement; operator accept of Phase 0 AC.

---

## 1. Назначение

Расширить матрицу REQ-03 / PRD §5.2 до явного каталога capabilities, покрывающего семейный продукт (выплаты, пул, debt, advance, cashout, история, состав семьи) без фанатичных AC на каждый предметный сценарий.

---

## 2. Подтверждённые решения (поверх матрицы §5.2)

| Область | Требование |
|---|---|
| Вывод из пула | **Только parent:** create debt, create advance, **любые** действия вывода из пула (вкл. выплаты fixed/academic/daily и пр.) |
| Погашение долга | **Child** может погашать свой долг при достаточном балансе; parent — полное управление debt |
| История ребёнка | Child видит **свою** полную историю: долги, выплаты, авансы и прочие свои операции |
| Mint / deploy (51–52) | **Forbidden** обеим ролям в family product (остаётся admin/CLI вне каталога) |
| Формат REQ | Таблицы capability достаточно для ролевого контроля |

---

## 3. Каталог capabilities

Легенда доступа: `P` = parent · `C` = child · `—` = forbidden / N/A · `C-self` = только собственные данные/операции.

| Capability id | Parent | Child | PRD / notes |
|---|---|---|---|
| `bootstrap.pool_and_founder` | once (founder) | — | REQ-04 |
| `family.invite_member` | P | — | REQ-05 |
| `family.settings` | P | — | §5.2 / §13 |
| `family.overview` | P | — | §6.1 |
| `pool.view` | P | — | §5.2 |
| `pool.payout_out` (fixed / academic / daily / any pool→child) | P | — | §9; interview: any pool out = parent |
| `charge.single` / `charge.group` | P | — | §8 |
| `transfer.child_to_pool` (обычный возврат) | P (allowed debit path) | C-self initiate | §11 |
| `academic.record` | P (all children) | C-self view | §9 |
| `debt.create` / `debt.forgive` / `debt.fine` / `debt.sanction` / `debt.limits` | P | — | §10; interview |
| `debt.repay` | P | C-self (if balance enough) | §10; interview |
| `debt.view` | P (all children) | C-self | §10 |
| `advance.create` / `advance.forgive` / `advance.settle_ops` | P | — | REQ-02; interview parent-only |
| `advance.view` | P | C-self | interview: child sees advances in history |
| `cashout.create` | — | C-self | §12 |
| `cashout.fulfill` / `cashout.view_family` | P | — | §12 |
| `cashout.view_own` | P | C-self | §12 |
| `history.family` | P | — | §14 |
| `history.self` | P (own + as actor) | C-self **all own op types** (debt, payout, advance, …) | interview |
| `profile.self` | P | C | §13 |
| `token.mint` / `token.deploy` (51–52) | — | — | out of family product |

Enforcement: проверка на **действии** по membership role + scope (REQ-03). UI/Skill не является источником прав.

---

## 4. Out of scope

- Реализация MCP tools / ChatGPT Skill  
- On-chain custody / money-sign  
- Изменение предметных правил Debt/Advance (REQ-01/02)  

---

## 5. Acceptance

| ID | Результат |
|---|---|
| AC-C01 | Каталог §3 покрывает PRD §5.2 плюс advance и «any pool out = parent» |
| AC-C02 | Child не может create debt, create advance, payout-from-pool |
| AC-C03 | Child может debt.repay при достаточном балансе (предметные правила — REQ-01) |
| AC-C04 | Child history.self включает долги, выплаты, авансы и прочие свои операции |
| AC-C05 | token.mint / token.deploy forbidden для parent и child в family product |
| AC-C06 | Будущий MCP ACL обязан ссылаться на capability id из §3 (или их преемников), не на текст чата |
