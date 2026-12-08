# MCP gaps — operator family report Soft≠Live

- **Тип:** analysis · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-04T10:14:41Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** `capybara`
- **Fence:** один analysis-файл · ≠ product code · ≠ invent MCP tools · ≠ tip/pkg · ≠ invent Live Pass
- **Parent ask (оператор):**  
  1) актуальные балансы детей · 2) Tristan — сводная дебит+кредит (аванс = кредит) ·  
  3) таблица выплат по каждому · 4) сколько в пуле

---

## 1. Verdict

Ask закрывается **без новых MCP tools**: балансы/пул — web3; ledgers — существующие read tools после DualAuth; выплаты — phase-A preview `payout.daily` без confirm.  
Единственный жёсткий блокер MCP-контура для п.2–3: **DualAuth Bearer** (`EAUTH_SESSION_MISSING`).

---

## 2. Req → MCP matrix

| # | Требование | MCP Present? | Gap | Organic close |
|---|------------|--------------|-----|---------------|
| 1 | Балансы детей `$CAPY` | Нет `*.balance` в `FAMILY_MCP_TOOLS` | G-BAL-01 | web3 `ERC20.balanceOf` по NETWORK |
| 2 | Tristan дебит + кредит | `debt.summary` + `advance.summary` Present | G-AUTH-01, G-LEDGER-01 | Bearer → два read call → merge в чате |
| 3 | Таблица выплат (каждый) | `payout.daily` Present (mutate + confirm) | G-AUTH-01, G-PAY-01 | Bearer → preview без `confirm_token` |
| 4 | Сумма в пуле | Нет pool-balance; есть `pool.charge` (mutate) | G-BAL-01 | web3 `balanceOf(CAPY_POOL_ADDRESS)` |

Evidence catalog: [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js) → `FAMILY_MCP_TOOLS`.  
Confirm gate: [`../../host/mcp/actionInvoker.js`](../../host/mcp/actionInvoker.js) → `actionNeedsConfirmToken` (action 2 always true).  
Operator SSOT balances: [`../manuals/prompts/mcp-intermediary-bootstrap.md`](../manuals/prompts/mcp-intermediary-bootstrap.md) («Отдельного MCP tool «balance» нет»).

---

## 3. Gaps

### G-AUTH-01 — DualAuth session на MCP client

| | |
|--|--|
| **Symptom** | Все MCP tools → `401` / `EAUTH_DUAL_DENY` / `EAUTH_SESSION_MISSING` (Observed Soft в intermediary-диалоге 2026-12-03/04) |
| **Evidence** | Cursor [`.cursor/mcp.json`](../../../.cursor/mcp.json): `Authorization: Bearer ${env:CAPY_MCP_BEARER_SECRET}` → `https://capybara-mvp.up.railway.app/mcp`. Thin Skill: [`../manuals/mcp-thin-skill/INSTRUCTIONS.md`](../manuals/mcp-thin-skill/INSTRUCTIONS.md). Host gate: DualAuth → parent RoleGate ([`../manuals/MCP-TOOLS-REFERENCE.md`](../manuals/MCP-TOOLS-REFERENCE.md) §1). |
| **Fact** | Cursor `mcp_auth` ≠ host DualAuth parent Bearer. Chat не выдаёт роль. |
| **Close** | Out-of-band: Sign → `POST /auth/challenge` → `POST /auth/verify` → положить Bearer в env/header MCP. Private keys — never. **Runbook (MCP-08 Soft):** [`../manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](../manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md) · step C organic path §4. |

### G-BAL-01 — нет MCP balance / pool balance (by design)

| | |
|--|--|
| **Symptom** | Ask п.1 и п.4 нельзя закрыть одним MCP tool. |
| **Evidence** | `FAMILY_MCP_TOOLS` — нет `balance` / `pool.balance`. `family.check` = health/mode/wallets/symbol, **не** сумма `$CAPY` (bootstrap §«Балансы Soft = web3 Soft only Soft»). `pool.charge` = mutate action 3. |
| **Fact** | Soft Present by design ≠ invent Live Pass на «MCP balance tool». |
| **Close** | `eth_call` / ethers / cast: `balanceOf(TRISTAN_ADDRESS \| BASTIAN_ADDRESS \| CAPY_POOL_ADDRESS)` через `CAPY_RPC_URL` + `CAPY_TOKEN_ADDRESS`. `NETWORK_SCANNER` — для человека, не SSOT суммы. **Runbook (MCP-09 Soft):** [`../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md`](../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md) · intermediary [`../manuals/prompts/mcp-intermediary-bootstrap.md`](../manuals/prompts/mcp-intermediary-bootstrap.md) · step B organic path §4. |
| **Dialog note** | В том же диалоге path web3 уже отрабатывал Soft (decimals=8); **не** цитировать те числа как «текущие» без fresh eth_call. |

### G-LEDGER-01 — нет одного tool «дебит+кредит»

| | |
|--|--|
| **Symptom** | Ask п.2 ждёт одну сводную таблицу; реестр даёт два read tool. |
| **Evidence** | `debt.summary` / `advance.summary` — read-only, без confirm (`READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS` в `actionInvoker.js`). USER-MANUAL: отдельные журналы action 6 / 7. |
| **Fact** | Семантика OP: аванс = кредит; debt = дебит. Combined tool Absent Soft. |
| **Close** | `debt.summary` + `advance.summary` с `wallet=tristan` → intermediary склеивает таблицу (две секции / два `outstanding_human`). Не invent `ledger.combined`. **Runbook (MCP-10 Soft):** [`../manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md`](../manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md) · bootstrap §D · Bearer MCP-08 prerequisite. |

### G-PAY-01 — нет read-only payout summary

| | |
|--|--|
| **Symptom** | Ask п.3 («таблица выплат») не имеет отдельного view-tool. |
| **Evidence** | `payout.daily` (action 2) — всегда `actionNeedsConfirmToken` → true. Нет `payout.summary` / history в `FAMILY_MCP_TOOLS`. |
| **Ambiguity** | «Таблица выплат» может значить: (a) reconcile preview action 2, (b) ставки `CAPY_DAILY_*`, (c) historical payout journal. Для (b)/(c) MCP read SSOT **Unknown** / Absent Soft. |
| **Close (organic)** | Phase-A: `payout.daily` **без** `confirm_token` → preview; **не** повторять с token (мутация). Fence: Soft≠Live preview ≠ historical journal Pass. Ставки из env — справочно Soft ≠ Live reconcile. **Runbook (MCP-11 Soft):** [`../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`](../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md) · bootstrap §E · ambiguity (a)/(b)/(c) in runbook. |
| **Product** | Новый read-only tool — только отдельной OP product-волной (name ≠ create). |

### G-OPS-01 — Live limits residual (note)

| | |
|--|--|
| **Note** | [`../manuals/MCP-RAILWAY-HOST.md`](../manuals/MCP-RAILWAY-HOST.md): debt/advance limits могут быть Absent в Live image Soft → residual на Live journal ops. |
| **Order** | Сначала G-AUTH-01; limits — вторичный Soft residual, не invent Pass. |
| **Close (docs)** | **G-AUTH-01 / Bearer first** — limits secondary; Soft≠Live limits note ≠ Live limits Pass. **Manual (MHARD-05 Soft):** [`../manuals/MCP-RAILWAY-HOST.md`](../manuals/MCP-RAILWAY-HOST.md) · bootstrap limits honesty · evidence [`../manuals/evidence/mhard05-limits-soft-ne-live-residual.md`](../manuals/evidence/mhard05-limits-soft-ne-live-residual.md). |

---

## 4. Organic path (preferred, no new tools)

```text
A. NETWORK block Present (chain / RPC / token / wallets / pool)
B. web3 balanceOf(TRISTAN, BASTIAN, POOL)     → req 1 + 4
C. DualAuth Bearer refresh (out-of-band)      → unlock MCP (G-AUTH-01)
D. debt.summary + advance.summary (tristan)   → req 2 compose (G-LEDGER-01)
E. payout.daily preview, no confirm × wallet  → req 3 Soft≠Live (G-PAY-01)
F. Ответ RU · tool ids EN · claim = eth_call/tool result или Unknown
```

```mermaid
flowchart LR
  net[NETWORK Soft]
  web3[web3 balanceOf Soft]
  auth[DualAuth Bearer Soft]
  debt[debt.summary Soft]
  adv[advance.summary Soft]
  pay[payout.daily preview Soft]
  out[Operator report Soft]
  net --> web3 --> out
  auth --> debt --> out
  auth --> adv --> out
  auth --> pay --> out
```

---

## 5. Explicit non-goals

- Invent MCP `balance` / `pool.balance` / `ledger.combined` / `payout.summary` в этой волне
- Private keys; tools 51/52; `token.*` / `capy.deploy|mint`
- Mutators с `confirm_token` без явной команды оператора
- tip / pkg / host code / `.cursor/mcp.json` правки в этой волне
- Локальные NDJSON Absent в workspace ≠ подмена Live host journals

---

## 6. Related

- Bootstrap intermediary: [`../manuals/prompts/mcp-intermediary-bootstrap.md`](../manuals/prompts/mcp-intermediary-bootstrap.md)
- Tools catalog: [`../manuals/MCP-TOOLS-REFERENCE.md`](../manuals/MCP-TOOLS-REFERENCE.md)
- Railway host / DualAuth URLs: [`../manuals/MCP-RAILWAY-HOST.md`](../manuals/MCP-RAILWAY-HOST.md)
- Thin Skill Bearer: [`../manuals/mcp-thin-skill/INSTRUCTIONS.md`](../manuals/mcp-thin-skill/INSTRUCTIONS.md)
- Live residual honesty: [`../manuals/evidence/mcp-live-tool-pass-residual.md`](../manuals/evidence/mcp-live-tool-pass-residual.md)
- Registry SSOT: [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js)
- Confirm SSOT: [`../../host/mcp/actionInvoker.js`](../../host/mcp/actionInvoker.js)
