# Gap analysis — current code vs new local mock MCP matrix · 2026-12-21

**UTC:** `2026-12-21T12:31:16Z`  
**Profile:** `capybara` · Soft≠Live  
**Rules:** `@.cursor/rules/analysis.mdc` — claims from disk paths or code `path:line`; ≠ invent Live Pass / REQ Accept / Phase 4 Done  
**Fresh evidence:** [`../manuals/evidence/mhard-matrix-current-code-honesty-gap-revalidate-evidence.md`](../manuals/evidence/mhard-matrix-current-code-honesty-gap-revalidate-evidence.md) · dump `/tmp/mhard-matrix-honesty-2026-12-21T123048193Z.json` (not committed)  
**Predecessor honesty runner:** [`../manuals/evidence/mhard-matrix-runner-honesty-revalidate-evidence.md`](../manuals/evidence/mhard-matrix-runner-honesty-revalidate-evidence.md) canon `2026-12-21T12:20:00Z` · historical MHARD-15 P6 [`../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`](../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md) canon `2026-12-21T11:14:31Z`  
**This wave:** fresh matrix run + this gap. Product wire, Live Pass, REQ Accept, MHARD-12/13 Status flip, §Now shift, commit — out of scope.

---

## 1. Актуальное целевое состояние

Волна, которая уже исполнена Soft≠Live до этого прогона:

1. Шов `repay-settled` закрыт: LPOST-15 Product Done Soft≠Live · MHARD-15 Product Done Soft≠Live.
2. Матрица как измеритель ужесточена: словарь `pass|fail|skip|residual|documented_fail`.

Этот прогон проверяет **актуальный код** новой матрицей. Целевое этой волны: честная таблица E00–E71 на local mock. Happy-path product mutate долга этой волной не чинится.

| Fact | Path |
|------|------|
| LPOST-15 Product Done Soft≠Live · gate PASS unit · **7** tests · **pkg-000213** | [`../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) L6 |
| Mapper kind `repay` → journal type `repay-settled` | [`../../packages/core/src/journals/section4JournalRead.js`](../../packages/core/src/journals/section4JournalRead.js) L18 |
| Write fallback `amounts?.amount ?? amount` | [`../../packages/core/src/journals/ledgerJsonMigratePlan.js`](../../packages/core/src/journals/ledgerJsonMigratePlan.js) L739–742 |
| MHARD-15 Product Done Soft≠Live · P6 matrix `2026-12-21T11:14:31Z` · **pkg-000215** | [`../tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) L6 · L38 |
| Tip pointer | [`../tasks/capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml) `pkg-000215` · tip no flip MHARD-12/13 |
| Runner vocab | [`../../scripts/mhard12-matrix-e2e.js`](../../scripts/mhard12-matrix-e2e.js) L16 |
| Fresh matrix | evidence L9–10 · L19 · 43/43 · pass **34** · fail **6** · documented_fail **1** · skip **2** · residual **0** |
| Repay seam still holds | E10/E11/E31/E38 **pass** · `EDEBT_CORRUPT` residual **none** · evidence L17 · L38–39 · L54 · L61 · L80 |
| Local contour | host `http://127.0.0.1:18080` · DB **55322** · `CAPYBARA_ENV_PATH=.env.local-e2e` · DualAuth mint ok · prod **not mutated** · evidence L11–14 |
| MHARD-12 / MHARD-13 Status | **BLOCKED** unchanged · [`../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md) L25–L26 · evidence L24–25 |

Backfill t01: **no-op** · `nullBefore=0` · evidence L15. Standalone probe `debt.summary` FAIL `unknown` при matrix E10/E11 pass — evidence L16–17.

Preflight этого прогона: `CAPY_MODE=mock` · health `{"ok":true}` · DB `55322` up. Remainder `>0`: tristan **1** · bastian **1**. Cap `max_open_debts: 5` [`../../config/debt-limits.json`](../../config/debt-limits.json) L3 не был достигнут. MCP cleanup не вызывался.

Свежая таблица совпала с honesty canon `2026-12-21T12:20:00Z` по цветам non-pass: E35/E36/E37/E39/E40/E70 fail · E54 documented_fail · E41/E71 skip.

---

## 2. Позиционирование относительно первичного целевого состояния

Первичное более общее целевое состояние: готовность локальной среды и чистота функционала по всем требованиям Target Path.

| Primary target | Disk now |
|----------------|----------|
| ROADMAP overall | [`../tasks/backlog-stories/ROADMAP.md`](../tasks/backlog-stories/ROADMAP.md) L9 `1/6` · Phase 1 Done |
| §Now | dashboard [`../tasks/capybara-backlog-dashboard.md`](../tasks/capybara-backlog-dashboard.md) L37–39 **REQ-08** ACL · не сдвинут |
| REQ Accepted | REQ-07 / REQ-09 / REQ-10 · [`../requirements/INDEX.md`](../requirements/INDEX.md) L26–L28 |
| REQ Draft | REQ-01…06 · REQ-08 · REQ-11…21 · INDEX L19–L39 · REQ-13/15/17 Draft L31/L33/L35 |
| Live MCP Pass | **Absent** · dashboard L172 · `live-mcp-hardening-pass-result.md` на диске нет |
| Phase 4 / Phase 5 | Phase 4 Residual · Phase 5 Todo · dashboard L19–L20 |
| Runthrough §5 | P1 = PASS или documented FAIL; skip ≠ Pass; residual ≠ product Pass · [`.cursor/plans/Capy Local Runthrough Magic.plan.md`](../../../.cursor/plans/Capy%20Local%20Runthrough%20Magic.plan.md) L164–171 |

Позиция: волновое состояние закрывает узкий шов repay и честный измеритель. Первичное состояние остаётся открытым. Новая матрица честно пишет fail/skip/documented_fail. Она не доказывает чистоту каталога REQ-13 и всех REQ Target Path.

```mermaid
flowchart TB
  waveTarget[WaveTarget_honestMeter_repaySeam_Soft]
  primaryTarget[PrimaryTarget_localReady_allREQ]
  contour[Layer1_localContour]
  matrixSSOT[Layer2_Runthrough_vs_runner]
  evidence[Layer3_evidence_vs_dump]
  hostWire[Layer4_MCP_command_wire]
  reqCatalog[Layer5_REQ01_13_tools]
  productSSOT[Layer6_REQ_ROADMAP_INDEX]
  waveTarget --> contour
  waveTarget --> evidence
  waveTarget --> matrixSSOT
  primaryTarget --> hostWire
  primaryTarget --> reqCatalog
  primaryTarget --> productSSOT
```

---

## 3. Слои валидации

### Layer 1 — local contour

| Check | Fresh fact |
|-------|------------|
| Host | `127.0.0.1:18080` · evidence L11 |
| Mode | `CAPY_MODE=mock` · E05 pass · evidence L37 |
| DB | local **55322** · prod not mutated · evidence L12 |
| DualAuth | mint ok · token not logged · evidence L13–14 |
| Health gate | execute `healthCode = ok===true ? '200' : 'body-not-ok'` [`../../scripts/mhard15-execute-local-revalidate.js`](../../scripts/mhard15-execute-local-revalidate.js) L164 |

Contour для mock-матрицы **Present Soft≠Live**. Это не Live Pass.

### Layer 2 — Runthrough §5 vs runner

Контракт: [`.cursor/plans/Capy Local Runthrough Magic.plan.md`](../../../.cursor/plans/Capy%20Local%20Runthrough%20Magic.plan.md) L113–171.

| ID | Expect PASS | Fresh runner |
|----|-------------|--------------|
| E01 | 23 tools · L119 | `toolCount === 23` · [`mhard12-matrix-e2e.js`](../../scripts/mhard12-matrix-e2e.js) L374 · dump `23 tools` |
| E35 | cancel_fine ok · L145 | fail `no fineId in host payload after E34` · L738 · mutate не звался |
| E39 | forgive ok · L148 | Phase A/B один `forgiveArgs` L830–837 · domain fail, не confirm mismatch |
| E40 | existing `operationId` иначе skip · не invent · L149 | harvest L247–256 · вызов с harvested id L849–862 · fail host code |
| E41 | pending closure иначе skip · L150 | card `pendingResolve` L892–896 |
| E54 | ok или limits fail честный · L155 | `documented_fail` · не pass |
| E70 | validation fail, journal не растёт · L159 | fail `Phase A needs_confirm on amount=0` L1089–1090 |
| E71 | skip без child session · L160 | skip L1101 · note `no child dual-auth token (not invented)` |

Dummy UUID `00000000-0000-0000-0000-000000000000` в dump и evidence **нет**. Probe overall считает `documented_fail` отдельно от pass [`../../scripts/mhard12-probe-local-contour.js`](../../scripts/mhard12-probe-local-contour.js) L157–176. Probe в этой волне не запускался: он пишет historical MHARD-12 evidence.

### Layer 3 — evidence vs dump

| Check | Fact |
|-------|------|
| 43 ID | dump rows 43 · unique 43 · evidence table L32–74 |
| Counts | pass 34 · fail 6 · documented_fail 1 · skip 2 · residual 0 · evidence L19 |
| Skip ≠ Pass | E41 · E71 · evidence L21 · L79 |
| documented_fail ≠ pass | E54 · evidence L22 |
| Secrets | dump/evidence без значения `confirm_token` · E70 raw redacted |
| Historical files | hashes unchanged vs preflight: honesty 12:20 · MHARD-15 P6 · MHARD-12 execute · MHARD-12 rerun-after-lpost14 |

### Layer 4 — MCP → command wire

Command-only ctor [`debtLedgerOrchestratorFromCommand.js`](../../packages/core/src/soa/debtLedgerOrchestratorFromCommand.js) L35–38 передаёт `command` без env bag. Orchestrator тогда ставит `_transportEnv = null` [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L74–76. `transportEnvText` L101–107 возвращает `''`.

`executeDebtAdvanceMutateFromEnv` кладёт isolatedEnv в `debtLedgerCommandFromEnv({...isolatedEnv})` [`executeDebtAdvanceMutateFromEnv.js`](../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js) L122–126. Command читает ключи без `DEBT_` infix: `CAPYBARA_SANCTION_TYPE` / `CAPYBARA_SANCTION_DATES` / `CAPYBARA_FINE_ID` / `CAPYBARA_SANCTION_ID` [`debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L39–42. MCP пишет `CAPYBARA_DEBT_SANCTION_TYPE` / `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID` / `CAPYBARA_DEBT_DATES` / `CAPYBARA_DEBT_OPERATION_ID` [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L345–350.

Это product residual. Матрица его записала, не спрятала.

### Layer 5 — REQ-01 / REQ-13 catalog

23 family tools на диске [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L80–291. Fresh E01 pass `23 tools`. REQ-13 Status **Draft** INDEX L31. Operator accept REQ-13 AC **Pending** dashboard L173.

Happy-path на этом прогоне:

| Tool | Matrix | Fresh |
|------|--------|-------|
| `debt.create` / `debt.show` / `debt.set_due` / `debt.fine` / `debt.repay` | E30–E34 · E38 | pass |
| `debt.cancel_fine` | E35 | **fail** · id нет в host payload |
| `debt.sanction_add` | E36 | **fail** · host `EDEBT_VALIDATION` |
| `debt.sanction_cancel` | E37 | **fail** cascade |
| `debt.forgive` | E39 | **fail** · domain portion |
| `debt.reconcile` | E40 | **fail** · `CAPYBARA_DEBT_OPERATION_ID is required` |
| `debt.resolve_closure` | E41 | **skip** · pendingResolve false |
| `advance.forgive` | E54 | **documented_fail** · reason required |
| child ACL | E71 | **skip** |

### Layer 6 — SSOT statuses

Tip `pkg-000215` не флипался. MHARD-12/13 BLOCKED. §Now REQ-08. REQ Accept этой волной нет. Product code `packages/core` / `host/mcp` не менялся.

---

## 4. Полная таблица свежего прогона vs Expect PASS

Источник цветов: evidence L32–74 · dump `/tmp/mhard-matrix-honesty-2026-12-21T123048193Z.json`. Expect: Runthrough L117–160.

| ID | Expect PASS | Fresh | Note |
|----|-------------|-------|------|
| E00 | `{"ok":true}` | pass | GET /health 200 ok:true |
| E01 | 23 tools | pass | 23 tools |
| E02 | dual deny / session missing | pass | EAUTH_DUAL_DENY |
| E03 | `EAUTH_SESSION_INVALID` class | pass | EAUTH_SESSION_INVALID class |
| E04 | ok, mode=mock | pass | ok mode=mock |
| E05 | env mock; URL local | pass | CAPY_MODE=mock · local URL |
| E10 | debt.summary ok | pass | debt.summary ok |
| E11 | debt.summary ok | pass | debt.summary ok |
| E12 | validation fail | pass | EDEBT_VALIDATION |
| E13 | EDEBT_VALIDATION not found | pass | EDEBT_VALIDATION |
| E14 | ok, mode=mock | pass | bastian+tristan ok mode=mock |
| E15 | EADVANCE_VALIDATION | pass | EADVANCE_VALIDATION |
| E16 | keys movement/debt/advance | pass | statement sections present |
| E17 | ok empty or honest fail | pass | ok empty or sparse sections |
| E20 | ok, mock:true | pass | capy.sweep ok mock |
| E21 | needs_confirm | pass | needs_confirm |
| E22 | ok, mock:true | pass | pool.charge B ok |
| E23 | needs_confirm | pass | needs_confirm |
| E24 | ok or residual | pass | payout.daily B ok |
| E25 | ok or honest catalog/validation fail | pass | validate ok |
| E26 | catalog unknown system fail | pass | EMCP_INVOKE · family-catalog unknown system |
| E30 | needs_confirm | pass | needs_confirm |
| E31 | ok + debtId | pass | debtId present |
| E32 | card same id | pass | debt.show matches |
| E33 | set_due ok | pass | set_due ok |
| E34 | fine ok | pass | fine ok |
| E35 | cancel_fine ok | **fail** | no fineId in host payload after E34 |
| E36 | sanction_add ok | **fail** | EDEBT_VALIDATION · CAPYBARA_DEBT_SANCTION_TYPE must be gadget or block-new-debts |
| E37 | sanction_cancel ok | **fail** | E36=EDEBT_VALIDATION · CAPYBARA_DEBT_SANCTION_TYPE must be gadget or block-new-debts |
| E38 | mock repay ok | pass | repay mock ok |
| E39 | forgive ok | **fail** | EDEBT_VALIDATION · amount, percent, and all are mutually exclusive |
| E40 | reconcile with harvested id or skip | **fail** | EDEBT_VALIDATION · CAPYBARA_DEBT_OPERATION_ID is required |
| E41 | run if pending closure else skip | skip | no pending closure state in runner |
| E50 | needs_confirm | pass | needs_confirm |
| E51 | ok + advanceId | pass | advanceId |
| E52 | advance.show card | pass | advance.show |
| E53 | settle ok | pass | settle ok |
| E54 | ok or honest limits fail | **documented_fail** | honest EADVANCE_VALIDATION · CAPYBARA_ADVANCE_REASON is required |
| E60 | stays Phase A | pass | still needs_confirm |
| E61 | EMCP_CONFIRM_TOKEN_UNKNOWN | pass | reuse token unknown |
| E62 | mismatch / unknown | pass | EMCP_CONFIRM_TOKEN_MISMATCH |
| E70 | validation fail, journal не растёт | **fail** | Phase A needs_confirm on amount=0 |
| E71 | skip without child session | skip | no child dual-auth token (not invented) |

P0 E00–E05 все pass. P1 create/read/repay seam pass. Happy-path cancel_fine / sanction / forgive / reconcile **не** закрыт.

---

## 5. Разбор non-pass

### E35 fail — нет `fineId` в host payload

Runner после E34 harvest [`mhard12-matrix-e2e.js`](../../scripts/mhard12-matrix-e2e.js) L221–233 ищет `fineId` / `event_id` в `fine()` и `debt.show`. `fine()` возвращает payload без id штрафа [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L688–697. `debt.show` отдаёт `card` [`debtLedgerReadService.js`](../../packages/core/src/soa/debtLedgerReadService.js) L254–265. `debtCardFor` L157–182 не содержит fine id; `sanctions` есть, fine events нет.

Без id runner пишет fail L738 и **не** зовёт `debt.cancel_fine`. Dummy UUID нет. SQL harvest запрещён этой волной и не делался.

Класс: **product API gap**. Матрица записала честный fail. Happy-path E35 по Runthrough L145 не исполнен.

### E36 fail — sanction type не доходит до command

Dump raw: `EDEBT_VALIDATION` · `CAPYBARA_DEBT_SANCTION_TYPE must be gadget or block-new-debts`. Это проверка `SANCTION_TYPES.has(sanctionType)` [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L1231–1235. `sanctionType` берётся из `command.sanctionType` или `transportEnvText('CAPYBARA_DEBT_SANCTION_TYPE')`. Command читает `CAPYBARA_SANCTION_TYPE` [`debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L39. MCP map пишет `CAPYBARA_DEBT_SANCTION_TYPE` [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L348. `_transportEnv` null L74–76, fallback пуст. Итог: пустой type → validation.

Runner передал `sanctionType: 'gadget'` L741–745. Аргумент матрицы совпадает с Expect L146. Fail — product wire.

### E37 fail — cascade без dummy UUID

E36 fail, `sanctionId` не harvested. Runner L780–783 пишет `E36=…` и не зовёт `debt.sanction_cancel`. Cancel читает `command.sanctionId` или `CAPYBARA_DEBT_SANCTION_ID` L1285; command field — `CAPYBARA_SANCTION_ID` [`debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L42. Даже после починки E36 этот ключ останется отдельным residual, пока command не читает MCP key или transportEnv не жив.

### E39 fail — domain portion, не confirm drift

Phase A/B несут один объект `forgiveArgs`: `wallet`, `debtId`, `reason: e2e-forgive` L830–837. Confirm hash = `toolId` + sorted isolatedEnv [`confirmTokenStore.js`](../../host/mcp/confirmTokenStore.js) L220–230. Fresh note больше не `EMCP_CONFIRM_TOKEN_MISMATCH` (так было на MHARD-15 P6 evidence L60).

Dump raw: `amount, percent, and all are mutually exclusive`. `forgive()` зовёт `portionFrom` [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L578 · L201–207. Runner не передал `amount` / `percent` / `all`. `resolveDebtPortion` требует ровно один из трёх [`debtPortion.js`](../../packages/core/src/debt/debtPortion.js) L37–39. `chosen !== 1` даёт этот текст и при нуле выбранных полей.

Класс: product/CLI default vs MCP args. Матричный drift Phase A/B закрыт. Happy-path forgive по L148 не исполнен.

### E40 fail — reconcile читает только transportEnv

E38 pass. `repay()` возвращает `operationId` L933–940. Harvest L247–256 нашёл id: иначе E40 был бы skip L867–868. Вызов reconcile состоялся с harvested `operationId` L849–862.

`reconcile()` читает **только** `transportEnvText('CAPYBARA_DEBT_OPERATION_ID')` L956–958. Command object не содержит `operationId` [`debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L10–43. MCP пишет `CAPYBARA_DEBT_OPERATION_ID` [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L347. `_transportEnv` null → id пуст → `CAPYBARA_DEBT_OPERATION_ID is required`. Dump raw совпал.

### E54 documented_fail — forgive без reason

Runthrough L155: ok или честный limits fail. Runner второй issue `advance.forgive` args: `wallet` + `advanceId` L986–989, без `reason`. Schema `reason` optional [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L55–61. Domain `advance.forgive` требует reason [`advanceLedgerOrchestratorService.js`](../../packages/core/src/soa/advanceLedgerOrchestratorService.js) L911–913. Dump raw: `CAPYBARA_ADVANCE_REASON is required`.

Класс смешанный:

- Матрица: args неполные относительно domain; happy-path forgive не измерен.
- Product: schema optional vs domain required.
- Scoring: `documented_fail` ≠ pass. Контрактный limits fail на этом прогоне не наблюдался.

### E70 fail — Phase A `needs_confirm` на `amount=0`

Expect L159: validation fail, journal не растёт. Confirm gate срабатывает до domain [`actionInvoker.js`](../../host/mcp/actionInvoker.js) L343–375. `debt.create` с `amount: '0'` получает Phase A token. Domain `parseHumanToRaw` отверг бы `raw <= 0n` [`debtAmount.js`](../../packages/core/src/debt/debtAmount.js) L44–46, но Phase A до этого не доходит. Runner L1089–1090 пишет fail. Прежний pass на `needs_confirm` снят.

Journal count проверяется L1086–1094. Fresh note не говорит, что journal вырос.

### E41 skip — pending closure не наблюдался

После E38 runner читает card L881–896. `pendingResolve` = remainder 0 и unresolved sanctions [`debtLedgerReadService.js`](../../packages/core/src/soa/debtLedgerReadService.js) L176. E36 не создал sanction, E38 partial repay `amount: '1'`. Fresh skip: `no pending closure state in runner`. State не invent. `debt.resolve_closure` не звался.

### E71 skip — child session нет

Runthrough L160: skip если нет child Bearer, не invent login. `mintLocalBearer` минтит parent key [`mhard12-local-auth-mint.js`](../../scripts/mhard12-local-auth-mint.js) L54–74. Runner L1101 skip с note `no child dual-auth token (not invented)`. Evidence L74 совпал с dump. Child ACL не исполнен.

---

## 6. Что закрыто измерителем vs product residual

Матрица как измеритель на этом прогоне:

- pass только на ужесточённый критерий runner.
- documented_fail не спрятан в pass.
- skip ≠ Pass.
- Phase A/B E39 совпали.
- dummy UUID нет.
- E35/E37 fail без mutate с выдуманным id.
- E40 вызван с harvested id.
- E70 больше не маскирует Phase A на нуле.

Product residual, который матрица честно оставила красным:

| Gap | IDs | Owner class |
|-----|-----|-------------|
| `fine()` / `debt.show` не отдают fine id | E35 | product API |
| MCP `CAPYBARA_DEBT_*` vs command `CAPYBARA_SANCTION_*` / `CAPYBARA_FINE_ID` / `CAPYBARA_SANCTION_ID` | E36 · later E37 | product wire |
| `_transportEnv=null` · reconcile only transport | E40 | product wire |
| forgive portion без amount/percent/all | E39 | product args/default |
| advance.forgive reason optional vs required; runner без reason | E54 | matrix args + product schema/domain |
| create amount=0 даёт Phase A до validation | E70 | product confirm gate |
| pendingResolve false после partial repay без sanction | E41 | coverage skip, не invent |
| child Bearer absent | E71 | coverage skip, не invent |

Шов repay E10/E11/E31/E38 **не регресснул**. `EDEBT_CORRUPT` residual нет.

---

## 7. Вердикт

**Матрица как измеритель честна Soft≠Live.** Свежий прогон `2026-12-21T12:30:48Z`–`12:31:03Z` повторил honesty-таблицу: 34 pass · 6 fail · 1 documented_fail · 2 skip. Fail/skip не спрятаны.

**Волна repay закрыта Soft≠Live.** E10/E11/E31/E38 pass · `EDEBT_CORRUPT` residual нет.

**Локальная чистота по всем требованиям не закрыта.** Happy-path `debt.cancel_fine` / `sanction_add` / `sanction_cancel` / `forgive` / `reconcile` не исполнен. E54 documented_fail. E41/E71 skip. REQ-01…06/08/11–21 Draft. REQ-13/15/17 не Accepted. Live Pass Absent. §Now REQ-08 ACL. overall `1/6`. MHARD-12/13 BLOCKED.

Этот документ не чинит product wire и не является Live Pass. Residual следующей волны — только по явной команде оператора.

---

## 8. Honesty summary

| Deliverable | State |
|-------------|-------|
| Этот gap markdown | Present Soft≠Live |
| Fresh matrix evidence | Present Soft≠Live · `2026-12-21T12:31:03Z` |
| Honesty runner canon 12:20 | **not rewritten** |
| MHARD-15 P6 / MHARD-12 historical | **not rewritten** |
| Wave repay-settled seam | **Closed Soft≠Live** |
| Matrix as honest meter | **Closed Soft≠Live** for scoring/harvest/skip |
| Catalog happy-path REQ-13 / REQ-01 debt mutate | **Open** · fail/skip/documented_fail |
| Live Pass / REQ-13/15/17 Accept / Phase 4 Done | **Absent** |
| MHARD-12/13 Status | **BLOCKED** unchanged |
| Product code / commit in this wave | **Out of scope** |
