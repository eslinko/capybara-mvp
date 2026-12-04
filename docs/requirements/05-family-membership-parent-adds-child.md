# 05 — Family membership: parent adds child (and co-parents)

Дата: 2026-11-19  
Источник: Phase 0 interview (Capybara V / operator) · parent PRD §13  
Status: Draft — INV-01…03 **Done** (core Invite modules); opaque token / `family.invite_member` id / Railway residual  
Profile: `capybara` · focus `capybara/`  
Related: [`03-family-roles-and-capability-matrix.md`](03-family-roles-and-capability-matrix.md) · [`04-dual-auth-wallet-supabase-user.md`](04-dual-auth-wallet-supabase-user.md) · [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) · durability [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · Target ROADMAP Phase 0 · membership [`../../packages/core/src/membership/`](../../packages/core/src/membership/) · roleGate [`../../packages/core/src/roleGate/`](../../packages/core/src/roleGate/) · auth [`../../packages/core/src/auth/`](../../packages/core/src/auth/) · invite [`../../packages/core/src/invite/`](../../packages/core/src/invite/) · ROLE epic [`../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md`](../tasks/epics/EPIC-SCR-CAPY-ROLE/EPIC-SCR-CAPY-ROLE.md) · AUTH epic [`../tasks/backlog-stories/capybara-dual-auth/EPIC-SCR-CAPY-AUTH.md`](../tasks/backlog-stories/capybara-dual-auth/EPIC-SCR-CAPY-AUTH.md)  
Implement: [`../tasks/backlog-stories/capybara-family-invite/INDEX.md`](../tasks/backlog-stories/capybara-family-invite/INDEX.md) · epic [`../tasks/backlog-stories/capybara-family-invite/EPIC-SCR-CAPY-INV.md`](../tasks/backlog-stories/capybara-family-invite/EPIC-SCR-CAPY-INV.md) · wave [`../tasks/run-reports/operator-waves/wave-20261120-capy-inv.md`](../tasks/run-reports/operator-waves/wave-20261120-capy-inv.md)  
Architecture: [`../architecture/05-family-membership-parent-adds-child/00-overview.md`](../architecture/05-family-membership-parent-adds-child/00-overview.md) · auth arch [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)  
Interview report (tech-arch): [`../analysis/zeya888.target-tech-arch-interview-05-family-membership-parent-adds-child-2026-11-20.md`](../analysis/zeya888.target-tech-arch-interview-05-family-membership-parent-adds-child-2026-11-20.md)  
Interview: dialog lock 2026-11-19 (M1–M6 + Q1–Q3); tech-arch decisions auto-accepted 2026-11-20T10:25:55Z

---

## 0. Verified runtime (as-of INV Done)

### ROLE + AUTH seams (unchanged)

| Seam | Fact |
|------|------|
| Create-membership primitive | `MembershipStore.addMembership` — [`../../packages/core/src/membership/MembershipStore.js`](../../packages/core/src/membership/MembershipStore.js) |
| Parent gate capability | `family.members_settings` — [`../../packages/core/src/roleGate/capabilities.js`](../../packages/core/src/roleGate/capabilities.js) (REQ-06 id `family.invite_member` still Absent) |
| Dual-auth bind | [`../../packages/core/src/auth/`](../../packages/core/src/auth/) |

### INV modules (Present)

Barrel: [`../../packages/core/src/invite/`](../../packages/core/src/invite/) ([`index.js`](../../packages/core/src/invite/index.js)).

| Seam | Path / fact |
|------|-------------|
| Invite entity | `InviteStore` — logical `{ from, to, role, familyId }` (open \| accepted); no opaque invite token |
| createInvite | `createInvite` — DualAuthGate before RoleGate `family.members_settings`; bootstrapped family; co-parent = `role=parent` |
| Lookup | `findOpenInviteByTo(to[, familyId])` |
| Bind / accept | `bindInviteeAndAccept` — AUTH proof on `to` → active Membership with Invite.role + `userId` |
| Pre-accept caps | `assertInviteeNoFamilyCaps` — open Invite ≠ family capabilities |
| CLI residual | `INVITE_CLI_RESIDUAL_NOTE` — CLI ungated `addMembership` ≠ invite Done |

**Implement honesty vs §3 FR-M01 wording:** product text may say «pending membership»; **code** = Invite open→accepted + Membership on accept (not a separate pending-membership row).

**Still Absent (do not claim Done):** opaque invite token; RoleGate id `family.invite_member`; soft-disable / hard delete; Railway host; CLI product invite Done (residual).

---

## 1. Назначение

Описать состав семьи и онбординг: ребёнка (и дополнительных родителей) **добавляет parent** по заранее созданному wallet address; при первом dual-auth invitee получает Supabase user с **ролью, заданной в invite**.

---

## 2. Подтверждённые решения

| Область | Требование |
|---|---|
| Кто добавляет | Только membership `parent` в этой семье |
| Child address-first | Сначала ребёнку создают address в wallet; parent **указывает этот address** при добавлении |
| Invite payload | Фиксирует `address` + `role` (`child` \| `parent`) + family |
| Первый вход invitee | Dual-auth по invited address → create/link Supabase user с ролью из invite |
| До bind | Family capabilities invitee недоступны |
| Co-parent | Добавляется **тем же паттерном по address**, что и child |
| После bootstrap | Все участники кроме founder — **только invite**; повторный bootstrap запрещён |
| Role change | Невозможна (REQ-03) |
| Удаление | Не удалять участника с потерей финансовой истории в Phase 0 (PRD §13); soft-disable / later |

---

## 3. Логические сценарии

### FR-M01. Parent добавляет ребёнка

1. Parent (auth + role=parent) вводит display name (опционально) и **child wallet address**.  
2. Система создаёт **Invite** (`from`/`to`/`role`/`familyId`; implement Present — §0); логически «ожидает bind» (не путать с отдельной pending-membership row в коде).  
3. Ребёнок в своём wallet подписывает challenge этим address (REQ-04).  
4. Bind user ↔ membership с ролью из Invite; capabilities по каталогу child (REQ-06).

### FR-M02. Parent приглашает co-parent

Как FR-M01 с role=`parent` на invite. После bind — равные права parent (REQ-03).

### FR-M03. Отказы

- Address уже занят другой ролью / другим membership, нарушающим address↔role 1:1 → отказ.  
- Non-parent пытается invite → отказ.  
- Повторный bootstrap на живой семье → отказ.

---

## 4. Out of scope

- Dual-auth crypto details — REQ-04  
- Capability list — REQ-06  
- Address rebind / recovery — ROADMAP deferred  
- Hard delete member with history wipe — forbidden in Phase 0  

---

## 5. Acceptance

| ID | Результат |
|---|---|
| AC-M01 | Только parent создаёт invite |
| AC-M02 | Invite child требует указанный wallet address (созданный заранее) |
| AC-M03 | Первый dual-auth по invited address создаёт user с ролью invite |
| AC-M04 | Co-parent invite использует тот же address-first паттерн |
| AC-M05 | После bootstrap новые члены только через invite |
| AC-M06 | До bind invitee не получает family capabilities |
| AC-M07 | Нет capability смены роли membership |
