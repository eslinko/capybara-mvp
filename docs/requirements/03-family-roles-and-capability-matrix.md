# 03 — Family roles and capability matrix

Дата: 2026-11-19  
Источник: Phase 0 interview (Capybara V / operator) · parent PRD  
Status: Draft — ROLE-01…04 **Done** (core implement); product AC remain operator-accepted  
Profile: `capybara` · focus `capybara/`  
Related: [`../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md`](../product/CAPYBARA-FAMILY-MVP-PRODUCT-REQUIREMENTS.md) §5 · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 0 · siblings [`04-dual-auth-wallet-supabase-user.md`](04-dual-auth-wallet-supabase-user.md), [`05-family-membership-parent-adds-child.md`](05-family-membership-parent-adds-child.md), [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md)  
Implement: [`../tasks/backlog-stories/capybara-family-roles/INDEX.md`](../tasks/backlog-stories/capybara-family-roles/INDEX.md) · epic [`../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md`](../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md) · wave [`../tasks/run-reports/operator-waves/wave-20261119-capy-role.md`](../tasks/run-reports/operator-waves/wave-20261119-capy-role.md)  
Architecture: [`../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../architecture/03-family-roles-and-capability-matrix/00-overview.md)  
Interview report (tech-arch): [`../analysis/zeya888.target-tech-arch-interview-03-family-roles-and-capability-matrix-2026-11-19.md`](../analysis/zeya888.target-tech-arch-interview-03-family-roles-and-capability-matrix-2026-11-19.md)  
Interview: dialog lock 2026-11-19 (R1–R8 + Q1–Q3); tech-arch decisions auto-accepted 2026-11-19T21:10:50Z

Пометка: логический продуктовый контракт Phase 0. Subject domain Debt/Advance остаётся в REQ-01/02; этот документ задаёт **роли и матрицу полномочий**. Full REQ-06 catalog / Railway — siblings и фазы 1+. Dual-auth **modules** — REQ-04 / [`../../packages/core/src/auth/`](../../packages/core/src/auth/). Invite **modules** — REQ-05 / [`../../packages/core/src/invite/`](../../packages/core/src/invite/) (INV Done).

---

## 0. Verified runtime (as-of ROLE Done)

| Seam | Path / fact |
|------|-------------|
| Membership / ActorContext | [`../../packages/core/src/membership/`](../../packages/core/src/membership/) (`MembershipStore.js`, `actorContext.js`, …) — in-memory; persistence Unknown → REQ-04 |
| RoleGate | [`../../packages/core/src/roleGate/`](../../packages/core/src/roleGate/) · wired via `runWithRoleGate` in [`../../packages/core/src/actions/index.js`](../../packages/core/src/actions/index.js) |
| §3 capability ids in code | [`../../packages/core/src/roleGate/capabilities.js`](../../packages/core/src/roleGate/capabilities.js) (coarse §3 rows; full REQ-06 catalog **not** in code — see REQ-06 divergence) |
| CLI wallet adapter | [`../../packages/core/src/membership/walletRegistryAdapter.js`](../../packages/core/src/membership/walletRegistryAdapter.js) |
| Attribution (representative) | [`../../packages/core/src/membership/attribution.js`](../../packages/core/src/membership/attribution.js) · [`../../packages/core/src/actions/ActivityPayoutAction.js`](../../packages/core/src/actions/ActivityPayoutAction.js) (`resolveValidatedBy`) |

**AUTH modules Present (not this REQ):** [`../../packages/core/src/auth/`](../../packages/core/src/auth/) — see REQ-04.  
**INV modules Present (not this REQ):** [`../../packages/core/src/invite/`](../../packages/core/src/invite/) — see REQ-05.

**Still Absent:** Railway host, full REQ-06 id set in RoleGate, live Supabase client / live host proof (residual — REQ-04), RoleGate id `family.invite_member` (createInvite gated by `family.members_settings`).

---

## 1. Назначение

Зафиксировать модель ролей parent/child, принципы доступа и матрицу полномочий из PRD §5 так, чтобы целевой runtime и CLI-наследство опирались на один контракт — без урезания до «логина ради логина».

Детальная развёртка capabilities (вкл. advance, pool outs, history) — [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md).

---

## 2. Подтверждённые решения

| Область | Требование |
|---|---|
| Роли | Ровно две: `parent` \| `child` |
| Родители | ≥1 в семье; продуктовые права **равны** на пул и всех детей семьи |
| Дети | ≥1; имена Tristan/Bastian — данные, не ограничение модели |
| Enforcement | Роль проверяется **на действии**, не только при отображении UI |
| Изоляция ребёнка | Только свои данные; подмена идентификатора → отказ |
| Атрибуция | Каждое parent-действие атрибутируется конкретному исполнителю |
| UI skin | Смена вида интерфейса ≠ повышение прав |
| Multi-family | Один user **может** иметь membership в нескольких семьях (сценарий разведённых родителей) |
| Address ↔ role | Один address → **одна** роль глобально (возраст влияет на роль; возраст не вариативен). Запрет: один address = parent в семье A и child в семье B |
| Смена роли | **Невозможна** (child↔parent). Не в Phase 0 и не как продуктовый сценарий MVP |

---

## 3. Матрица полномочий (SSOT из PRD §5.2)

| Возможность | Родитель | Ребёнок |
|---|---|---|
| Баланс общего пула | Просмотр и управление | Не требуется в MVP |
| Балансы детей | Все дети своей семьи | Только собственный |
| Фиксированная / учебная / дневная выплата | Создание и подтверждение | Просмотр собственных |
| Учебные записи | Создание и просмотр для всех детей | Просмотр собственных |
| Возврат CAPY родителю | Инициирование разрешённого списания | Инициирование собственного перевода |
| Списание с нескольких детей | Да | Нет |
| Долги | Полное управление (create и пр.) | Просмотр и собственное погашение |
| Прощение, штрафы, санкции | Да | Только просмотр своих |
| Запрос на обналичивание | Просмотр и исполнение семейных запросов | Создание и просмотр собственных |
| Личный профиль | Настройка своего | Настройка своего |
| Состав и настройки семьи | Одинаковые права у всех родителей | Нет |
| Семейный журнал | Да | Только собственная история |

Равные продуктовые права родителей **не** означают автоматически право on-chain подписи пула (см. PRD; custody — later / O-02).

Расширение (advance, любые выводы из пула, child history all own ops) — REQ-06.

---

## 4. Out of scope

- Dual-auth механика, bootstrap pool+founder, invite flow — REQ-04 / REQ-05  
- Capability catalog table — REQ-06  
- Railway, journals→Supabase, MCP/Skill, address rebind — ROADMAP Phase 1+ / Deferred  
- Предметные правила Debt/Advance/Cashout — PRD + REQ-01/02  

---

## 5. Acceptance (Phase 0 / roles)

| ID | Результат |
|---|---|
| AC-R01 | В модели только роли `parent` и `child` |
| AC-R02 | ≥2 parent и ≥2 child поддерживаются без зашитых имён |
| AC-R03 | Родители одной семьи имеют одинаковые продуктовые права на пул и детей |
| AC-R04 | Ребёнок не получает чужие данные при подмене id |
| AC-R05 | Parent-действие несёт id конкретного исполнителя |
| AC-R06 | User может состоять в нескольких семьях |
| AC-R07 | Один address не может нести разные роли (даже в разных семьях) |
| AC-R08 | Capability смены роли отсутствует |
| AC-R09 | Матрица §3 совпадает с PRD §5.2; расхождения только через явный апдейт REQ + PRD |
