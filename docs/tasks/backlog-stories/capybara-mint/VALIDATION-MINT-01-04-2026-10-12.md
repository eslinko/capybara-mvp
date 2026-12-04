# Validation: STORY-SCR-CAPY-MINT-01..04 (post-wave)

- **Тип:** validation / re-verify against disk · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-10-12
- **Режим:** только анализ. Runtime HTML/JS **не** менялся этим документом.
- **Wave SSOT:** [bullrun-launch-index.md](../../bullrun-launch-index.md) · [wave-20261012-capy-mint.md](../../run-reports/operator-waves/wave-20261012-capy-mint.md)

---

## 1. Вердикт

**Структурные AC MINT-01..04 — выполнены** (файлы на диске, wire HTML↔JS, docs).

**Операторский UX «клик → видно ошибку» — не выполнен:** блок `#status` остаётся невидимым из‑за CSS; при placeholder RPC / нулевом MATIC оператор воспринимает экран как «пустоту». Это **открытый gap** → закрывается пакетом MINT-05/06 + Matrix terminal (не регрессия AC «реального mint path», а gap наблюдения).

---

## 2. Артефакты на диске (verified)

| Путь | Роль |
|------|------|
| [`capybara/scripts/capybara-mint-config.js`](../../../../scripts/capybara-mint-config.js) | `CapyMintConfig`: address, RPC, explorer, decimals, chainId, ABI |
| [`capybara/scripts/capybara-mint.js`](../../../../scripts/capybara-mint.js) | validate, `runCapyMint`, `bindCapyMintPage`, `mapMintError` |
| [`capybara/scripts/capybara-mint-v2.html`](../../../../scripts/capybara-mint-v2.html) | разметка; scripts: ethers → config → mint; `#contractAddress`; без inline mint |
| [`capybara/scripts/README-mint.md`](../../../../scripts/README-mint.md) | операторская дока; ссылка из USER-MANUAL |

---

## 3. AC по stories

### MINT-01 — constants SSOT

| AC | Статус | Факт |
|----|--------|------|
| `capybara-mint-config.js` существует | Verified | файл на диске |
| Адрес + RPC + explorer + decimals + ABI в одном модуле | Verified | `Object.freeze` / `CapyMintConfig` |
| Нет API-ключа в закоммиченном RPC | Verified | placeholder `YOUR_ANKR_API_KEY` + комментарий Ankr/Alchemy |
| Default address = `0xFF5053F2…EF5a` | Verified | `CAPY_TOKEN_ADDRESS` |
| Нет hardhat/artifacts в config | Verified | grep-логика: только browser constants |

### MINT-02 — extract mint module

| AC | Статус | Факт |
|----|--------|------|
| `capybara-mint.js` существует | Verified | |
| Адрес/RPC через config, не дубль | Verified | `mintConfig().CAPY_TOKEN_ADDRESS` / `POLYGON_RPC_URL` |
| `Contract(address).mint` без `.deploy` | Verified | L90–104 |
| Нет hardhat | Verified | |
| Entry `runCapyMint` / bind | Verified | `globalThis.runCapyMint`, `bindCapyMintPage` |

### MINT-03 — wire HTML

| AC | Статус | Факт |
|----|--------|------|
| Нет литерала `CONTRACT_ADDRESS` в HTML | Verified | `#contractAddress` заполняется из config |
| Inline mint удалён | Verified | только 3 external scripts |
| Script order ethers → config → mint | Verified | HTML L402–404 |
| Info-box из config | Verified | `bindCapyMintPage` |
| Submit → реальный `mint` path | Verified | код path; live зависит от RPC/ключа |
| deploy / family-token не в scope wire | Verified (wave) | |

### MINT-04 — docs

| AC | Статус | Факт |
|----|--------|------|
| Канонический путь docs | Verified | `scripts/README-mint.md` + USER-MANUAL link |
| Константы address + RPC | Verified | README § Константы |
| Карта deploy ≠ family ≠ mint | Verified | README (G8) |
| Ссылка на gap | Verified | в README / backlog |

---

## 4. Epic Goal (MINT-01..04)

| Goal | Статус |
|------|--------|
| Одна зона констант | Done |
| Логика в отдельном `.js`; HTML без inline mint | Done |
| Mint по адресу задеплоенного контракта; deploy/family не тронуты | Done (структура) |
| Операторская дока | Done |

---

## 5. UX gap — «пустота» при клике (root cause)

### 5.1 CSS: status невидим

В [`capybara-mint-v2.html`](../../../../scripts/capybara-mint-v2.html):

```css
.status { display: none; /* … */ }
.status.success { /* цвета, без display */ }
.status.error { /* … */ }
.status.info { /* … */ }
```

`showMintStatus` ставит `className = status info|error|success` и пишет `innerHTML`, но **ни один** typed-класс не включает `display: block`. Базовый `display: none` сохраняется → оператор не видит ни progress, ни error.

### 5.2 RPC placeholder

`POLYGON_RPC_URL` = `https://rpc.ankr.com/polygon/YOUR_ANKR_API_KEY` — без подстановки ключа RPC/tx падают или висят. Ошибки уходят в `onStatus` / catch, но из‑за §5.1 не видны.

### 5.3 Нет debug-поверхности

Есть краткий status (сломанный CSS) и нет append-only лога шагов blockchain (connect, wallet, gas, tx, full error). При нулевом MATIC ожидаем `insufficient funds` (mapped в `mapMintError`) — сейчас это тоже невидимо.

**Следствие для backlog:** [MINT-05](STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md) (постановка) → [TECH](TECH-mint-matrix-debug-terminal.md) → [MINT-06](STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md) (реализация: Matrix-терминал + fix status visibility).

---

## 6. Verified / Not found

| Утверждение | Статус |
|-------------|--------|
| MINT-01..04 product files on disk | Verified |
| Wave marked Done / gate PASS | Verified (bullrun / wave report) |
| Status panel visible to operator | **Not found** (CSS gap) |
| Matrix / debug terminal under buttons | **Not found** |
| Working non-placeholder RPC in committed config | **Not found** (by design — no API key in git) |
