# STORY-SCR-CAPY-WPROOF-02 — Unique signToken mint / HTML / `/result` / consume

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000074 · P3 2026-11-24T08:21:45Z · gate PASS · npm 474)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Unique-token URL · AC-W09
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md`](../../architecture/10-wallet-address-proof-client/02-channels-and-sign-token.md) · [`00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md)
- **Depends:** WPROOF-01
- **Blocks:** WPROOF-04, WPROOF-05
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- One-time opaque `signToken` URL; HTML bootstrap **only if** token active **and** challenge pending.
- Mint with public base URL + mint auth per arch-02; verify body **without** `signToken`.
- On verify success order: challenge consume → write `result=ok` → mark token for HTML close.
- `GET /result` poll contract; `wallet_reject` leaves `pending`; server `ok` precedence; `ok` readable until `expiresAt`.
- Accept: result-write-fail → login done, HTML closed, POC fail-closed (local timeout **or** 4xx/`expiresAt`, first wins).

## Out of scope
- Page encoding invent (01) · channel manuals (03/04/06) · inventing parallel `/auth/verify` contract

## Verified current state
- Unique-token URL / SignTokenStore / `/sign/*` — **Absent**
- Challenge consume on verify Present — core + [`../../../../host/authHttp.js`](../../../../host/authHttp.js) (~L329–341)

## Acceptance Criteria
- [x] Signing URL uses unique one-time token; replay/expiry/unknown fail-closed (AC-W09)
- [x] HTML closed after challenge consume even if token-mark glitches
- [x] `/result` transitions per arch-00/02 (incl. four gate scenarios from arch-03)

## Точки в коде
- Present: challenge store via AUTH core
- Target Absent: SignTokenStore + mint + `/sign/{token}` + `/result` + `client-event` (arch-02 path lock)

## Dependencies
WPROOF-01. Soft: env names `CAPY_PUBLIC_BASE_URL` / mint secret — arch-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | SignToken store + mint API | Mint auth per arch-02 (503/401) |
| t02 | HTML bootstrap gate | Only if token + pending challenge |
| t03 | `/result` transitions | Reject non-terminal; consume → `ok`; readable until `expiresAt` |
| t04 | Public base URL + domain | C8 on issueChallenge |
| t05 | Accept write-fail / parallel | Result-write-fail → POC fail-closed; `ok` precedence |

## Validation Gate
- [x] AC-W09 + arch-03 `/result` scenarios covered by unit/accept; no Phase 2 Done claim alone
