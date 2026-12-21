# Gap analysis — local mock MCP matrix vs target · 2026-12-21

**UTC:** `2026-12-21T11:45:28Z`  
**Profile:** `capybara` · Soft≠Live  
**Rules:** `@.cursor/rules/analysis.mdc` — claims from disk paths or code `path:line`; ≠ invent Live Pass / REQ Accept / Phase 4 Done  
**Predecessor:** MHARD-15 P6 evidence [`../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`](../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md) · dump `/tmp/mhard15-matrix-2026-12-21T111418640Z.json` (not committed) · wave [`../tasks/run-reports/operator-waves/wave-20261221-capy-lpost15-mhard15.md`](../tasks/run-reports/operator-waves/wave-20261221-capy-lpost15-mhard15.md)  
**This wave:** docs honesty + this gap. Product code, matrix re-run, Live Pass, REQ Accept, MHARD-12/13 Status flip, commit — out of scope.

---

## 1. Актуальное волновое целевое состояние

Волна, которая уже исполнена и провалидирована Soft≠Live: закрыт шов `repay-settled` на локальном mock-контуре.

| Fact | Path |
|------|------|
| LPOST-15 Product Done Soft≠Live · gate PASS unit · **7** tests · **pkg-000213** · P8 `c5acebd` `ede9dd3` `637f6f5` | [`../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) L6 · wave L61 P8 |
| Mapper kind `repay` → journal type `repay-settled` | [`../../packages/core/src/journals/section4JournalRead.js`](../../packages/core/src/journals/section4JournalRead.js) L18 |
| Write fallback `amounts?.amount ?? amount` on event `amount_raw` | [`../../packages/core/src/journals/ledgerJsonMigratePlan.js`](../../packages/core/src/journals/ledgerJsonMigratePlan.js) L739–742 |
| MHARD-15 Product Done Soft≠Live · P7 r2 PASS · OPEN **0** · P6 matrix `2026-12-21T11:14:31Z` · P8 `e5831da` `a2c3e59` `e9d622b` · **pkg-000215** | [`../tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) L6 · Verified L38 |
| Tip pointer | [`../tasks/capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml) `pkg-000215` · tip no flip MHARD-12/13 |
| Matrix E10/E11/E31/E38 **pass** · `EDEBT_CORRUPT` residual **none** | evidence L33–36 · L54–55 · L59 · L78 |
| Local contour | host `http://127.0.0.1:18080` · DB **55322** · `CAPYBARA_ENV_PATH=.env.local-e2e` · DualAuth mint ok · prod **not mutated** · evidence L11–14 |
| MHARD-12 / MHARD-13 Status | **BLOCKED** unchanged · evidence L22–23 |

Backfill t01: **no-op** · `nullBefore=0` · evidence L15. Standalone probe `debt.summary` FAIL `unknown` (нет MCP initialize) при matrix E10/E11 pass — evidence L16–18. AC-H15-02 закрыт контуром матрицы, не standalone probe.

P3 dump `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` ещё держал skip E35/E37/E40. Wave L54 хранит этот P3-снимок. Канон матрицы — P6 `2026-12-21T11:14:31Z`.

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

Позиция: волновое состояние закрывает узкий шов repay на локальном mock. Первичное состояние остаётся открытым. Матрица P6 — честная запись волны (fail/skip не спрятаны). Та же матрица не доказывает чистоту каталога REQ-13 и всех REQ Target Path.

```mermaid
flowchart TB
  waveTarget[WaveTarget_repaySeam_Soft]
  primaryTarget[PrimaryTarget_localReady_allREQ]
  contour[Layer1_localContour]
  matrixSSOT[Layer2_Runthrough_vs_runner]
  evidence[Layer3_evidence_vs_dump]
  hostWire[Layer4_MCP_command_wire]
  reqCatalog[Layer5_REQ01_13_tools]
  productSSOT[Layer6_REQ_ROADMAP_INDEX]
  waveTarget --> contour
  waveTarget --> evidence
  primaryTarget --> matrixSSOT
  primaryTarget --> hostWire
  primaryTarget --> reqCatalog
  primaryTarget --> productSSOT
```

---

## 3. Слои валидации матрицы

Живой повтор матрицы в этой волне не делался. Сверка: evidence P6 · dump `111418640Z` · runner [`../../scripts/mhard12-matrix-e2e.js`](../../scripts/mhard12-matrix-e2e.js) · host/command швы · SSOT.

### Слой 1. Локальный контур

Соответствует волновому состоянию: mock host, local DB 55322, DualAuth, 43/43 строк, prod не мутирован. Первичному состоянию соответствует как локальная mock-готовность контура. Live / Railway / `gfl_reality` этим прогоном не закрыты (evidence L11–14 · E04/E05 pass).

### Слой 2. Контракт матрицы vs runner

SSOT: Runthrough §5 E00–E71 · 43 ID · план L118–171. Порядок ID в evidence совпадает с `MATRIX_ORDER` [`../../scripts/mhard15-execute-local-revalidate.js`](../../scripts/mhard15-execute-local-revalidate.js) L24–28.

Честность записи P6:

- E32–E40: 9/9 pass/fail · skip в полосе 0 · evidence L20 · L76. Это закрывает AC MHARD-15 «run or honest FAIL».
- E41/E71 skip записаны как skip · evidence L62 · L72 · L77.
- Evidence L78 явно пишет `≠ product Pass`.

P0 E00–E05 pass · evidence L30–35. P1 fail строки E35/E36 записаны как fail, не как Pass.

### Слой 3. Evidence vs dump

P6 evidence и dump `111418640Z` совпадают по 43 строкам на `id` + `result`. Итог: pass **36** · fail **5** (`E35 E36 E37 E39 E40`) · skip **2** (`E41 E71`) · residual **0**.

Одна note-расхождение: E71 dump `no child Bearer (not invented)` · evidence L72 и текущий runner L1052 `no child dual-auth token (not invented)`. Result `skip` совпадает.

P3 dump `110529368Z` vs P6: E35/E37/E40 были skip на P3 и fail/run на P6. Исторический P3-ряд wave L54 оставлен как P3.

### Слой 4. Host / command wire

Подтверждённые швы на диске:

| Seam | Path |
|------|------|
| MCP кладёт `CAPYBARA_DEBT_FINE_ID` / `OPERATION_ID` / `SANCTION_TYPE` / `SANCTION_ID` / `DATES` | [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js) L345–350 · `mapArgsToCapybaraEnv` L445–448 · `isolatedEnv` [`../../host/mcp/actionInvoker.js`](../../host/mcp/actionInvoker.js) L335 |
| Command читает `CAPYBARA_SANCTION_TYPE` / `SANCTION_DATES` / `FINE_ID` / `SANCTION_ID` | [`../../packages/core/src/soa/debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L39–42 · поля `operationId` в command нет (L10–24) |
| Mutate path собирает command и создаёт orchestrator только с `command` | [`../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js`](../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js) L120–127 · [`../../packages/core/src/soa/debtLedgerOrchestratorFromCommand.js`](../../packages/core/src/soa/debtLedgerOrchestratorFromCommand.js) L35–38 |
| Command-only ctor ставит `_transportEnv = null` | [`../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L74–76 · `transportEnvText` L101–107 тогда пустой |
| E33 проходит, потому что `due` копируется в `CAPYBARA_DUE` | execute L111–112 · command L37. `sanctionType` / `fineId` / `dates` / `operationId` этот слой из args не копирует (grep `a.sanctionType\|a.fineId\|a.operationId\|a.dates` в execute = 0) |

`cancelFine` / `sanctionAdd` / `sanctionCancel` имеют fallback `command.* \|\| transportEnvText('CAPYBARA_DEBT_*')` (orchestrator L707–709 · L1231–1233 · L1284–1286). На command-only path fallback пустой, а `command.*` пустой из-за других ключей FromEnv.

`reconcile()` читает только `transportEnvText('CAPYBARA_DEBT_OPERATION_ID')` (L956–958). Fallback на command отсутствует.

### Слой 5. Каталог REQ-13 / домен REQ-01

На host 23 tools = E01 pass · [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js) L80–291. REQ-13 Draft · INDEX L31. REQ-01 Draft · INDEX L19. Happy-path mutate на P6 не закрыт для `debt.cancel_fine`, `debt.sanction_add`, `debt.sanction_cancel`, `debt.forgive`, `debt.reconcile`, `debt.resolve_closure`. Child ACL E71 skip. Live Pass / `gfl_reality` вне матрицы.

### Слой 6. Honesty/SSOT vs исполненное состояние

Именованные процессные указатели волны repay обновлены recount `2026-12-21T11:43:17Z`; dashboard L7 pointer gap `2026-12-21T11:45:28Z`: ROADMAP L3/L127–L141 · backlog INDEX L425–L430 / L475–L478 · dashboard L7/L19/L51/L57/L93/L166–L171 · bullrun L5 · MHARD INDEX L25–L28 / L38–L40 · arch 17/05 L42–L67. MHARD-12/13 Status не флипнут. §Now остаётся REQ-08.

Остаточный process drift вне именованных хвостов этой волны (не Accept, не flip):

- [`../requirements/INDEX.md`](../requirements/INDEX.md) L94 LPOST-14 Todo · L112 MHARD-10…13 Todo · MHARD-14 Todo
- backlog INDEX L467–L469 LPOST-01…03 Todo при package INDEX L11–L13 Done
- dashboard L50 JNORM-14…18 Todo при INDEX L451–L455 Done
- dashboard L51/L57 добиты в этой honesty-волне к package/REQ recount
- LPOST package INDEX L24 LPOST-14 всё ещё `PASS Soft≠Live` при global INDEX L475 Done
- ROADMAP L135 / L158 историческое «implement Absent» для REQ-13
- MHARD INDEX L10 / L36 исторические штампы runtime close «pkg Absent» на дату `2026-12-19T12:17:06Z`

---

## 4. Fail / skip с корнями path:line

| ID | P6 | Dump / evidence | Root |
|----|----|-----------------|------|
| E35 | fail | note `no fineId after E34` · dump L152–155 · evidence L56 | E34 pass. `fine()` возвращает payload без `event_id` / `fineId` · orchestrator L688–697. `debt.show` отдаёт `card` без id штрафа · read L254–265 · `debtCardFor` L157–182 (агрегаты + sanctions, без fine event id). Runner harvest L604–623 ищет `fineId` / `event_id` / `latestFineEventId` L117–131 по `journal/events/lines`, которых show не отдаёт. Затем dummy UUID L655–661. Даже при найденном id: host L345 `CAPYBARA_DEBT_FINE_ID` · command L41 читает `CAPYBARA_FINE_ID` · ctor L76 обнуляет transport. |
| E36 | fail | `EDEBT_VALIDATION` · `CAPYBARA_DEBT_SANCTION_TYPE must be gadget or block-new-debts` · dump L157–161 | Runner шлёт `sanctionType: gadget` и `dates` L664–679. Host L348–350 пишет `CAPYBARA_DEBT_*`. Command L39–40 читает `CAPYBARA_SANCTION_TYPE` / `CAPYBARA_SANCTION_DATES`. Domain L1231–1236 видит пустой type. Это MCP→command wire gap, не «нужны dates»: dates error был бы L1240–1241 `a gadget sanction needs at least one date`. |
| E37 | fail | note `E36=EDEBT_VALIDATION` · dump L163–166 | Каскад: нет `sanctionId` после E36. Тот же ключ: host L349 `CAPYBARA_DEBT_SANCTION_ID` · command L42 `CAPYBARA_SANCTION_ID`. |
| E38 | pass | `repay mock ok` · dump L168–171 | Шов repay на матрице закрыт. `repay()` возвращает `operationId` L933–940. |
| E39 | fail | `EMCP_CONFIRM_TOKEN_MISMATCH` · dump L173–176 | Runner Phase A `debt.forgive` передаёт `reason: e2e-forgive` L798–801. Phase B — только `wallet`+`debtId` L804–807. Hash confirm считается по `isolatedEnv` · [`../../host/mcp/confirmTokenStore.js`](../../host/mcp/confirmTokenStore.js) L220–230 · consume mismatch L190–194 · actionInvoker hash L348–351 / consume L388–392. Dump совпадает с runner drift Phase A/B; доменный отказ forgive этим fail не доказан. |
| E40 | fail | `CAPYBARA_DEBT_OPERATION_ID is required` · dump L178–182 | E38 pass, runner harvest `operationId` L752–766 и вызывает reconcile L820–846. Host L347 пишет `CAPYBARA_DEBT_OPERATION_ID`. Command поля нет. Command-only ctor L76. `reconcile()` L956–958 видит пустой transport. |
| E41 | skip | `no pending closure state in runner` · dump L184–187 | Runner L859 skip по контракту §5 L150. skip ≠ Pass. |
| E71 | skip | skip · dump L234–237 | Runner L1052 skip: нет child dual-auth token. §5 L160. skip ≠ Pass. |

E35–E40 лежат вне шва repay-settled. E38 pass не закрывает E40: repay id на command-path до `reconcile()` не доходит.

---

## 5. Pass-строки с ослабленным критерием

Эти строки честно записаны как pass матрицы. Они не равны успешной доменной операции «чистоты функционала».

| ID | Dump note | Runner | Почему ослаблено |
|----|-----------|--------|------------------|
| E12 | `EDEBT_VALIDATION` | L338–346 | validation-класс даёт pass; любой другой `ok===false` тоже пишется pass L345–346 |
| E17 | `ok empty or sparse sections` | L412–416 | Runthrough L131 допускает ok **или** честный fail; runner ставит `pass` и на fail L414–415. В этом dump факт — ok |
| E26 | `EMCP_INVOKE` | L503–504 | pass на любой `!ok`, без проверки catalog-кода. Runthrough L138: catalog unknown system fail |
| E54 | `honest EADVANCE_VALIDATION` | L946–948 · L954 | pass и при fail forgive / limits; Runthrough L155: ok **или** limits fail честный |
| E70 | `documented FAIL: Phase A on amount=0` | L1033–1034 | Phase A `needs_confirm` на `amount=0` пишется pass. Runthrough L159: validation fail, journal не растёт |

P1 exit L166 допускает documented FAIL. Метка runner всё равно `pass`. Читать эти пять строк как успешный happy-path нельзя.

---

## 6. Coverage REQ-13 tools vs happy-path

23 tools = E01. Матрица покрывает каталог вызовами. Happy-path на P6:

| Tool | Matrix | Happy-path local mock |
|------|--------|------------------------|
| `family.check` | E02–E04 | pass (auth/read) |
| `capy.sweep` | E20 | pass mock |
| `payout.daily` | E23–E24 | pass Phase B |
| `pool.charge` | E21–E22 | pass |
| `activity.validate_payout` | E25–E26 | E25 pass · E26 pass на `EMCP_INVOKE` |
| `debt.summary` | E10–E12 | pass · repay residual нет |
| `debt.show` | E13/E32 | pass read |
| `debt.create` | E30–E31 · E70 | create pass · E70 pass как documented FAIL |
| `debt.repay` | E38 | pass mock |
| `debt.fine` | E34 | pass mutate · id штрафа в ответе нет |
| `debt.set_due` | E33 | pass |
| `debt.cancel_fine` | E35 | **fail** · happy-path нет |
| `debt.sanction_add` | E36 | **fail** · happy-path нет |
| `debt.sanction_cancel` | E37 | **fail** cascade · happy-path нет |
| `debt.forgive` | E39 | **fail** confirm mismatch · happy-path нет |
| `debt.reconcile` | E40 | **fail** operationId wire · happy-path нет |
| `debt.resolve_closure` | E41 | **skip** |
| `advance.summary` / `advance.show` | E14–E15 · E52 | pass |
| `advance.issue` | E50–E51 | pass |
| `advance.settle` | E53 | pass |
| `advance.forgive` | E54 | pass как honest `EADVANCE_VALIDATION` |
| `statement.report` | E16–E17 | pass |
| child ACL | E71 | **skip** |

Confirm band E60–E62 pass. Это не Live Pass.

---

## 7. Вердикт

**Волна repay закрыта Soft≠Live.** LPOST-15 mapper/write + MHARD-15 P6: E10/E11/E31/E38 pass · `EDEBT_CORRUPT` residual нет · MHARD-12/13 остаются BLOCKED.

**Локальная чистота по всем требованиям не закрыта.** Пять fail вне шва repay · два skip · пять pass с ослабленным критерием · happy-path mutate не закрыт для шести debt tools · E71 child ACL не исполнен · REQ-01…06/08/11–21 Draft · REQ-13/15/17 не Accepted · Live Pass Absent · §Now REQ-08 ACL · overall `1/6`.

Матрица как evidence волны честна в записи fail/skip. Матрица как доказательство первичного целевого состояния нечестна, если pass-строки читать как полную чистоту каталога.

Код и повтор матрицы в этот документ не входят. Residual следующей волны — только по явной команде оператора.

---

## 8. Honesty summary

| Deliverable | State |
|-------------|-------|
| Этот gap markdown | Present Soft≠Live |
| Wave repay-settled seam | **Closed Soft≠Live** |
| Local mock contour for MHARD-15 | **Present Soft≠Live** |
| Catalog happy-path REQ-13 / REQ-01 debt mutate | **Open** · fail/skip/loosened pass |
| Live Pass / REQ-13/15/17 Accept / Phase 4 Done | **Absent** |
| MHARD-12/13 Status | **BLOCKED** unchanged |
| Product code / matrix re-run / commit in this wave | **Out of scope** |

---

## 9. Pointer — matrix runner honesty revalidate · `2026-12-21T12:20:00Z`

Этот раздел фиксирует следующую волну: фикс **самой матрицы**. Исторический gap выше остаётся снимком P6 `2026-12-21T11:14:31Z`. Канон нового прогона: [`../manuals/evidence/mhard-matrix-runner-honesty-revalidate-evidence.md`](../manuals/evidence/mhard-matrix-runner-honesty-revalidate-evidence.md) · dump `/tmp/mhard-matrix-honesty-2026-12-21T121946867Z.json` (не коммитить). MHARD-15 evidence и исторические MHARD-12 файлы не переписывались.

Runner [`../../scripts/mhard12-matrix-e2e.js`](../../scripts/mhard12-matrix-e2e.js) L16 словарь `pass|fail|skip|residual|documented_fail`. E39 Phase A/B несут один `forgiveArgs` L830–837. Dummy UUID в runner нет. E35 без id → fail L738, mutate не зовётся. E40 без id → skip L868. E71 note L1101.

Прогон `2026-12-21T12:19:46Z`–`12:20:00Z`: 43/43 · pass **34** · fail **6** (`E35 E36 E37 E39 E40 E70`) · documented_fail **1** (`E54`) · skip **2** (`E41 E71`) · residual **0**. Soft≠Live · ≠ Live Pass.

| ID | Honesty fact |
|----|----------------|
| E35 | fail `no fineId in host payload after E34` · [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L688–697 · [`debtLedgerReadService.js`](../../packages/core/src/soa/debtLedgerReadService.js) L157–182 |
| E36 | fail host `CAPYBARA_DEBT_SANCTION_TYPE must be gadget or block-new-debts` · MCP пишет `CAPYBARA_DEBT_SANCTION_TYPE` [`toolRegistry.js`](../../host/mcp/toolRegistry.js) L348 · command читает `CAPYBARA_SANCTION_TYPE` [`debtLedgerCommand.js`](../../packages/core/src/soa/debtLedgerCommand.js) L39 |
| E37 | fail cascade `E36=…` без dummy UUID |
| E39 | больше не `EMCP_CONFIRM_TOKEN_MISMATCH`. Честный domain fail `amount, percent, and all are mutually exclusive` · [`debtPortion.js`](../../packages/core/src/debt/debtPortion.js) L37–39 |
| E40 | id снят с repay, вызов reconcile состоялся, fail `CAPYBARA_DEBT_OPERATION_ID is required` · [`debtLedgerOrchestratorService.js`](../../packages/core/src/soa/debtLedgerOrchestratorService.js) L74–76 · L956–958 |
| E54 | `documented_fail` `EADVANCE_VALIDATION` · `CAPYBARA_ADVANCE_REASON is required` |
| E70 | fail `Phase A needs_confirm on amount=0` · прежний pass на этом факте снят |
| E41 | skip: `debt.show` card `pendingResolve` false [`debtLedgerReadService.js`](../../packages/core/src/soa/debtLedgerReadService.js) L176 |
| E71 | skip `no child dual-auth token (not invented)` |

Промежуточный прогон `2026-12-21T12:18:30Z` дал E31 `create denied: open_debts` после повторных локальных creates (`max_open_debts` 5 · [`../../config/debt-limits.json`](../../config/debt-limits.json) L3). Канон этой волны — прогон после MCP repay остатков e2e-долгов на local mock. Product wire не чинился. Tip `pkg-000215` · MHARD-12/13 BLOCKED · §Now REQ-08 · overall ROADMAP `1/6`. Коммит не делался.

Свежий current-code gap: [`gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · evidence [`../manuals/evidence/mhard-matrix-current-code-honesty-gap-revalidate-evidence.md`](../manuals/evidence/mhard-matrix-current-code-honesty-gap-revalidate-evidence.md) `2026-12-21T12:31:03Z`.
