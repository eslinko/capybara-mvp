# mockup-03-capybara-ui-log-viewer.md

**Project:** Capybara Family Wallet  
**Artboard:** `mockup-03-capybara-ui-log-viewer`  
**Image:** `mockup-03-capybara-ui-log-viewer.png`  
**Spec:** `mockup-03-capybara-ui-log-viewer.md`

**Version:** v1  
**Date:** 2026-07-03  
**Story:** `STORY-SCR-CAPYUI-01`

**Depends on**

- `mockup-00-capybara-ui-design-system-spec.md`
- `mockup-01-capybara-ui-logo-lockup.md`
- `mockup-02-capybara-ui-app-shell.md`

---

# 1. Задача / экран

`mockup-03-capybara-ui-log-viewer` — экран полного финансового журнала Capybara.

Журнал нужен, чтобы родитель мог:

1. видеть все движения `$CAPY`;
2. проверять историю выплат, оплат и обменов;
3. находить операции по ребёнку, типу, дате, сумме, комментарию или TX;
4. открывать blockchain transaction через иконку-ссылку.

Это **семейный финансовый журнал**, не backend log и не debug console.

---

# 2. Product Decision

## 2.1 Единица журнала

Одна строка журнала = одна blockchain-транзакция.

Если одно пользовательское действие создаёт несколько транзакций, они отображаются отдельными строками рядом.

Пример:

```text
Payment · Gift for mom

Tristan  -20.0 $CAPY
Bastian  -20.0 $CAPY
````

---

## 2.2 Группировка связанных транзакций

Если несколько строк относятся к одному пользовательскому действию, они визуально объединяются лёгкой общей фоновой подложкой.

Важно:

* строки остаются самостоятельными;
* каждая строка имеет свою TX-ссылку;
* комментарий остаётся внутри каждой строки;
* дополнительную иерархию не вводить;
* раскрытие строки не делать.

---

## 2.3 Детали строки

Раскрытия строки нет.

Журнал должен быть простой таблицей.

---

## 2.4 Blockchain ссылка

TX hash в таблице не показывать текстом.

Показывать только иконку-ссылку:

```text
↗
```

По клику открывается blockchain explorer.

---

# 3. Viewport + Grid

Viewport:

```text
Desktop 1440×1200 px
```

Layout:

* используется общий App Shell из `mockup-02`;
* активный раздел navigation: `Journal`;
* content max-width: `1280 px`;
* grid: 12 columns;
* background: `--capy-color-bg`;
* table/card surface: `--capy-color-surface`.

---

# 4. Header

Header наследуется из `mockup-02`.

Показать:

* Capybara logo;
* navigation;
* connection status;
* language switcher;
* profile icon.

Navigation:

```text
Dashboard
Journal
Actions
```

Active:

```text
Journal
```

Не показывать:

* Local;
* Mock;
* Production;
* Mode.

Debug/environment режимы скрыты от пользователя.

---

# 5. Page Header

В начале страницы:

Title:

```text
Journal
```

Subtitle:

```text
All family $CAPY transactions
```

Optional summary chips:

```text
Total: 128 transactions
This month: 34
```

---

# 6. Filter Bar

Фильтры находятся в отдельной мягкой карточке над таблицей.

## 6.1 Поля фильтров

Показать:

```text
Search
Operation
Child
Period
Amount
Clear filters
```

---

## 6.2 Search

Placeholder:

```text
Search by comment or TX
```

Ищет по:

* comment;
* TX;
* operation label.

---

## 6.3 Operation Filter

Options:

```text
All operations
Exchange to Fiat
Payment
Daily Payment
Pay Entrega
Abstract Payment
```

---

## 6.4 Child Filter

Options:

```text
All children
Tristan
Bastian
```

---

## 6.5 Period Filter

Options:

```text
All time
Today
Last 7 days
This month
Custom period
```

Custom period содержит:

```text
From
To
```

---

## 6.6 Amount Filter

Options:

```text
All amounts
Incoming
Outgoing
```

Дополнительно optional range:

```text
Min
Max
```

---

## 6.7 Clear Filters

Button:

```text
Clear filters
```

Disabled, если фильтры не применены.

---

# 7. Table

## 7.1 Columns

Основные колонки:

```text
Date & Time
Operation
Child
Amount
Comment
TX
```

---

## 7.2 Column: Date & Time

Пример:

```text
Today · 14:20
```

или:

```text
Jul 03 · 14:20
```

Иконки у дат не использовать.

---

## 7.3 Column: Operation

Allowed values:

```text
Exchange to Fiat
Payment
Daily Payment
Pay Entrega
Abstract Payment
```

Operation отображается как текстовый badge или label.

---

## 7.4 Column: Child

Показывать:

* avatar;
* name.

Examples:

```text
Tristan
Bastian
```

Avatar rules:

* Tristan: alien child, light/blond shoulder-length hair;
* Bastian: alien child, darker shoulder-length hair.

---

## 7.5 Column: Amount

Формат:

```text
+15.0 $CAPY
-40.0 $CAPY
```

Правила:

* incoming amount: `+`;
* outgoing amount: `-`;
* всегда использовать `$CAPY`;
* цвет можно использовать, но смысл обязательно передаётся знаком `+ / -`.

---

## 7.6 Column: Comment

Комментарий показывается в строке.

Примеры:

```text
Reading and dictations
Gift for mom
CIDEAD · Entrega 4
Withdraw to fiat
For breaking a mug
```

Если комментарий длинный:

* обрезать в одну строку;
* показывать tooltip on hover;
* не раскрывать строку.

---

## 7.7 Column: TX

Показывать только иконку:

```text
↗
```

Tooltip:

```text
Open blockchain transaction
```

ARIA:

```text
aria-label="Open blockchain transaction"
```

---

# 8. Grouped Transaction Rows

Если несколько строк относятся к одной пользовательской операции, они отображаются в общей мягкой подложке.

## Example

```text
┌─────────────────────────────────────────────────────────────┐
│ Today · 13:05  Payment  Tristan  -20.0 $CAPY  Gift for mom ↗ │
│ Today · 13:05  Payment  Bastian  -20.0 $CAPY  Gift for mom ↗ │
└─────────────────────────────────────────────────────────────┘
```

Правила:

* подложка очень лёгкая;
* без отдельного заголовка группы;
* без раскрытия;
* без вложенных таблиц;
* строки остаются самостоятельными.

---

# 9. Example Rows

## Row 1

```text
Today · 14:20
Daily Payment
Tristan
+15.0 $CAPY
Reading and dictations
↗
```

---

## Row 2

```text
Today · 13:05
Payment
Tristan
-20.0 $CAPY
Gift for mom · 50%
↗
```

---

## Row 3

```text
Today · 13:05
Payment
Bastian
-20.0 $CAPY
Gift for mom · 50%
↗
```

Rows 2 and 3 share one soft group background.

---

## Row 4

```text
Today · 11:40
Pay Entrega
Tristan
+25.0 $CAPY
CIDEAD · Entrega 4
↗
```

---

## Row 5

```text
Yesterday · 19:10
Exchange to Fiat
Bastian
-120.0 $CAPY
Withdraw to fiat
↗
```

---

## Row 6

```text
Yesterday · 11:35
Abstract Payment
Bastian
-15.0 $CAPY
For breaking a mug
↗
```

---

# 10. Sorting

Sortable columns:

```text
Date & Time
Operation
Child
Amount
```

Default sorting:

```text
Newest first
```

Do not sort by:

```text
Comment
TX
```

---

# 11. Pagination / Load More

Для первого мокапа использовать простой вариант:

```text
Load more
```

Под таблицей.

Не вводить сложную пагинацию, если объём семейного журнала небольшой.

---

# 12. States

Артборд должен показать основные состояния.

## 12.1 Default

Фильтры + таблица с данными.

---

## 12.2 Hover Row

Строка подсвечивается мягко.

TX icon становится чуть заметнее.

---

## 12.3 Focus Row / Focus Link

Focus ring на интерактивных элементах:

* filters;
* row action TX;
* Load more.

---

## 12.4 Loading

Показать skeleton:

* filter bar skeleton;
* table rows skeleton.

---

## 12.5 Empty

Когда операций нет.

Title:

```text
No transactions yet
```

Description:

```text
Family $CAPY operations will appear here.
```

CTA:

```text
Open Actions
```

Illustration:

calm capybara / alien family small illustration.

---

## 12.6 No Results

Когда фильтры применены, но ничего не найдено.

Title:

```text
No matching transactions
```

Description:

```text
Try changing filters or search query.
```

CTA:

```text
Clear filters
```

---

## 12.7 Error

Title:

```text
Failed to load journal
```

Description:

```text
Please check connection and try again.
```

CTA:

```text
Retry
```

---

# 13. Components Used

Использовать только компоненты дизайн-системы:

```text
CapyAppShell
CapyHeader
CapyLogo
CapyNav
CapyLanguageSwitcher
CapyConnectionStatus
CapyPageHeader
CapyFilterBar
CapySearchInput
CapySelect
CapyDateRange
CapyButton
CapyJournalTable
CapyJournalRow
CapyGroupedRows
CapyBadge
CapyAvatar
CapyTxLink
CapySkeleton
CapyEmptyState
CapyErrorState
```

---

# 14. Tokens

Новые токены не вводить.

Использовать:

* `colors.md`;
* `typography.md`;
* `spacing.md`;
* `components.md`;
* `icons.md`;
* `motion.md`.

---

# 15. Interaction / Motion

## Filters

* select opens dropdown;
* search updates table after debounce;
* clear filters resets all filters.

## Table

* hover: soft background;
* grouped rows: static soft background;
* TX click opens explorer in new tab;
* load more appends older rows.

## Motion

* loading skeleton;
* soft fade when rows update;
* no flashy animation.

---

# 16. Accessibility

Requirements:

* all filters keyboard accessible;
* table readable with screen reader;
* TX icon has aria-label;
* amount uses sign `+ / -`, not only color;
* grouped rows should not break row semantics;
* focus ring visible;
* minimum target size 40×40 px for clickable TX icon and buttons.

ARIA examples:

```text
aria-label="Search transactions"
aria-label="Filter by child"
aria-label="Open blockchain transaction"
aria-label="Load more transactions"
```

---

# 17. Selector Namespace

```text
capy-journal-page
capy-journal-header
capy-filter-bar
capy-filter-search
capy-filter-operation
capy-filter-child
capy-filter-period
capy-filter-amount
capy-journal-table
capy-journal-row
capy-journal-row-group
capy-journal-amount
capy-journal-comment
capy-tx-link
capy-load-more
capy-journal-empty
capy-journal-error
```

---

# 18. File Names

PNG:

```text
mockup-03-capybara-ui-log-viewer.png
```

Markdown:

```text
mockup-03-capybara-ui-log-viewer.md
```

---

# 19. Definition of Done

Готово, если:

* есть PNG и Markdown с одинаковым базовым именем;
* экран на английском;
* активный раздел Header — `Journal`;
* нет debug mode / Local / Mock / Production;
* таблица показывает одну строку на одну транзакцию;
* связанные транзакции имеют мягкую общую подложку;
* нет раскрытия строки;
* TX отображается только иконкой-ссылкой;
* есть фильтры Search / Operation / Child / Period / Amount;
* даты без декоративных иконок;
* все суммы используют `$CAPY`;
* есть states: default, hover, loading, empty, no results, error;
* используется дизайн-система Capybara.

---

# 20. Changelog

## v1 · 2026-07-03

* Создана спецификация полного финансового журнала.
* Зафиксирована модель: одна строка = одна blockchain-транзакция.
* Убрано раскрытие строки.
* TX hash заменён на иконку-ссылку.
* Добавлена визуальная группировка связанных транзакций через мягкую подложку.
* Зафиксированы фильтры и состояния таблицы.

```
```
