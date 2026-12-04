# 10 — Wallet address-proof client (Phase 2)

Дата: 2026-11-21 · locks refresh `2026-11-23` · **Accepted** `2026-11-24` (live dual-channel Railway)  
Источник: Target ROADMAP Phase 2 · REQ-04 wallet UI residual · arch-04 host-primary hybrid  
Status: **Accepted** — WPROOF-01…06 Done · live Channel A+B PASS on Railway `2026-11-24` · Phase 2 Done **not** claimed (REQ-08 ACL; REQ-09 Accepted `2026-11-25`)  
Profile: `capybara` · focus `capybara/`  
Related: [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) Phase 2 · parent [`04-dual-auth-wallet-supabase-user.md`](04-dual-auth-wallet-supabase-user.md) · HTTP edge [`08-identity-http-edge-on-host.md`](08-identity-http-edge-on-host.md) · Supabase [`09-live-supabase-auth-port.md`](09-live-supabase-auth-port.md) · host [`07-railway-family-host.md`](07-railway-family-host.md) · challenge [`../../packages/core/src/auth/`](../../packages/core/src/auth/) · backlog [`../tasks/backlog-stories/capybara-wallet-address-proof/`](../tasks/backlog-stories/capybara-wallet-address-proof/) · manuals [`../manuals/WALLET-ADDRESS-PROOF-OPERATOR.md`](../manuals/WALLET-ADDRESS-PROOF-OPERATOR.md) · gap note [`../analysis/analysis-wallet-personal-sign-client-gap-2026-11-23.md`](../analysis/analysis-wallet-personal-sign-client-gap-2026-11-23.md) · method map [`../analysis/analysis-wallet-poc-vs-zeya888-methodology-2026-11-23.md`](../analysis/analysis-wallet-poc-vs-zeya888-methodology-2026-11-23.md) · **child POC debug** [`11-sign-poc-debug-and-family-api-path.md`](11-sign-poc-debug-and-family-api-path.md) · Connector contract [`../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../doge-connector/docs/ops-platform-adapter-contract.md) · integrator [`../../../doge-connector/docs/manuals/platform-integrator-guide.md`](../../../doge-connector/docs/manuals/platform-integrator-guide.md)  
Architecture: [`../architecture/10-wallet-address-proof-client/00-overview.md`](../architecture/10-wallet-address-proof-client/00-overview.md) · siblings [`04` POC debug](../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) · [`05` Connector launch + Sign retire](../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md) · parent dual-auth [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) · crypto [`../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md) · story proposal (OP gate) [`../analysis/proposal-wproof-stories-2026-11-23.md`](../analysis/proposal-wproof-stories-2026-11-23.md)  
Interview: Phase 0 locks 2026-11-19 (non-custodial MetaMask/SIWE-class) · Phase 2 REQ materialize `2026-11-21T13:43:45Z` · operator lock terminal POC + `CAPY_POOL_ADDRESS` `2026-11-21T14:34:00Z` · operator lock **dual Sign channels + unique-token URL** `2026-11-23` · operator accept live A+B `2026-11-24` · Connector target UX + Sign retire lock `2026-11-27` (WPROOF-10 · option A)

Пометка: **минимальный** non-custodial proof client — достаточно, чтобы человек завершил challenge→подпись→bind против live host (REQ-08). Не полный family SPA, не CAPYUI revival, не MCP Skill. Login-подпись ≠ on-chain money signature. Derivative stories must ship **terminal-driven POC**, **dual-channel test matrix**, и contribute to **operator manual** (REQ-08 AC-I07). Crypto encoding / token semantics — **Architect + early crypto note before stories** (не invent в этом REQ). **name ≠ create** until implement wave.

---

## 0. Verified as-is

| Seam | Fact |
|------|------|
| SIWE-class challenge/verify in core | Present (`issueChallenge`, `verifyAddressProof`, `buildSiweClassMessage`) |
| Host HTTP auth for client | **Present** — REQ-08 / EDGE (`/auth/challenge`, `/auth/verify`, …) on Railway host |
| MetaMask / wallet UI / proof page / POC | **Present** — `/sign/{signToken}` + `/sign/client.js` · mint/`/result` · `npm run wallet-proof-poc` · dual-channel manuals |
| Live Channel A (desktop extension) | **PASS** Railway `2026-11-24` — evidence [`../manuals/evidence/channel-a-desktop-metamask-extension-result.md`](../manuals/evidence/channel-a-desktop-metamask-extension-result.md) |
| Live Channel B (MetaMask in-app browser) | **PASS** Railway `2026-11-24` — evidence [`../manuals/evidence/channel-b-mobile-metamask-browser-result.md`](../manuals/evidence/channel-b-mobile-metamask-browser-result.md) |
| SignTokenStore | In-memory residual (TTL / redeploy clears tokens) — documented honesty |
| Live Supabase bind (REQ-09) | **Accepted** `2026-11-25` — [`../manuals/evidence/live-supabase-auth-bind-result.md`](../manuals/evidence/live-supabase-auth-bind-result.md) |
| Product money keys in browser | Forbidden (REQ-07 AC-H05; ROADMAP invariant) |
| Server-side `personal_sign` / custody login keys | Forbidden (gap note §1; REQ-04) |
| Superseded CAPYUI / Express SPA tracks | Not Target Path (ROADMAP superseded) |
| Sign model | Host issues `challengeId` + exact UTF-8 `message`; wallet signs **`message`** (not bare `challengeId`); client submits `challengeId` + `signature` — see gap note |
| Target wallet UX | **DOGEstonia Connector** `platform-auth` (Soft lock) — same-host Sign = residual until **WPROOF-10** |
| `DOGESTONIA_CONNECTOR_URL` | Soft key name **Present** in operator `.env` (local); Live wire / redirect in host code — **Absent** (WPROOF-10) |
| Sign `/sign/*` mint + POC page | **Present** residual — retire owned by **WPROOF-10** (keep `/auth/challenge|verify`) |

---

## 1. Назначение

Дать участнику семьи способ **доказать владение address** через сторонний некастодиальный wallet против live identity edge — без передачи private keys серверу, browser-custody product money keys, или ChatGPT.

---

## 2. Подтверждённые решения

| Область | Требование |
|---|---|
| Wallet class | Non-custodial (MetaMask-class / SIWE-class) — Level 1 of REQ-04 |
| Client scope | Minimal proof surface: obtain challenge from host, request signature via wallet UI, submit proof, receive/hold bearer for subsequent calls |
| Host dependency | Talks to REQ-08 identity HTTP edge (not invent parallel auth server) |
| Sign page | Minimal signing page served from host (or same-origin path TBD in arch); browser JS calls EIP-1193 `personal_sign` over the **exact** host `message` |
| What to sign | Exact challenge **`message`** string — **not** the literal `challengeId` string |
| Dual Sign channels (test / live matrix) | **Both required** for detailed testing: (1) **Desktop** — browser with MetaMask **extension** → Connect → Sign; (2) **Mobile** — open HTTPS signing-page URL in **MetaMask in-app browser** → Connect/Sign |
| Unique-token URL | Mobile (and shareable) signing URL carries a **unique one-time token** (not a long-lived secret in the clear). Fail-closed replay/expiry semantics = **arch / crypto note** (requirement class here only) |
| Login ≠ money | Proof signature is login/bind only — not pool/child money-sign (PRD O-02 later) |
| Keys | No product pool/child private keys in the client; no server custody of login keys; host does **not** invoke `personal_sign` |
| Pool address env | POC/default pool proof target = **`CAPY_POOL_ADDRESS`** from `capybara/.env` (public address only). Distinct from `PARENT_ADDRESS` even when values match |
| Terminal automation | Story POC: **start from terminal**; script reads `CAPY_POOL_ADDRESS`, drives host challenge/verify (REQ-08), bridges human Sign (desktop and/or opens token URL), returns proof/session. Pure headless MetaMask without human Sign is **not** required |
| MCP URL handoff | MCP/Skill may later return signing URL + “open in MetaMask browser” instruction to the consumer — **Phase 4 consume**; **not** a Phase 2 Done blocker (AC-W05) |
| Operator manual | Stories document both channels + MetaMask steps (feeds REQ-08 AC-I07) |
| Not required for Phase 2 Done | Full family dashboard, payouts UI, MCP Skill chrome, Express CRUD screens, ChatGPT in-app browser as sole channel |
| Target UX (Connector) | Primary address-proof UX = Connector `?mode=platform-auth&platform=capybara` launched via **`DOGESTONIA_CONNECTOR_URL`**. Same-host Sign page/mint = **residual → retire** (WPROOF-10). Do **not** invent parallel auth server — keep REQ-08 `/auth/*` |
| Sign retire (option A) | Remove experimental Sign UI (`/sign/*`, mint, POC copy/bootstrap-on-page). **Keep** `POST /auth/challenge|verify`, Bearer session, bootstrap, invite. Detail AC in **WPROOF-10** |

### Test process (operator lock — automate what can be automated)

1. Operator fills `CAPY_POOL_ADDRESS` in `capybara/.env` (MetaMask account that will Sign).  
2. Host env ready (REQ-08 Present; REQ-09 live bind when configured).  
3. From terminal: run story POC entry (npm script / node CLI — path TBD in stories).  
4. POC loads `CAPY_POOL_ADDRESS`, requests challenge from host for that address (or mint unique-token URL that resolves to the same challenge/`message`).  
5. **Channel A — Desktop:** open signing page (or POC bridge) in browser with MetaMask **extension** → human Connect + Sign of exact `message`.  
6. **Channel B — Mobile:** open the **unique-token HTTPS URL** in **MetaMask browser** → human Connect + Sign of exact `message`.  
7. Client/POC submits `challengeId` + `signature` to host → verify → bind/session (REQ-09 when live).  
8. Terminal prints OK / bearer residual-safe summary (no secret dumps). Optional second pass for `PARENT_ADDRESS` when bootstrap needs distinct parent proof.  
9. Operator manual + **test matrix** record both channels, expected MetaMask prompts, and fail paths (reject / cancel / bad signature / expired token).

Crypto encoding (`personal_sign` params, UTF-8 vs hex, domain/origin vs SIWE-class fields) — **do not invent in this REQ**; Architect + early crypto investigation before story materialize (delivery plan фаза 2 → 3 stop for OP story-list approve).

---

## 3. Out of scope

- Host `/auth/*` route implementation — REQ-08 (Present)  
- Live Supabase port body — REQ-09  
- Journals / SPA product shell — Phase 3 / superseded tracks  
- MCP + ChatGPT Skill implementation / “return URL” tool body — **Phase 4** (pointer only here)  
- Relying on **ChatGPT in-app browser alone** as the Sign channel  
- Server-side `personal_sign` or inventing a new SIWE format from scratch (core message builder Present)  
- Address rebind / recovery — ROADMAP deferred  
- Custody / money-sign flows; storing pool private key for «auto-sign without MetaMask»  
- Creating UI/static/POC/arch/story files in this REQ amend (name ≠ create)

---

## 4. Acceptance

| ID | Результат | Operator `2026-11-24` |
|---|---|---|
| AC-W01 | Operator/participant can complete address proof against live host using a non-custodial wallet (or documented equivalent wallet bridge) | **Accepted** — live A+B Railway |
| AC-W02 | Client never requires product money / pool private keys for login proof | **Accepted** |
| AC-W03 | Successful proof yields usable dual-auth session for REQ-08 gated calls (with REQ-09 live bind when configured) | **Accepted** with honesty: bearer/session path Present; **REQ-09 live bind residual** |
| AC-W04 | Failure paths (reject / cancel / bad signature) do not grant family capabilities | **Accepted** (unit + documented; live reject Residual) |
| AC-W05 | Minimal client only — Phase 2 Done does **not** require full family SPA or MCP Skill | **Accepted** |
| AC-W06 | Terminal-started POC Present (via stories): reads **`CAPY_POOL_ADDRESS`**, drives host challenge, requires MetaMask Sign for that address, completes verify against live host | **Accepted** — `npm run wallet-proof-poc` + live Railway `/result`+verify |
| AC-W07 | Operator manual section for the POC Present after derivative stories (commands + MetaMask steps for **both** channels) | **Accepted** — [`../manuals/WALLET-ADDRESS-PROOF-OPERATOR.md`](../manuals/WALLET-ADDRESS-PROOF-OPERATOR.md) |
| AC-W08 | Documented + executable **test matrix** covers **both** desktop MetaMask **extension** and mobile **MetaMask-browser** unique-token URL flows | **Accepted** — matrix + live A/B PASS |
| AC-W09 | Signing page URL uses a **unique one-time token**; token fail-closed (replay / expiry / unknown) per Architect crypto note | **Accepted** — mint/`/sign/{token}` Present · in-memory TTL residual honesty |

---

## 5. Delivered paths (Accepted)

- Host sign page + unique-token routes: `/sign/mint`, `/sign/{signToken}`, `/sign/client.js`, `/sign/{signToken}/result`  
- Terminal POC: `cli/wallet-address-proof-poc.js` · `npm run wallet-proof-poc`  
- Dual-channel operator manual / matrix / evidence (AC-W07/W08)  
- Backlog package [`../tasks/backlog-stories/capybara-wallet-address-proof/`](../tasks/backlog-stories/capybara-wallet-address-proof/) WPROOF-01…06 Done  
- Explicit login≠money in manuals  
- Phase 4: MCP tool returns signing URL — **still OOS** (consume later)

**Verified state after accept:** wallet proof client **Present** + live dual-channel **PASS** on Railway. REQ-09 Accepted. Soft next: Connector adapter wave (EDGE-11/12 + **WPROOF-10** Sign retire) — Soft≠Live; Live Connector Pass not claimed here.
