# REQ-10 deep analysis — requirements types + crypto standards

**UTC:** `2026-11-24`  
**Rules:** [`../../.cursor/rules/analysis.mdc`](../../../.cursor/rules/analysis.mdc) — Present claims with path:line after Read/Grep  
**Honesty:** REQ document complete for Phase 2 **planning** ≠ automatic «Phase 2 product Done» / operator accept of AC-W* live matrix.  
**Parents:**

| Artifact | Path |
|----------|------|
| REQ-10 | [`../requirements/10-wallet-address-proof-client.md`](../requirements/10-wallet-address-proof-client.md) |
| Arch-10 | [`../architecture/10-wallet-address-proof-client/00-overview.md`](../architecture/10-wallet-address-proof-client/00-overview.md) |
| Crypto invent-risk note | [`analysis-wallet-personal-sign-crypto-2026-11-23.md`](./analysis-wallet-personal-sign-crypto-2026-11-23.md) |
| Gap (model) | [`analysis-wallet-personal-sign-client-gap-2026-11-23.md`](./analysis-wallet-personal-sign-client-gap-2026-11-23.md) |
| Backlog | [`../tasks/backlog-stories/capybara-wallet-address-proof/INDEX.md`](../tasks/backlog-stories/capybara-wallet-address-proof/INDEX.md) |

---

## 1. Meta / scope of this note

Covers **all REQ analysis types** from the sync mirror: traceability, as-is/gap, functional+NFR, threat/abuse, crypto standards deep-dive, story coverage, residual honesty, verdict.

Does **not**: change core SIWE schema, add Chain ID, invent Phase 2 Done, materialize new stories.

---

## 2. Traceability — AC-W01…W09

| AC | Arch lock | WPROOF owner (INDEX) | Seam state (disk `2026-11-24`) |
|----|-----------|----------------------|--------------------------------|
| AC-W01 | arch 00 channels A/B | WPROOF-03, WPROOF-04 | Code Present (`host/signHttp.js`, page JS); **live** dual-channel evidence Residual per INDEX |
| AC-W02 | arch 01 keys; C14 | WPROOF-01 | Present: page copy + no pool keys in bootstrap (`signHttp.js` HTML) |
| AC-W03 | verify → session | WPROOF-05 | Present: `/auth/verify` issues Bearer (`authHttp.js:329-368`); bind residual honesty REQ-09 |
| AC-W04 | fail paths | WPROOF-01 | Present: cancel → non-terminal; bad sig → core errors; no capability grant |
| AC-W05 | minimal / MCP OOS | WPROOF-06 | Spec Met; Phase 4 MCP still OOS |
| AC-W06 | Terminal POC + `/result` | WPROOF-05 | Present (story Done); live Residual per INDEX |
| AC-W07 | Operator manual | WPROOF-06 | Present (story Done); live Residual |
| AC-W08 | Dual-channel matrix | WPROOF-03+04+06 | Docs/matrix Present; **live** MetaMask matrix Residual |
| AC-W09 | Unique token fail-closed | WPROOF-02 | Present: `SignTokenStore` + HTML gate + `/result` |

**Stale text risk:** REQ-10 §0/§5 still say client/POC/token URL **Absent** — that matched `2026-11-23` gap note. Disk now has implement (WPROOF Done). Treat REQ «Absent» rows as **historical until REQ amend**; this analysis uses **code+INDEX** as as-is.

---

## 3. As-is / gap (verified)

### Present — core auth

| Item | Evidence |
|------|----------|
| SIWE-class message builder | [`buildSiweClassMessage.js:33-44`](../../packages/core/src/auth/buildSiweClassMessage.js) — joined field lines: domain, address, statement, URI, Version, Nonce, Issued At, Expiration Time; **no Chain ID** |
| Issue challenge | [`issueChallenge.js:40-68`](../../packages/core/src/auth/issueChallenge.js) — `normalizeAddress`, `crypto.randomBytes(16)` nonce+id, TTL default 5 min, store full `message` |
| Verify + consume | [`verifyAddressProof.js:37-65`](../../packages/core/src/auth/verifyAddressProof.js) — expiry check; `ethers.verifyMessage(challenge.message, signature.trim())`; address match; `store.consume` |
| Replay / unknown | [`ChallengeStore.js:45-71`](../../packages/core/src/auth/ChallengeStore.js) — `EAUTH_CHALLENGE_REPLAY` / `EAUTH_UNKNOWN_CHALLENGE` |
| Address normalize | [`normalize.js:7-14`](../../packages/core/src/membership/normalize.js) — trim + **lowercase** (not EIP-55 preserve) |

### Present — host HTTP

| Item | Evidence |
|------|----------|
| `/auth/challenge\|verify\|…` | [`authHttp.js:279-291`](../../host/authHttp.js), verify handler [`329-368`](../../host/authHttp.js) |
| Verify → `result=ok` hook | [`authHttp.js:349-360`](../../host/authHttp.js) — after challenge consume; write fail swallowed (login stands) |
| `/sign/*` mint/HTML/client/`/result` | [`signHttp.js`](../../host/signHttp.js) — mint auth [`220-235`](../../host/signHttp.js); HTTPS base [`199-212`](../../host/signHttp.js); result GET [`446-452`](../../host/signHttp.js) |
| Encoding helper | [`personalSignEncoding.js:14-32`](../../host/personalSignEncoding.js) — hexlify UTF-8; params `[data, address]` |
| SignTokenStore | [`signTokenStore.js:58`](../../host/signTokenStore.js) CSPRNG; [`103-114`](../../host/signTokenStore.js) reject non-terminal; [`123-152`](../../host/signTokenStore.js) writeOk; [`174-187`](../../host/signTokenStore.js) ok until expiresAt |
| Golden vector | [`tests/unit/fixtures/personal-sign-golden.js`](../../tests/unit/fixtures/personal-sign-golden.js); asserted in [`tests/unit/host-sign-personal-sign.test.js`](../../tests/unit/host-sign-personal-sign.test.js) |

### Residual / gap vs REQ AC honesty

| Gap | State |
|-----|-------|
| Live MetaMask extension + MetaMask-browser matrix | INDEX: WPROOF-03/04/05/06 **live Residual** |
| REQ §0 «Absent» wording | Stale vs disk — recommend REQ amend (out of this note’s write unless OP orders) |
| In-memory ChallengeStore / SignTokenStore | Redeploy clears — arch residual |
| REQ-09 live Supabase bind | Separate REQ; verify may bind via port when configured |

---

## 4. Functional + NFR

### Functional (REQ §2) — coverage

| Lock | Status |
|------|--------|
| Non-custodial MetaMask-class | Met (EOA + personal_sign path) |
| Talks to REQ-08 edge (no parallel auth server) | Met — `/auth/verify` unchanged body |
| Exact `message` sign, not `challengeId` | Met — core + arch-01 + page |
| Dual Sign channels | Spec Met; live Residual |
| Unique one-time token URL | Met in code (WPROOF-02) |
| Terminal POC + `CAPY_POOL_ADDRESS` | Story Done; live Residual |
| MCP URL handoff | OOS Phase 4 (AC-W05) |

### NFR

| NFR | Lock / evidence |
|-----|-----------------|
| Fail-closed mint | Secret unset → 503; bad header → 401 (`signHttp.js:220-235`); base URL unset → 503 |
| No product/pool private keys in client | AC-W02; page statement |
| HTTPS public URL for mint | `parsePublicBaseUrl` requires `https:` (`signHttp.js:208`) |
| Cache / referrer | `Cache-Control: no-store` JSON; HTML `referrer=no-referrer` (`signHttp.js:19`, `:63`) |
| Residual-safe POC OK | arch-00 — no bearer dump in `/result` body fields (`getResult` returns status/challengeId/address only) |

### OOS (REQ §3) — still out

Host `/auth/*` invent · REQ-09 body · journals/SPA · ChatGPT-only · server `personal_sign` · new SIWE from scratch · money-sign custody · address rebind.

---

## 5. Threat / abuse model

| Threat | Mitigation (arch/code) | Residual |
|--------|------------------------|----------|
| Open mint spam | Mint secret header + env | Secret ops hygiene |
| Token URL phishing / share | One-time; TTL; HTML needs pending challenge | User still must trust hostname = SIWE domain |
| Replay challenge | ChallengeStore consume | — |
| Replay / reuse token after success | `htmlConsumed` + challenge gone | — |
| Parallel tabs: reject vs success | `wallet_reject` does not set failed; `ok` wins (`signTokenStore.js:106-113`) | — |
| Terminal vs page race on reject | Non-terminal `/result` pending | — |
| Referrer leak of token | `no-referrer` meta | Proxies/logs still ops concern (C13) |
| Result write fail after login | Login ok; `/result` pending → POC timeout/4xx (`authHttp.js:349-360`) | Operator may see host login without POC ok |
| Origin ≠ SIWE domain | Not checked in `verifyAddressProof` | C8 residual harden |
| Smart-account signatures | EOA-only recover | ERC-1271 OOS |
| Signature malleability | Rely on ethers | EIP-2 residual trust library |

---

## 6. Crypto standards deep-dive

### 6.1 Digest algorithm (login proof)

Verified server path (`verifyAddressProof.js:46` via ethers v6):

1. Take **exact** stored UTF-8 string `challenge.message` (no trim of message).  
2. Let `M = UTF-8 bytes(message)`.  
3. ERC-191 version `0x45`:  
   `digest = keccak256( "\x19Ethereum Signed Message:\n" || asciiDecimal(len(M)) || M )`.  
4. ECDSA recover over secp256k1 → address.  
5. Compare `normalizeAddress(recovered)` to `challenge.address` (lowercase).

Client must feed MetaMask the **same** `M`. Arch/code lock: `personal_sign` params `[ hex(M), fromAddress ]` — [`personalSignEncoding.js:14-32`](../../host/personalSignEncoding.js); browser page uses equivalent UTF-8→hex (`signHttp.js` inlined `utf8ToHex`).

**Do not** keccak on the page before Sign; **do not** sign bare `challengeId`.

### 6.2 Standards matrix

| Norm | Check | Verdict |
|------|-------|---------|
| **ERC-191** `0x45` personal message | `ethers.verifyMessage` [`verifyAddressProof.js:46`](../../packages/core/src/auth/verifyAddressProof.js) | **Met** (library path) |
| **EIP-1193** + MetaMask `personal_sign` `[data, address]` | Encoding + page + tests | **Met** in code; live wallet UX Residual |
| **EIP-4361** SIWE | Fields in [`buildSiweClassMessage.js:33-44`](../../packages/core/src/auth/buildSiweClassMessage.js); **no `Chain ID`** | **Partial** — intentional SIWE-**class** (C7) |
| **secp256k1** ECDSA recover | ethers recover | **Met** for EOA |
| **EIP-55** checksum | `normalizeAddress` lowercases [`normalize.js:13`](../../packages/core/src/membership/normalize.js) | **Partial** — compare on lowercase; display checksum not required for verify |
| **ERC-1271** | Not used | **OOS** Phase 2 (C9) |
| **EIP-2** malleability | No custom recovery; ethers | **Residual** trust library |
| **CSPRNG** challenge id/nonce | `crypto.randomBytes(16)` [`issueChallenge.js:46-47`](../../packages/core/src/auth/issueChallenge.js) | **Met** |
| **CSPRNG** signToken | `crypto.randomBytes(16)` [`signTokenStore.js:58`](../../host/signTokenStore.js) | **Met** |
| Domain / **Origin** bind | Not in verify | **Residual** (C8): mint sets `domain`/`uri` from `CAPY_PUBLIC_BASE_URL` [`signHttp.js:327-330`](../../host/signHttp.js) |
| HTTPS / no-store / uri without token | parse https; no-store; uri `{base}/sign` | **Met** in mint path |
| Golden / non-ASCII | Fixture Cyrillic+newline [`personal-sign-golden.js:10-14`](../../tests/unit/fixtures/personal-sign-golden.js) | **Met** unit |

### 6.3 SIWE-class vs full EIP-4361 (explicit)

| EIP-4361 element | In Capybara message? |
|-------------------|----------------------|
| domain wants you to sign… | Yes |
| address | Yes (normalized) |
| statement | Yes (login ≠ money) |
| URI | Yes (web mint: `{base}/sign`) |
| Version | Yes (`1`) |
| Nonce | Yes |
| Issued At / Expiration Time | Yes |
| **Chain ID** | **No** |
| Resources / request ID | No |

Phase 2 Done does **not** require full EIP-4361. Adding Chain ID = REQ change (C7).

---

## 7. Story / invent-risk coverage

| Id | Owner | Covered? |
|----|-------|----------|
| C1–C6 | WPROOF-01 | Yes (code + golden unit) |
| C7 | Arch lock / no story invent | Yes |
| C8 | WPROOF-02 mint domain | Yes (issue domain/uri); Origin-header bind Residual |
| C9 | OOS | Yes explicit |
| C10–C14 | WPROOF-02 | Yes |
| C15 | WPROOF-01 + 03/04 | Yes (one page) |
| `/result` reject non-terminal | WPROOF-02/05 | Yes (`recordClientEvent`) |
| `/result` ok precedence | WPROOF-02 | Yes |
| ok readable until expiresAt | WPROOF-02 | Yes (`getResult`) |
| result-write-fail → POC fail-closed | WPROOF-02/05 | Yes (hook + `_failNextWriteOk` test hook) |

**Uncovered invent-risk for Phase 2 execute:** none identified beyond residuals already named (live matrix, Origin bind, EIP-2 trust, REQ stale Absent wording).

---

## 8. Residual honesty / recommendations

| Item | Recommendation |
|------|----------------|
| Live AC-W08 matrix | Operator evidence still Residual — do not claim dual-channel live Done without runs |
| REQ-10 §0/§5 Absent | Amend REQ verified-state to Present (implement wave) when OP wants docs sync |
| REQ-09 | Keep separate; AC-W03 honesty when bind not live |
| Chain ID / ERC-1271 / Origin header | Harden later — **not** Phase 2 Done blockers per arch |
| Phase 4 MCP return URL | Pointer only |
| In-memory stores | Document redeploy residual in operator manual (WPROOF-06) |
| Crypto note §7 | Updated to point here + WPROOF materialized |

**Do not** expand Phase 2 Done to full EIP-4361 or ERC-1271 without new REQ.

---

## 9. Verdict

1. **REQ-10 as requirements package:** complete for Phase 2 wallet-proof scope (AC-W01…W09, dual channel, token URL, terminal POC, OOS clear).  
2. **Crypto contract for login proof:** EOA + ERC-191 via ethers + exact message bytes is **sound** and implemented on host; SIWE-**class** (not full EIP-4361) is an explicit, consistent design.  
3. **Standards:** Met for ERC-191 / EIP-1193 personal_sign wire / CSPRNG tokens; Partial for EIP-4361 and EIP-55; OOS ERC-1271; Residual Origin-bind, EIP-2 library trust, **live** MetaMask matrix.  
4. **Planning vs accept:** backlog WPROOF-01…06 Done on disk with live Residual — operator accept of REQ AC (esp. W08 live) remains the honesty gate, not this analysis alone.

---

## 10. Related

- Crypto invent-risk SSOT (encoding locks): [`analysis-wallet-personal-sign-crypto-2026-11-23.md`](./analysis-wallet-personal-sign-crypto-2026-11-23.md)  
- Gap model (server ≠ chain RPC): [`analysis-wallet-personal-sign-client-gap-2026-11-23.md`](./analysis-wallet-personal-sign-client-gap-2026-11-23.md)  
- Arch `/result` transitions: [`../architecture/10-wallet-address-proof-client/00-overview.md`](../architecture/10-wallet-address-proof-client/00-overview.md)
