# 07 — Railway family host (Phase 1)

Дата: 2026-11-21  
Источник: Target ROADMAP Phase 1 · operator lock (project Capybara; health + deployable entry) · arch-04 packaging pointer  
Status: **Accepted Phase 1** (operator 2026-11-21) — AC-H01…H06; remote health Present  
Profile: `capybara` · focus `capybara/`  
Related: [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 1 · [`04-dual-auth-wallet-supabase-user.md`](04-dual-auth-wallet-supabase-user.md) · Phase 2 live identity [`08-identity-http-edge-on-host.md`](08-identity-http-edge-on-host.md) · [`09-live-supabase-auth-port.md`](09-live-supabase-auth-port.md) · [`10-wallet-address-proof-client.md`](10-wallet-address-proof-client.md) · [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) · parent PRD · packaging arch [`../architecture/04-dual-auth-wallet-supabase-user/04-runtime-packaging-verify-env.md`](../architecture/04-dual-auth-wallet-supabase-user/04-runtime-packaging-verify-env.md) · overview [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)  
Architecture: [`../architecture/07-railway-family-host/00-overview.md`](../architecture/07-railway-family-host/00-overview.md) · interview [`../analysis/zeya888.target-tech-arch-interview-07-railway-family-host-2026-11-21.md`](../analysis/zeya888.target-tech-arch-interview-07-railway-family-host-2026-11-21.md)  
Interview: Phase 1 locks 2026-11-21 (topology MVP one project; health gate; auth live → Phase 2) · tech-arch auto UX/arch 2026-11-21T12:39:32Z · accept `2026-11-21T13:43:45Z`

Пометка: **deployability** Phase 1 — remote process + health + secrets server-side. Не реализует MCP/Skill, live DualAuth на хосте, journals→Supabase. Live DualAuth / wallet / Supabase Auth = **Phase 2** (REQ-08…10).

---

## 0. Verified as-is (post Phase 1 Done)

| Seam | Fact |
|------|------|
| Production start | `npm start` → [`../host/start.js`](../../host/start.js) Present |
| HTTP health | `GET /health` → `{"ok":true}` ([`../host/health.js`](../../host/health.js)) Present |
| Packaging | [`../railway.toml`](../../railway.toml) RAILPACK + `startCommand` / `healthcheckPath=/health` Present; Dockerfile on disk unused for Git deploy |
| Railway product host | Present — project **Capybara** + service **host**; public `https://capybara-mvp.up.railway.app/health` → 200 |
| AUTH / ROLE / INV / CAT modules | Present in-process; HTTP auth edge / live Supabase / wallet client = Phase 2 residual (REQ-08…10) |

---

## 1. Назначение

Сделать Capybara **deployable** на Railway как family host process: удалённый Node (или эквивалент) процесс с проверяемым health, секретами только на сервере, без product money keys в browser/ChatGPT — чтобы Phase 2+ могли навесить live dual-auth / ACL на тот же entry.

---

## 2. Подтверждённые решения

| Область | Требование |
|---|---|
| Platform | Railway |
| Topology MVP | **Один** Railway project **Capybara** + **один** service (family host). Per-family multi-service scaling — later / Phase 2+ note, не Phase 1 AC invent |
| Surface | Deployable **production entry** + **health** endpoint (gate: remote health OK) |
| Secrets | Только server-side env; не в Git; не bake в image как production proof |
| Money keys | Не в browser / ChatGPT |
| Packaging | Git ownership ≠ image packaging; verify = production entry, не только `npm test` |
| Auth / wallet UI | Full live DualAuth HTTP edge / MetaMask-class UI — **Phase 2** (REQ-08…10), не Phase 1 Done |
| Core modules | Host may load in-process `packages/core` when Present; Phase 1 gate не требует live gated family calls |

---

## 3. Out of scope

- Live DualAuthGate product proof on host / wallet UI — Phase 2 (REQ-08…10)  
- MCP tools / ChatGPT Skill — Phase 4  
- Journals → Supabase — Phase 3  
- Express CRUD family API as product contract  
- Custody / money-sign (PRD O-02)  
- Inventing multi-family Railway fleet in Phase 1  

---

## 4. Acceptance

| ID | Результат | Status |
|---|---|---|
| AC-H01 | Remote health on Railway family host returns OK (ROADMAP Phase 1 gate) | Accepted — `GET https://capybara-mvp.up.railway.app/health` → 200 `{"ok":true}` |
| AC-H02 | Required secrets are server-side env only — not committed in Git; health must not leak secrets | Accepted |
| AC-H03 | Named production start command exists and is what deploy runs (not CLI-only residual) | Accepted — `npm start` |
| AC-H04 | Green unit/`npm test` alone does **not** count as Phase 1 host Done | Accepted (remote health required) |
| AC-H05 | No product money / pool private keys required in browser or ChatGPT for this phase | Accepted |
| AC-H06 | Railway project/service topology for MVP = one Capybara project + one host service (documented); per-family fleet not required for Phase 1 Done | Accepted |

---

## 5. Named paths (Present after Phase 1 implement)

- Production host entry: [`../../host/`](../../host/) (`start.js` / `server.js` / `health.js`)  
- Packaging: [`../../railway.toml`](../../railway.toml) (RAILPACK / Git deploy)  
- Documented start: `npm start` wired on Railway service `host`
