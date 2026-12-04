# Capybara UI Design System

## Vue 3 Implementation Mapping

**Version:** v1.0

**Status:** SSOT

---

# 1. Purpose

Данный документ определяет, каким образом дизайн-система Capybara реализуется во Vue 3.

Он является контрактом между:

* UX Designer
* UI Designer
* Frontend Developer
* Design System

Любой новый компонент интерфейса обязан соответствовать настоящему документу.

---

# 2. Goals

Основные цели:

* минимальное дублирование кода;
* максимальное переиспользование компонентов;
* единый API;
* единая структура проекта;
* соответствие дизайн-системе.

---

# 3. Architecture

Проект строится по принципу Atomic Design с адаптацией под Vue 3.

```text
Views
    │
    ▼
Layouts
    │
    ▼
Sections
    │
    ▼
Components
    │
    ▼
Base Components
```

Компоненты верхнего уровня не должны напрямую использовать HTML-элементы, если существует соответствующий Base Component.

---

# 4. Directory Structure

```text
src/

├── assets/
│
├── components/
│   ├── base/
│   ├── layout/
│   ├── navigation/
│   ├── feedback/
│   ├── finance/
│   ├── forms/
│   ├── data-display/
│   └── mascot/
│
├── composables/
│
├── layouts/
│
├── pages/
│
├── router/
│
├── stores/
│
├── styles/
│
├── types/
│
└── utils/
```

---

# 5. Base Components

Все визуальные элементы строятся на ограниченном наборе базовых компонентов.

Обязательный набор:

* CapyButton
* CapyIconButton
* CapyInput
* CapySelect
* CapyCard
* CapyBadge
* CapyModal
* CapyTable
* CapySkeleton
* CapyAlert
* CapyToast

Создание альтернативных базовых компонентов запрещено.

---

# 6. Component Naming

Все Vue-компоненты используют префикс:

```text
Capy
```

Примеры:

```text
CapyButton

CapyCard

CapyHeader

CapyJournalTable

CapyConfirmModal
```

Не использовать:

```text
Button

Card

Table

Header
```

---

# 7. Props Design

Props должны описывать смысл, а не внешний вид.

Хорошо:

```vue
<Button
variant="primary"
loading
disabled
/>
```

Плохо:

```vue
<Button
yellow
rounded
big
/>
```

Визуальный вид определяется дизайн-системой.

---

# 8. Variants

Каждый компонент использует единый механизм вариантов.

Например:

```ts
variant:
- primary
- secondary
- ghost
- danger
```

Новые варианты должны сначала быть добавлены в `components.md`.

---

# 9. Sizes

Все размеры определяются единым API.

```ts
size:
- sm
- md
- lg
```

Использование произвольных размеров запрещено.

---

# 10. States

Компоненты поддерживают единый набор состояний.

```ts
loading

disabled

readonly

error

success
```

Состояния не реализуются через отдельные компоненты.

---

# 11. CSS Strategy

Используется CSS Custom Properties.

Все визуальные значения берутся из:

```text
tokens.css
```

Компоненты не содержат фиксированных:

* цветов;
* размеров;
* радиусов;
* теней.

---

# 12. Styling Convention

Рекомендуемый подход:

Scoped CSS + CSS Variables.

Пример:

```css
.capy-button {
    background: var(--capy-color-brand);
    border-radius: var(--capy-radius-md);
}
```

---

# 13. Selector Namespace

Все CSS-классы используют пространство имён.

```text
capy-
```

Примеры:

```text
capy-button

capy-card

capy-header

capy-modal

capy-table
```

---

# 14. Composables

Повторяемая логика переносится в composables.

Примеры:

```text
useToast()

useConfirm()

useDialog()

useClipboard()

useJournalFilters()

useTheme()
```

Composables не должны содержать визуальную логику.

---

# 15. Stores

Рекомендуется использовать Pinia.

Основные Stores:

```text
useJournalStore

useWalletStore

useSettingsStore

useThemeStore

useNotificationStore
```

Store отвечает только за состояние.

Отображение остаётся задачей компонентов.

---

# 16. Layout Mapping

Каждый экран строится по общей схеме.

```text
App Layout

↓

Header

↓

Navigation

↓

Page

↓

Sections

↓

Cards

↓

Components
```

Никакой экран не должен нарушать эту структуру без веской причины.

---

# 17. Accessibility Mapping

Каждый компонент обязан реализовать требования из `accessibility.md`.

В частности:

* keyboard navigation;
* focus management;
* aria-атрибуты;
* prefers-reduced-motion.

---

# 18. Theme Mapping

Все темы используют одинаковые компоненты.

Меняются только значения токенов.

Компонент никогда не проверяет:

```ts
if (darkTheme)
```

Он использует только CSS Variables.

---

# 19. Icons

Все иконки импортируются через единый слой.

Не допускается смешивание нескольких библиотек иконок.

Рекомендуемая структура:

```text
src/icons/
```

---

# 20. Asset Mapping

Все фирменные ресурсы располагаются в отдельных каталогах.

```text
assets/

logo/

icons/

illustrations/

mascot/
```

---

# 21. Figma Mapping

Каждый компонент имеет соответствующий Component Set в Figma.

Соответствие должно быть 1:1.

Пример:

```text
Figma

Button

↓

Vue

CapyButton
```

Названия должны совпадать максимально близко.

---

# 22. Testing

Для каждого Base Component рекомендуется иметь:

* Storybook Story;
* Unit Test;
* Visual Regression Test (при наличии соответствующей инфраструктуры).

---

# 23. Definition of Done

Vue-компонент считается завершённым, если:

* реализован через дизайн-токены;
* соответствует `components.md`;
* соответствует `accessibility.md`;
* использует CSS Variables;
* имеет единый API;
* не содержит магических значений;
* покрыт документацией.

---

# 24. Dependencies

Использует:

* README.md
* components.md
* css-tokens.md
* accessibility.md
* icons.md

Используется:

* все Vue-компоненты проекта
* Storybook
* документация разработчиков

---

# 25. Changelog

## v1.0 · 2026-07-02

* Зафиксирована архитектура реализации дизайн-системы во Vue 3.
* Определены правила именования компонентов, API, структуры проекта и использования CSS-токенов.
* Описан контракт между Figma, дизайн-системой и фронтендом.
