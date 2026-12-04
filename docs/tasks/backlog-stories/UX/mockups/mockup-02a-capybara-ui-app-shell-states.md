# mockup-02a-capybara-ui-app-shell-states.md

**Project:** Capybara Family Wallet  
**Artboard:** `mockup-02a-capybara-ui-app-shell-states`  
**Image:** `mockup-02a-capybara-ui-app-shell-states.png`  
**Spec:** `mockup-02a-capybara-ui-app-shell-states.md`

**Version:** v1  
**Date:** 2026-07-03  
**Story:** `STORY-SCR-CAPYUI-00`

**Depends on**

- mockup-00-capybara-ui-design-system-spec.md
- mockup-01-capybara-ui-logo-lockup.md
- mockup-02-capybara-ui-app-shell.md

---

# 1. Purpose

Данный артборд является UX reference для всех состояний компонентов Dashboard.

Это **не отдельный экран приложения**, а инженерная доска состояний (Component States Board).

Назначение:

- показать все состояния компонентов рядом;
- исключить неоднозначности при реализации;
- использовать как reference для Figma и Vue.

---

# 2. Covered Screen

Покрывает экран

```
mockup-02-capybara-ui-app-shell
```

Все показанные состояния относятся именно к Dashboard.

---

# 3. Viewport

Artboard

```
1920 × 2600 px
```

Белый фон.

12-column grid.

Все секции разделены заголовками.

Каждый компонент имеет собственную область.

---

# 4. Sections

Артборд состоит из семи логических разделов.

```
1 Header States

2 Quick Action States

3 Metric Card States

4 Recent Activity States

5 Skeleton States

6 Empty States

7 Error States
```

---

# 5. Header States

Показать рядом следующие варианты Header.

## 5.1 Default

Содержит

- Logo
- Dashboard
- Journal
- Actions
- Connected
- Language Switcher
- Profile

---

## 5.2 Navigation Hover

Hover над пунктом навигации.

---

## 5.3 Navigation Active

Активный раздел

```
Dashboard
```

---

## 5.4 Language Dropdown

Открытый переключатель языка.

Показать

```
English

Español

Русский
```

Текущий язык отмечен.

---

## 5.5 Backend Offline

Connection Status

```
Offline
```

Красный индикатор.

Навигация продолжает работать.

---

# 6. Quick Action States

Каждое действие показывается отдельно.

Используется единая карточка.

Состояния располагаются слева направо.

```
Default

Hover

Pressed

Focus

Disabled

Loading
```

---

## 6.1 Exchange to Fiat

Title

```
Exchange to Fiat
```

Description

```
Withdraw $CAPY and record a family exchange
```

---

## 6.2 Payment

Title

```
Payment
```

Description

```
Spend $CAPY for a shared purchase
```

Preview

```
Tristan 50%

Bastian 50%
```

---

## 6.3 Daily Payment

Title

```
Daily Payment
```

Description

```
Pay daily $CAPY for reading and dictations
```

Preview

```
Tristan

Bastian
```

---

## 6.4 Pay Entrega

Title

```
Pay Entrega
```

Description

```
Pay $CAPY for CIDEAD

(test / assignment)
```

---

## 6.5 Abstract Payment

Title

```
Abstract Payment
```

Description

```
Manual operation with a required comment
```

---

# 7. Metric Card States

Показать все состояния KPI-карточек.

Использовать реальные данные.

---

## Tristan Balance

States

```
Default

Loading

Error

Stale Data
```

Avatar

Alien child.

Long blond hair.

---

## Bastian Balance

States

```
Default

Loading

Error

Stale Data
```

Avatar

Alien child.

Brown shoulder-length hair.

---

## Family Pool

States

```
Default

Loading

Error

Stale Data
```

Illustration

Alien family.

Два ребёнка.

---

## Daily to Pay

States

```
Default

Loading

Error

Stale Data
```

Внутри карточки показывать два независимых счётчика.

```
Tristan

3 days

since last payment
```

```
Bastian

2 days

since last payment
```

---

## Last Operation

States

```
Default

Loading

Error

Stale Data
```

---

# 8. Recent Activity States

Используется компактная таблица.

---

## Default

Пять последних операций.

---

## Row Hover

Подсвечена одна строка.

---

## Expanded Row

Показать раскрытые детали.

Содержимое

- comment
- split
- created
- tx

---

## Loading

Skeleton table.

---

## Empty

Текст

```
No operations yet
```

CTA

```
Open Quick Actions
```

Использовать иллюстрацию капибары.

---

## Error

Текст

```
Failed to load recent activity
```

Кнопка

```
Retry
```

---

# 9. Skeleton States

Показать три skeleton-компонента.

## Quick Actions

Карточки.

---

## Metrics

Metric cards.

---

## Recent Activity

Table skeleton.

Использовать те же размеры, что и реальные компоненты.

---

# 10. Empty States

Показать два Empty State.

---

## Metrics Empty

```
No data available

Data will appear here
when operations are made.
```

---

## Journal Empty

```
No operations yet
```

CTA

```
Open Quick Actions
```

Иллюстрация

Capybara mascot.

---

# 11. Error States

Показать две карточки ошибок.

---

## Metrics Error

```
Failed to load metrics

Please check connection
and try again.
```

Button

```
Retry
```

---

## General Error

```
Something went wrong

Please try again later.
```

Button

```
Retry
```

---

# 12. Visual Language

Использовать актуальную дизайн-систему Capybara.

Обязательно:

- white background;
- warm beige surfaces;
- soft shadows;
- rounded cards;
- Montserrat;
- outline icons;
- generous spacing.

Не использовать

- glassmorphism;
- gradients;
- crypto aesthetics;
- debug labels;
- technical environment indicators.

---

# 13. Components

Используются только компоненты дизайн-системы.

```
CapyHeader

CapyNavigation

CapyLanguageSwitcher

CapyConnectionStatus

CapyQuickActionCard

CapyMetricCard

CapyRecentActivity

CapyButton

CapyBadge

CapySkeleton

CapyEmptyState

CapyErrorState

CapyAvatar

CapyLogo
```

---

# 14. Tokens

Используются только существующие токены.

Запрещается вводить новые значения.

Использовать ссылки на

- colors.md
- typography.md
- spacing.md
- motion.md
- components.md

---

# 15. Accessibility

Проверить

- Focus Ring у всех интерактивных компонентов;
- минимальная зона клика 40×40 px;
- контраст WCAG AA;
- навигация с клавиатуры;
- language switcher доступен с клавиатуры;
- состояния Error сопровождаются текстом;
- Empty State не передаёт информацию только иллюстрацией.

---

# 16. Selector Namespace

```
capy-header

capy-nav

capy-language-switcher

capy-connection-status

capy-quick-actions

capy-quick-action-card

capy-metrics

capy-metric-card

capy-daily-to-pay

capy-recent-activity

capy-activity-row

capy-skeleton

capy-empty-state

capy-error-state
```

---

# 17. Files

Artboard

```
mockup-02a-capybara-ui-app-shell-states.png
```

Specification

```
mockup-02a-capybara-ui-app-shell-states.md
```

---

# 18. Definition of Done

- существует PNG и Markdown с одинаковым базовым именем;
- показаны все состояния Header;
- показаны все состояния Quick Actions;
- показаны все состояния Metric Cards;
- показаны все состояния Recent Activity;
- показаны Skeleton-компоненты;
- показаны Empty States;
- показаны Error States;
- используется актуальная версия Dashboard (`mockup-02`);
- отсутствуют устаревшие элементы (`Local`, `Mock`, `Mode`);
- используется английский язык интерфейса;
- все суммы отображаются как `$CAPY`;
- Daily to Pay содержит отдельные счётчики Tristan и Bastian.

---

# 19. Changelog

## v1 · 2026-07-03

- Создана доска состояний компонентов Dashboard.
- Актуализирована под финальную версию `mockup-02`.
- Удалены устаревшие debug-режимы.
- Добавлен Language Switcher.
- Обновлён блок Daily to Pay.
- Приведены тексты к текущему UX Copy.
- Синхронизировано с утверждённой дизайн-системой Capybara.