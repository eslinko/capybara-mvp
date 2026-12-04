# Roles / ACL / catalog — отложенные доработки (до и после MCP)

**Profile:** `capybara`  
**UTC:** `2026-11-27T21:06:39Z`  
**Зачем документ:** зафиксировать **всё по правам/ролям**, что ещё нужно внимательно отработать. Прогон live ACL **не** делается в этой поставке docs — отложен оператором («прогнать и зафиксировать позже»).  
**Найти после MCP:** ссылка из Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 2 / Phase 4 / Phase 5 · requirements [`INDEX.md`](../requirements/INDEX.md) Phase 2 checklist.

> **Soft≠Live · analysis.mdc:** этот файл = backlog honesty, **не** Pass и **не** Accept. Name ≠ create новых epic trees / MCP REQ здесь.

---

## 0. Контекст (факт на дату)

| Факт | State |
|------|--------|
| Семья live в Postgres | Present — founder + Tristan + Bastian (`fam-4f20746e4f2cb41c` class cast) |
| Miguel co-parent | Deferred (нет кошелька) |
| Probe `/v1/capabilities/profile.self` | Soft Present (EDGE-03) |
| Live unauth deny | **Pass** — [`evidence/live-acl-profile-self-unauth-deny-result.md`](evidence/live-acl-profile-self-unauth-deny-result.md) |
| Live founder / child allow | **Residual** — [`evidence/live-acl-profile-self-residual.md`](evidence/live-acl-profile-self-residual.md) (каст memberships теперь Present — evidence ещё не обновляли) |
| REQ-08 Accepted / Phase 2 Done | **Not** claimed |
| Полный каталог §3 в `ALLOW_BY_ROLE` | **Absent** (REQ-06 residual) |

Чеклист прогона (когда оператор скажет «прогоняем»): [`LIVE-ACL-PROFILE-SELF-PROOF.md`](LIVE-ACL-PROFILE-SELF-PROOF.md).

---

## 1. Блок A — Live ACL proof (мало нового кода; много аккуратности)

**Цель Phase 2 gate:** AC-I01/I02 на живом host + evidence → путь к Accept REQ-08.

| # | Доработка | Тип | Заметка |
|---|-----------|-----|---------|
| A1 | Live founder `profile.self` **allow** с Bearer родителя | Прогон + evidence Pass | Семья уже есть; нужен свежий Bearer (Sign/verify) |
| A2 | Live Tristan `profile.self` (child) | Прогон + evidence | Ожидание: allow по coarse catalog / deny на parent-only |
| A3 | Live Bastian `profile.self` (child) | Прогон + evidence | То же |
| A4 | Обновить Residual → Pass rows | Docs evidence | Заменить [`live-acl-profile-self-residual.md`](evidence/live-acl-profile-self-residual.md) или новый dated Pass |
| A5 | Unauth deny re-smoke (опц.) | Прогон | Уже Pass — повторить после redeploy если gate Accept |
| A6 | Не ставить REQ-08 Accepted без A1 (+ желательно A2/A3) | Process | AC-I06 |

**Не путать с:** полной матрицей долг/аванс/пул на host HTTP — probe сейчас минимальный (`profile.self`), не Express CRUD.

---

## 2. Блок B — Каталог ролей / fine ACL (много работы; внимательно)

Источник: [`../requirements/06-role-scoped-capability-catalog.md`](../requirements/06-role-scoped-capability-catalog.md) · alias CAT Soft Present · **full expand Absent**.

| # | Доработка | Тип | Заметка |
|---|-----------|-----|---------|
| B1 | Operator accept Phase 0 REQ-03…06 | Process | Модули Done ≠ Accept |
| B2 | **AC-C02 residual:** child + coarse `debt` может пройти RoleGate на `debt.create` — fine child-deny incomplete | Product/code | Не закрывать «ролями ок» без явного решения |
| B3 | Решение: full §3 ids → `ALLOW_BY_ROLE` **или** оставить alias forever | Product lock | MCP ACL = §3 ids via alias path (AC-C06) пока expand Absent |
| B4 | RoleGate id `family.invite_member` vs alias → `family.members_settings` | Honesty / optional invent | Сейчас alias Present; не invent id без lock |
| B5 | Mapped `advance.*` / `family.overview` в runtime | Absent | Отдельная волна после lock |
| B6 | Deny-always mint/deploy уже Present | Soft | Не ломать при expand |
| B7 | Live probes **не** только `profile.self`: выборочные capability ids parent vs child | Later | После B3; иначе MCP унаследует дыры |
| B8 | Miguel `role=parent` equal rights | Cast later | Когда кошелёк; ACL parent×2 |

**Порядок осторожности:** B3 (lock) → B2 close или labeled Accept-with-residual → B7 live → только потом «роли готовы для MCP».

---

## 3. Блок C — Связка с Postgres / redeploy (рядом, не «права», но gate Phase 3)

| # | Доработка | Заметка |
|---|-----------|---------|
| C1 | Live Pass: membership/invite после Railway redeploy | PGDUR-05 / EDGE-08 Residual |
| C2 | Live Pass: journal primary read | PGDUR-05 |
| C3 | Evidence live family cast (founder+kids) | Можно оформить отдельно; Soft≠Live ≠ REQ-12 Accept |
| C4 | AUTH-07 / PGDUR-06 / EDGE-13 Soft hygiene | Если ещё не полностью на проде — не смешивать с ACL Accept |

---

## 4. Когда возвращаться (после MCP или перед)

| Момент | Что обязательно |
|--------|------------------|
| **Перед Accept REQ-08 / Phase 2 Done** | Блок A (минимум A1; A2–A3 желательны — каст уже есть) |
| **Перед «MCP ACL = роли готовы»** | Блок B (особенно B2–B3); иначе Skill обойдёт fine deny |
| **Перед Accept REQ-12** | Блок C |
| **После MCP (если MCP стартовали на coarse alias)** | Вернуться к B7 + expand; этот файл — якорь |

---

## 5. MCP — REQ-13 Draft Present

**REQ:** [`../requirements/13-mcp-family-tools-and-skill.md`](../requirements/13-mcp-family-tools-and-skill.md) — Draft `2026-11-27T21:14:37Z` · implement Absent · Soft≠Live.

| Вопрос | State |
|--------|--------|
| Один REQ на старт? | **Да** — REQ-13 (tools + ACL + thin Skill) |
| Child tools | **Deferred** — не в REQ-13; вернуться сюда §2 после parent MCP |
| 51/52 | Forbidden в REQ-13 (не tools) |
| Сложность | ≈ REQ-08; меньше 08+09+10; больше REQ-07 |
| После MCP | B7 fine probes + catalog expand — этот файл якорь |

---

## 6. Cross-links

| Doc | Role |
|-----|------|
| [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) | Target Path Phase 2/4/5 |
| [`../requirements/08-identity-http-edge-on-host.md`](../requirements/08-identity-http-edge-on-host.md) | AC-I01/I02/I06 |
| [`../requirements/06-role-scoped-capability-catalog.md`](../requirements/06-role-scoped-capability-catalog.md) | AC-C02…C06 residual |
| [`LIVE-ACL-PROFILE-SELF-PROOF.md`](LIVE-ACL-PROFILE-SELF-PROOF.md) | Прогон когда скажут |
| [`FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 6 | ACL в сценарии |
| [`СЕМЬЯ-ОНБОРДИНГ-ПРОСТЫМИ-СЛОВАМИ.md`](СЕМЬЯ-ОНБОРДИНГ-ПРОСТЫМИ-СЛОВАМИ.md) | Человек-путь |
