# STORY-SCR-CAPY-TKN-04 — Action 52: additional mint

## Meta
- **Key:** `STORY-SCR-CAPY-TKN-04-action52-mint`
- **Epic:** `EPIC-SCR-CAPY-TKN`
- **Status:** 🟢 Done (P3 2026-10-13T13:02:53Z)
- **Depends:** TKN-02
- **Interview:** `CAPYBARA_AMOUNT` + opt `CAPYBARA_TO` → default deployer; token required; mock simulate · [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](../../../../backlog-stories/capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-04-action52-mint.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-04-action52-mint.md`
- **Package:** `pkg-000021-20261013-capy-tkn-04-action52-mint`

## Зачем простыми словами
Доэмитить $CAPY на задеплоенном контракте: сумма обязательна, адрес получателя опционален (по умолчанию минтер/deployer). В mock — без tx; в бою — `mint(to, amountWei)` от owner (deployer).

## Scope
- Класс `MintCapybaraTokenAction` + `actionMap[52]`.
- Env:
  - `CAPYBARA_AMOUNT` required (human); empty → clear error
  - `CAPYBARA_TO` optional; default `DEPLOYER_ADDRESS`
  - `CAPY_TOKEN_ADDRESS` required (config)
- Flow:
  1. Resolve to/amountWei (decimals 8)
  2. Contract at `CAPY_TOKEN_ADDRESS` with mint ABI (from artifact or minimal mint fragment — prefer artifact ABI)
  3. mock: `[MOCK] would mint <amount> to <to>`; no send
  4. gfl_reality: TTY confirm → `contract.mint(to, amountWei)` → wait → log tx hash
- Owner must be deployer wallet (contract `onlyOwner`); mismatch → clear error if `owner()` readable.
- PK ±`0x` already via ContractOps/config.
- Journal `token_minted` shape (finalize writer in TKN-05 if shared).

## Acceptance Criteria
- [x] 52 without `CAPYBARA_AMOUNT` → actionable error
- [x] 52 without `CAPYBARA_TO` mints to `DEPLOYER_ADDRESS`
- [x] mock: no on-chain mint; reality: mint tx (smoke)
- [x] Uses `CAPY_TOKEN_ADDRESS` from config (required)
- [x] Unit: amount parse; default to; mock path

## Вне scope
- Browser mint UI changes
- Deploy (51)
- Changing Solidity mint rules

## Точки в коде
- `packages/core/src/actions/MintCapybaraTokenAction.js` (new)
- `packages/core/src/actions/index.js` → 52
- Optionally thin reuse of CapyToken wrapper if mint added there — prefer explicit ContractOps mint for owner path

## Subtasks

### t01 — Action scaffold + map 52
- **AC:** wired in manager

### t02 — Resolve amount / to
- **AC:** human→wei; default to deployer; invalid address error

### t03 — Mock would-mint
- **AC:** no broadcast

### t04 — gfl mint + receipt log
- **AC:** tx hash in logs; TTY confirm

### t05 — Unit tests action 52
- **AC:** defaults, validation, mock

## Task queue (pkg-000021)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-action52-class-map](task-scr-capybara-t01-action52-class-map/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-resolve-amount-to](task-scr-capybara-t02-resolve-amount-to/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-mock-would-mint](task-scr-capybara-t03-mock-would-mint/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-gfl-mint-receipt-log](task-scr-capybara-t04-gfl-mint-receipt-log/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-tests-action52](task-scr-capybara-t05-unit-tests-action52/README.md) | ✅ Done |

## Validation Gate
- [x] Unit green; mock smoke `CAPYBARA_ACTION=52 CAPYBARA_AMOUNT=1 …`
**Validated:** PASS 2026-10-13T13:02:53Z · npm test 178 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-TKN-04-action52-mint.md](story-acceptance-gate-STORY-SCR-CAPY-TKN-04-action52-mint.md)
