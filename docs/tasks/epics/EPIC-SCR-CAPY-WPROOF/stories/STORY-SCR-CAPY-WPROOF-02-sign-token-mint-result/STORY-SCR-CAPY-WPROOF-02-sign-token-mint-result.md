# STORY-SCR-CAPY-WPROOF-02 — Unique signToken mint / HTML / `/result` / consume

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:21:45Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 Unique-token URL · AC-W09
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md`](../../../../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md) · [`00-overview.md`](../../../../../architecture/10-wallet-address-proof-client/00-overview.md)
- **Depends:** WPROOF-01
- **Blocks:** WPROOF-04, WPROOF-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`
- **Package:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`
- **P3 Done:** `2026-11-24T08:21:45Z`
- **Gate:** PASS · npm test 474

## Scope
- One-time opaque `signToken` URL; HTML bootstrap **only if** token active **and** challenge pending.
- Mint with public base URL + mint auth per arch-02; verify body **without** `signToken`.
- On verify success order: challenge consume → write `result=ok` → mark token for HTML close.
- `GET /result` poll contract; `wallet_reject` leaves `pending`; server `ok` precedence; `ok` readable until `expiresAt`.
- Accept: result-write-fail → login done, HTML closed, POC fail-closed (local timeout **or** 4xx/`expiresAt`, first wins).

## Out of scope
- Page encoding invent (01) · channel manuals (03/04/06) · inventing parallel `/auth/verify` contract · Phase 2 Done claim

## Verified current state (as-of-P3)
- Present: `POST /sign/mint` · `SignTokenStore` challenge index · verify→`writeOkByChallengeId` · `/result` transitions · `tests/unit/host-sign-mint-result.test.js`

## Acceptance Criteria
- [x] Signing URL uses unique one-time token; replay/expiry/unknown fail-closed (AC-W09)
- [x] HTML closed after challenge consume even if token-mark glitches
- [x] `/result` transitions per arch-00/02 (incl. four gate scenarios from arch-03)

## Точки в коде
- `host/signHttp.js` · `host/signTokenStore.js` · `host/authHttp.js` · `host/server.js`
- Tests: `tests/unit/host-sign-mint-result.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-sign-token-store-mint | 🟢 Done |
| t02 | task-scr-capybara-t02-html-bootstrap-gate | 🟢 Done |
| t03 | task-scr-capybara-t03-result-transitions | 🟢 Done |
| t04 | task-scr-capybara-t04-public-base-url-domain | 🟢 Done |
| t05 | task-scr-capybara-t05-accept-write-fail-parallel | 🟢 Done |

## Validation Gate
- [x] AC-W09 + arch-03 `/result` scenarios covered by unit/accept; no Phase 2 Done claim alone
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md) **PASS** · Date 2026-11-24T08:21:45Z
