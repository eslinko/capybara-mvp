# Capybara UI Design System

## Component Library

**Version:** v1.0

**Status:** SSOT

---

# 1. Purpose

Данный документ определяет библиотеку компонентов Capybara UI.

Любой экран проекта строится исключительно из компонентов, описанных здесь.

Создание локальных компонентов без предварительного добавления в данный документ запрещено.

---

# 2. Design Principles

Каждый компонент должен быть:

* предсказуемым;
* переиспользуемым;
* масштабируемым;
* доступным (Accessible);
* независимым от конкретного экрана.

Компонент не знает, где он используется.

Он знает только собственное состояние.

---

# 3. Component Lifecycle

Каждый компонент обязан поддерживать релевантные состояния.

Общий набор:

* Default
* Hover
* Pressed
* Focus
* Disabled
* Loading
* Error
* Success
* Readonly (если применимо)

---

# 4. Naming Convention

Vue Component

```text
CapyButton
```

CSS Block

```text
capy-button
```

CSS Variables

```text
--capy-button-*
```

Selector Namespace

```text
capy-button
```

---

# 5. Component Categories

## Layout

* AppShell
* Header
* Sidebar
* Navigation
* Container
* Page
* Section
* Divider

---

## Data Display

* Card
* Table
* Badge
* Avatar
* CapyMascot
* EmptyState
* ErrorState
* Skeleton

---

## Forms

* Button
* IconButton
* Input
* NumberInput
* SearchInput
* Select
* Checkbox
* Radio
* Switch

---

## Feedback

* Toast
* Alert
* Banner
* Progress
* Spinner

---

## Overlay

* Modal
* ConfirmModal
* Dropdown
* Popover
* Tooltip

---

# 6. AppShell

## Purpose

Главный каркас приложения.

## Anatomy

* Header
* Navigation
* Main
* Footer (опционально)

## States

* Local
* Readonly
* Production
* Mock

Selector

```text
capy-app-shell
```

---

# 7. Header

Содержит:

* логотип;
* название приложения;
* индикатор режима;
* навигацию (если требуется).

Selector

```text
capy-header
```

---

# 8. Navigation

Используется для переключения между разделами.

Поддерживает:

* Default
* Active
* Hover
* Disabled

Selector

```text
capy-nav
```

---

# 9. Card

Основной контейнер интерфейса.

## Anatomy

* Header
* Body
* Footer

## Variants

* Default
* Success
* Warning
* Danger
* Empty

Selector

```text
capy-card
```

---

# 10. Button

Главная кнопка приложения.

## Variants

* Primary
* Secondary
* Ghost
* Danger
* Icon

## States

* Default
* Hover
* Pressed
* Focus
* Loading
* Disabled

Selector

```text
capy-button
```

---

# 11. Icon Button

Используется для компактных действий.

Минимальный размер определяется spacing.md.

Selector

```text
capy-icon-button
```

---

# 12. Input

## Types

* Text
* Number
* Search

## States

* Default
* Focus
* Filled
* Error
* Disabled
* Readonly

Selector

```text
capy-input
```

---

# 13. Search Input

Дополнительные элементы:

* Search Icon
* Clear Button

Selector

```text
capy-search
```

---

# 14. Select

Поддерживает:

* Single Select
* Disabled
* Error
* Loading

Selector

```text
capy-select
```

---

# 15. Table

Используется для журнала операций.

## Anatomy

* Header
* Body
* Row
* Expanded Row
* Footer

## States

* Empty
* Loading
* Error

Selector

```text
capy-table
```

---

# 16. Transaction Row

Специализированный компонент.

Содержит:

* дату;
* тип;
* сумму;
* отправителя;
* получателя;
* ссылку на TX.

Поддерживает раскрытие.

Selector

```text
capy-transaction-row
```

---

# 17. Badge

Используется для отображения статусов.

## Variants

* Local
* Readonly
* Mock
* Production
* Success
* Warning
* Error

Selector

```text
capy-badge
```

---

# 18. Alert

Используется для важных сообщений.

## Types

* Info
* Warning
* Error
* Success

Selector

```text
capy-alert
```

---

# 19. Toast

Используется только для кратких уведомлений.

Не заменяет полноценные сообщения об ошибках.

Selector

```text
capy-toast
```

---

# 20. Modal

Базовое модальное окно.

## Anatomy

* Header
* Body
* Footer

Поддерживает:

* закрытие;
* загрузку;
* блокировку кнопок.

Selector

```text
capy-modal
```

---

# 21. Confirm Modal

Используется исключительно для подтверждения денежных операций.

Дополнительно отображает:

* сумму;
* направление перевода;
* кошельки;
* режим приложения.

Для Production требует перепечатать сумму.

Selector

```text
capy-confirm-modal
```

---

# 22. Empty State

Используется при отсутствии данных.

Содержит:

* иллюстрацию капибары;
* заголовок;
* описание;
* основное действие (если применимо).

Selector

```text
capy-empty
```

---

# 23. Error State

Используется при невозможности продолжить работу.

Содержит:

* иллюстрацию;
* описание;
* кнопку повторной попытки.

Selector

```text
capy-error
```

---

# 24. Skeleton

Используется при загрузке.

Повторяет геометрию финального компонента.

Selector

```text
capy-skeleton
```

---

# 25. Spinner

Используется только для локальной загрузки.

Не используется для загрузки страниц целиком.

Selector

```text
capy-spinner
```

---

# 26. Tooltip

Используется для коротких пояснений.

Не содержит интерактивных элементов.

Selector

```text
capy-tooltip
```

---

# 27. Dropdown

Используется для выбора вариантов.

Поддерживает:

* Keyboard Navigation
* Search (опционально)

Selector

```text
capy-dropdown
```

---

# 28. Component Anatomy Rule

Каждый компонент должен быть описан в отдельной Figma Component Set.

Каждый набор содержит:

* Default
* Hover
* Pressed
* Focus
* Disabled
* Loading

если состояние применимо.

---

# 29. Accessibility

Все интерактивные компоненты обязаны:

* иметь видимый Focus;
* поддерживать клавиатурную навигацию;
* иметь ARIA Label (при необходимости);
* соблюдать минимальный размер интерактивной области.

---

# 30. Selector Namespace

Все компоненты используют единое пространство имён.

```text
capy-*
```

Примеры:

```text
capy-button
capy-input
capy-card
capy-modal
capy-table
capy-toast
capy-badge
```

---

# 31. Dependencies

Использует:

* colors.md
* typography.md
* spacing.md

Используется:

* css-tokens.md
* vue-mapping.md
* figma-structure.md
* все UX-мокапы проекта

---

# 32. Changelog

## v1.0 · 2026-07-02

* Зафиксирована библиотека базовых компонентов Capybara UI.
* Определены категории, anatomy, состояния и правила использования.
* Введено единое пространство имён для Vue-компонентов и CSS-селекторов.
* Подготовлена основа для реализации компонентной библиотеки в Figma и Vue 3.
