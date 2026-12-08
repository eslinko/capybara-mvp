# 15 — MCP Live hardening (retrospective after journals cutover)

Дата: `2026-11-28T08:49:00Z`  
Источник: Live MCP smoke `2026-11-28` (family.check Pass · debt.summary empty result · advance.summary deny · confirm Phase A drop) · parent [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) · journals SoT [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md)  
Status: **Draft** — REQ materialize only; wire/schema/alias fixes **Absent** (name ≠ create)  
Profile: `capybara` · focus `capybara/`  
Related: parent MCP [`13-mcp-family-tools-and-skill.md`](13-mcp-family-tools-and-skill.md) · journals cutover **depends-before Live debt/daily Pass** [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) · durability Soft [`12-postgres-family-identity-and-journals.md`](12-postgres-family-identity-and-journals.md) · catalog [`06-role-scoped-capability-catalog.md`](06-role-scoped-capability-catalog.md) · host [`07-railway-family-host.md`](07-railway-family-host.md) · DualAuth edge [`08-identity-http-edge-on-host.md`](08-identity-http-edge-on-host.md) · USER-MANUAL [`../manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md) · MCP checklist [`../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md) · Target [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 4 · Soft backlog [`../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/INDEX.md`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/INDEX.md) · Live hardening backlog [`../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md)  
Architecture: [`../architecture/15-mcp-live-hardening/00-overview.md`](../architecture/15-mcp-live-hardening/00-overview.md) (system 00–03) · interview [`../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md) — target tech arch Present; wire/schema/alias/stubs/money code · REQ-15 backlog · evidence **Absent** (name ≠ create)

Пометка: follow-on к REQ-13 после Live smoke. **Не** invent Phase 4 Done. Implement **после** REQ-14 Accept (иначе debt/daily Pass врёт про journal SoT). Soft≠Live.

---

## 0. Verified as-is (`2026-11-28` Live smoke)

| ID | Observation | Code / seam fact |
|----|-------------|------------------|
| H1 | `debt.summary` DualAuth+gate ok; MCP `invoke.result` **missing** | Phase A returns `needs_confirm` + `confirm_token`; [`../../host/mcp/mcpHttp.js`](../../host/mcp/mcpHttp.js) serializes only `invoke.{toolId,action,isolatedEnv,result}` — confirm fields **dropped** |
| H2 | Client cannot contract Phase B `confirm_token` | [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js) `GATE_ARGS` / debt·payout schemas — `confirm_token` / `confirmToken` **Absent**; `resolveConfirmTokenArg` reads them if present |
| H3 | Read-only `debt.summary` / `show` hit confirm gate | [`../../host/mcp/actionInvoker.js`](../../host/mcp/actionInvoker.js) `actionNeedsConfirmToken` — **all** action `6` → true (no read-only carve-out) |
| H4 | `advance.summary` → `EROLEGATE_DENY` / `unmapped_capability` | Tool `capabilityId: advance.view`; CatalogAlias treats `advance.*` as unmapped residual |
| H5 | Soft gate stubs still registered | `debt.view` / `pool.view` / `family.invite_member` — MCP-02 probes; `actionInvoke: false`; not family Action tools |
| H6 | Live MCP journals ≠ local NDJSON SoT | Docker no `logs/`; no volume; MCP/host **no** `journalStore` inject → ephemeral empty path (mitigate via REQ-14; this REQ asserts tools use store after cutover) |
| H7 | Early Live: missing CAPY money env → opaque `EMCP_INVOKE` on `family.check` | `bootstrapCapybaraRouter` / config required keys; mcpHttp catch maps to `EMCP_INVOKE` |
| H8 | Redeploy → `EAUTH_SESSION_INVALID` until re-Sign | Bearer RAM wipe — **documented residual** (REQ-12/13 carve-out); Skill honesty only — **not** a packaging defect for this REQ |

Also verified Soft≠Live: Soft MCP-01…07 Present; Live `family.check` Pass after money env + fresh Bearer; CLI local `debt.summary` Tristan outstanding readable from NDJSON.

---

## 1. Назначение

Закрыть **Live wire gaps** MCP family tools так, чтобы parent DualAuth client мог:

1. Получать Phase A confirm payload и завершать Phase B с `confirm_token`.  
2. Читать `debt.summary` / `debt.show` (и аналоги advance read) **без** money confirm.  
3. Вызывать `advance.*` tools без `unmapped_capability` deny (catalog map).  
4. Видеть явный fail при неполной money config (не голый `EMCP_INVOKE`).  
5. После REQ-14 — journal side-effects/reads через Postgres primary (AC-M10 class).

---

## 2. Подтверждённые решения (product lock)

| Область | Требование |
|---|---|
| Depends-before Live debt/daily Pass | [`14-live-journals-supabase-cutover.md`](14-live-journals-supabase-cutover.md) Accept (or equivalent Live journal SoT) |
| Parent | REQ-13 tool catalog + DualAuth + parent-only; this REQ = **Live hardening** |
| Phase A response | MCP tool result **must** surface `needs_confirm`, `confirm_token`, `preview` (or equivalent) when minting |
| Phase B schema | `confirm_token` (and/or `confirmToken`) **Present** on mutating tool `inputSchema` |
| Confirm scope | Token required for money/mutate ops only; **read-only** `debt.summary` / `debt.show` / `advance.summary` / `advance.show` **without** confirm_token |
| Advance catalog | Map `advance.view` / create / forgive / settle-class aliases so RoleGate does not deny `unmapped_capability` for in-scope REQ-13 tools |
| Soft stubs | Retire from callable family surface **or** clearly name/doc as gate-only (no confusion with Action tools) |
| Money preflight | Incomplete CAPY money/RPC config → distinct error / readiness signal for health-class tools (not opaque sole `EMCP_INVOKE`) |
| Bearer wipe | Remains ephemeral; Skill/operator checklist: re-Sign after redeploy (H8 honesty) |
| Soft≠Live | Soft unit Pass ≠ this REQ Done / Phase 4 Done |

---

## 3. Логические сценарии

### FR-H01. Confirm Phase A visible

1. Parent calls mutating tool without `confirm_token`.  
2. Response includes mint fields (`needs_confirm`, `confirm_token`, preview hash/toolId).  
3. No silent “ok + empty result” for Phase A.

### FR-H02. Confirm Phase B

1. Parent retries same tool args + `confirm_token`.  
2. Schema accepts token; Action executes (subject to DualAuth + RoleGate).  
3. Result payload Present on success.

### FR-H03. Read-only debt/advance

1. `debt.summary` / `debt.show` return journal projection **without** confirm_token.  
2. After REQ-14, projection matches Postgres primary.

### FR-H04. Advance tools allow parent

1. `advance.summary` (and other in-scope advance tools) pass CatalogAlias → RoleGate for parent.  
2. No `unmapped_capability` for mapped REQ-13 advance capability ids.

### FR-H05. Money config honesty

1. Host missing required CAPY money keys → tool/health path reports identifiable config failure.  
2. After keys Present, `family.check` retains Pass class from smoke.

### FR-H06. Live Pass evidence

1. Checklist: `family.check` + `debt.summary` with `result` + one mutating tool with Phase A→B.  
2. Evidence path after implement (TBD stories — name ≠ create).

---

## 4. Out of scope

- Durable Bearer / SignToken store across redeploy (H8 remains residual)  
- Child MCP grants (REQ-13 deferred)  
- Actions 51/52 / browser mint as tools  
- REQ-14 import/inject implementation (parent cutover REQ)  
- Invent NEW STORY keys / Skill pack rewrite / code in this REQ ask (**name ≠ create**)  
- Claiming Phase 4 Done from Soft MCP-01…07 alone  

---

## 5. Acceptance

| ID | Результат |
|---|---|
| AC-H01 | Phase A MCP responses expose `needs_confirm` + `confirm_token` (+ preview) when confirm gate mints |
| AC-H02 | Mutating tools declare `confirm_token` / `confirmToken` in `inputSchema`; Phase B consume works end-to-end |
| AC-H03 | `debt.summary` / `debt.show` (and advance read twins) succeed without confirm_token and return `result` |
| AC-H04 | In-scope `advance.*` tools no longer fail solely with `unmapped_capability` for parent |
| AC-H05 | Soft gate-only stubs retired or unambiguously separated from Action family tools |
| AC-H06 | Incomplete money config fails with identifiable error (not sole opaque `EMCP_INVOKE` for readiness) |
| AC-H07 | After REQ-14, MCP journal read/write uses Postgres primary (no ephemeral empty `logs/` SoT) |
| AC-H08 | Operator Live evidence: check + summary result + one confirm mutate Pass; Bearer wipe honesty documented |
| AC-H09 | Soft units / this REQ text alone ≠ Phase 4 Done / REQ-13 Accepted |

---

## 6. Named future paths (acceptance targets — not present until implement)

| Path / artifact | State |
|-----------------|--------|
| mcpHttp Phase A field wire | **Absent** (gap vs Soft `executeFamilyAction`) |
| toolRegistry confirm_token schema | **Absent** |
| CatalogAlias advance map close | **Absent** (residual unmapped) |
| Soft stub retire/rename | **Absent** |
| Money config preflight signal | **Absent** |
| Backlog stories for REQ-15 | **Present** Todo — [`../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md) (MHARD-01…04); wire/code/evidence still Absent |
| Soft MCP host code | **Present** Soft≠Live (`host/mcp/*`) — Live Pass gaps H1–H7 above |

---

## 7. Non-claims

- Does **not** Accept REQ-13/14 or invent Phase 4 Done.  
- Does **not** make Bearer durable.  
- Soft≠Live: materialize REQ ≠ invent Live MCP hardening Pass.

### Footnote — Live limits residual (MHARD-05 · no second REQ)

| Artifact | Role |
|----------|------|
| [`../manuals/MCP-RAILWAY-HOST.md`](../manuals/MCP-RAILWAY-HOST.md) | Operator note: debt/advance limits files **may be Absent** on Live Railway image; G-AUTH-01 **before** limits interpretation. |
| [`../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) | Arch residual coexistence extend. |
| Evidence | [`../manuals/evidence/mhard05-limits-soft-ne-live-residual.md`](../manuals/evidence/mhard05-limits-soft-ne-live-residual.md) |

Closing MHARD-05 docs **≠** this REQ **Accepted** / Live limits Pass.
