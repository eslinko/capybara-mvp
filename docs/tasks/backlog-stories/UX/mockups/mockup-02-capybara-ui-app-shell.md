# mockup-02-capybara-ui-app-shell.md

**Project:** Capybara Family Wallet
**Artboard:** `mockup-02-capybara-ui-app-shell`
**Image:** `mockup-02-capybara-ui-app-shell.png`
**Spec:** `mockup-02-capybara-ui-app-shell.md`
**Version:** v2
**Date:** 2026-07-03
**Story:** `STORY-SCR-CAPYUI-00`
**Depends on:** `mockup-00-capybara-ui-design-system-spec.md`

---

# 1. Задача / экран

Главный dashboard-экран Capybara Family Wallet.

Экран нужен оператору-родителю, чтобы быстро:

1. запустить основное семейное действие;
2. увидеть ключевые балансы и счётчики;
3. проверить последние операции.

Это не банковский кабинет и не crypto wallet. Это домашний финансовый интерфейс для управления семейным токеном `$CAPY`.

---

# 2. Файл артборда

Использовать имя:

```text
mockup-02-capybara-ui-app-shell.png
```

Базовое имя пары:

```text
mockup-02-capybara-ui-app-shell
```

---

# 3. Язык интерфейса

Основной язык текущего мокапа:

```text
English
```

В header должен быть переключатель языка:

```text
English
```

С иконкой флага и стрелкой dropdown.

---

# 4. Header

Header содержит:

* logo Capybara;
* navigation;
* connection status;
* language switcher;
* user/profile icon.

Навигация:

```text
Dashboard
Journal
Actions
```

Активный пункт:

```text
Dashboard
```

Header НЕ должен показывать:

* `mock`;
* `production`;
* debug mode;
* технические `.env` режимы.

Режим `mock / production` управляется через `.env` и не показывается обычному пользователю.

Допускается показывать только рабочий статус:

```text
Connected
```

Если backend offline, статус меняется на:

```text
Offline
```

---

# 5. Основная структура экрана

Экран состоит из трёх главных блоков:

```text
Quick Actions
Metrics
Recent Activity
```

Порядок фиксированный.

---

# 6. Quick Actions

Блок расположен первым после header.

Задача: дать оператору быстрый доступ к основным операциям.

## 6.1 Action: Exchange to Fiat

Title:

```text
Exchange to Fiat
```

Description:

```text
Withdraw $CAPY and record a family exchange
```

Meaning:

Снять `$CAPY` с ребёнка или детей и зафиксировать семейный обмен на фиат.

Form logic будет раскрыта в `mockup-04-capybara-ui-actions-runner`.

---

## 6.2 Action: Payment

Title:

```text
Payment
```

Description:

```text
Spend $CAPY for a shared purchase
```

Preview внутри карточки:

```text
Tristan 50%
Bastian 50%
```

Meaning:

Дети скидываются `$CAPY` за общую покупку, которую родитель оплачивает в реальном мире.

Default split:

```text
50% / 50%
```

---

## 6.3 Action: Daily Payment

Title:

```text
Daily Payment
```

Description:

```text
Pay daily $CAPY for reading and dictations
```

В карточке показать выбор детей:

```text
Tristan
Bastian
```

Meaning:

Начисление daily `$CAPY` за чтение и диктанты.

---

## 6.4 Action: Pay Entrega

Title:

```text
Pay Entrega
```

Description:

```text
Pay $CAPY for CIDEAD
(test / assignment)
```

Meaning:

Начисление `$CAPY` за испанские Entregas / контрольные CIDEAD.

---

## 6.5 Action: Abstract Payment

Title:

```text
Abstract Payment
```

Description:

```text
Manual operation with a required comment
```

Meaning:

Ручная операция с обязательным комментарием.

---

# 7. Metrics

Метрики расположены после Quick Actions.

## 7.1 Tristan Balance

Title:

```text
Tristan Balance
```

Value:

```text
222.0
```

Unit:

```text
$CAPY
```

Avatar:

Tristan as alien child.

Visual requirement:

* светлые волосы;
* волосы примерно до плеч.

---

## 7.2 Bastian Balance

Title:

```text
Bastian Balance
```

Value:

```text
185.5
```

Unit:

```text
$CAPY
```

Avatar:

Bastian as alien child.

Visual requirement:

* тёмные/каштановые волосы;
* волосы примерно до плеч.

---

## 7.3 Family Pool

Title:

```text
Family Pool
```

Value:

```text
407.5
```

Unit:

```text
$CAPY
```

Illustration:

Family as aliens.

Important:

В семье двое детей, поэтому family illustration должна показывать обоих детей:

* Tristan;
* Bastian.

---

## 7.4 Daily to Pay

Title:

```text
Daily to Pay
```

Этот блок расширенный, потому что содержит отдельный счётчик для каждого ребёнка.

Content:

```text
Tristan
3 days
since last payment
```

```text
Bastian
2 days
since last payment
```

Visual:

* два child mini-panels внутри одной карточки;
* avatar Tristan;
* avatar Bastian;
* визуально понятно, что счётчики независимые.

---

## 7.5 Last Operation

Title:

```text
Last Operation
```

Value:

```text
Daily Payment
```

Meta:

```text
Today · 14:20
```

---

# 8. Removed Blocks

Не показывать отдельный metric block:

```text
Mode
```

Не показывать в header:

```text
Local
Mock
Production
```

Debug/environment режимы не являются пользовательской информацией.

---

# 9. Recent Activity

Блок показывает последние операции.

Title:

```text
Recent Activity
```

Table columns:

```text
Date & Time
Operation
Participants
Amount
Comment
TX
```

Первую колонку НЕ сопровождать декоративными иконками дат/часов.

Иконки у дат убрать, потому что они не несут смысла.

---

# 10. Recent Activity Rows

## Row 1

```text
Today · 14:20
Daily Payment
Tristan
+15.0 $CAPY
Reading and dictations
0xa1B2...C3D4
```

---

## Row 2

```text
Today · 13:05
Payment
Tristan 50%
Bastian 50%
-40.0 $CAPY
Gift for mom
0xB4C3...D5E6
```

---

## Row 3

```text
Today · 11:40
Pay Entrega
Tristan
+25.0 $CAPY
CIDEAD · Entrega 4
0xC5D4...E6F7
```

---

## Row 4

```text
Yesterday · 19:10
Exchange to Fiat
Bastian
-120.0 $CAPY
Withdraw to fiat
0xD6E5...F7A8
```

---

## Row 5

```text
Yesterday · 11:35
Abstract Payment
Bastian
-15.0 $CAPY
For breaking a mug
0xE7F6...A8B9
```

---

# 11. CTA

Под таблицей:

```text
Open Full Journal
```

Icon:

arrow right.

---

# 12. Visual Style

Использовать утверждённую дизайн-систему Capybara:

* warm white background;
* soft beige surfaces;
* ochre accents;
* soft green for positive values and safe actions;
* rounded cards;
* Montserrat;
* calm spacing;
* friendly capybara logo;
* alien family avatars.

Не использовать:

* banking blue;
* crypto neon;
* glassmorphism;
* dark SaaS style;
* debug/status overload.

---

# 13. Avatar Rules

## Tristan

Alien child avatar.

Required:

* light/blond hair;
* shoulder-length hair;
* visually distinct from Bastian.

## Bastian

Alien child avatar.

Required:

* darker hair;
* shoulder-length hair;
* visually distinct from Tristan.

## Family

Family illustration should show alien family with exactly two children.

Do not show random extra children.

---

# 14. Components Used

Use existing design-system components:

```text
CapyAppShell
CapyHeader
CapyLogo
CapyNav
CapyLanguageSwitcher
CapyConnectionStatus
CapyQuickActionGrid
CapyQuickActionCard
CapyMetricGrid
CapyMetricCard
CapyRecentActivity
CapyActivityTable
CapyActivityRow
CapyButton
CapyIcon
CapyAvatar
```

---

# 15. States Covered by This Artboard

This specific PNG is the clean default dashboard.

It does NOT need to show all states.

Default states only:

* normal header;
* normal quick actions;
* normal metrics;
* normal recent activity;
* connected backend;
* English interface.

All extended states were explored separately in the state board.

---

# 16. Accessibility

Requirements:

* all action buttons at least `40×40 px`;
* table text readable;
* positive/negative amounts use color + sign;
* language switcher has visible label;
* TX links have accessible labels;
* avatar images are decorative unless used as identity markers.

ARIA examples:

```text
aria-label="Open Exchange to Fiat action"
aria-label="Open Daily Payment action"
aria-label="Change interface language"
aria-label="Open full transaction journal"
```

---

# 17. Selector Namespace

Recommended selectors:

```text
capy-app-shell
capy-header
capy-logo
capy-main-nav
capy-language-switcher
capy-connection-status
capy-dashboard
capy-quick-actions
capy-quick-action-card
capy-metrics
capy-metric-card
capy-daily-to-pay
capy-recent-activity
capy-activity-table
capy-activity-row
capy-open-journal-button
```

---

# 18. Dependencies

Uses:

```text
mockup-00-capybara-ui-design-system-spec.md
mockup-01-capybara-ui-logo-lockup.md
colors.md
typography.md
spacing.md
components.md
icons.md
```

Related next mockups:

```text
mockup-03-capybara-ui-log-viewer
mockup-04-capybara-ui-actions-runner
mockup-05-capybara-ui-confirm-modal
```

---

# 19. Definition of Done

Done if:

* PNG file exists as `mockup-02-capybara-ui-app-shell.png`;
* MD file exists as `mockup-02-capybara-ui-app-shell.md`;
* dashboard is in English;
* header includes language switcher;
* mock/production/debug mode is removed from UI;
* no separate Mode metric card;
* family illustration shows two children;
* Tristan and Bastian avatars are visually distinct;
* Tristan has light shoulder-length hair;
* Bastian has shoulder-length darker hair;
* date icons removed from Recent Activity;
* Daily to Pay shows separate counters for Tristan and Bastian;
* Pay Entrega says `Pay $CAPY for CIDEAD`;
* all `tokens` references replaced with `$CAPY`;
* UI remains aligned with Capybara design system.

---

# 20. Changelog

## v2 · 2026-07-03

* Switched dashboard interface to English.
* Added language switcher to header.
* Removed mock / production mode from user-facing UI.
* Removed separate Mode metric card.
* Removed date icons from Recent Activity.
* Updated Daily to Pay metric to show separate child counters.
* Updated Pay Entrega copy to `Pay $CAPY for CIDEAD`.
* Replaced all generic `tokens` wording with `$CAPY`.
* Updated avatar requirements for Tristan and Bastian.
