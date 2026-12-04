# Capybara UI Design System

## Design Tokens → CSS Architecture

**Version:** v1.0

**Status:** SSOT

---

# 1. Purpose

Данный документ определяет, каким образом дизайн-токены Capybara превращаются в CSS Custom Properties и используются приложением.

Это **архитектурный контракт** между дизайн-системой и фронтендом.

Все визуальные значения интерфейса должны использовать только дизайн-токены.

Использование "магических чисел" (`16px`, `#FFAA00`, `12ms` и т.п.) непосредственно в компонентах запрещено.

---

# 2. Design Token Philosophy

Дизайн-токен — это именованная переменная, описывающая визуальное свойство интерфейса.

Компоненты никогда не знают конкретных значений.

Они работают только с токенами.

Например:

❌ Плохо

```css
padding: 16px;
background: #D8A03C;
border-radius: 14px;
```

✅ Хорошо

```css
padding: var(--capy-space-4);
background: var(--capy-color-brand);
border-radius: var(--capy-radius-lg);
```

---

# 3. Token Hierarchy

Используется трёхуровневая модель.

```
Primitive Token
        │
        ▼
Semantic Token
        │
        ▼
Component Token
```

---

## Primitive Tokens

Базовые значения.

Например:

```text
16px

24px

#F4E7C5
```

Они используются только внутри системы токенов.

---

## Semantic Tokens

Передают смысл.

Например:

```text
--capy-color-success

--capy-color-danger

--capy-space-card

--capy-shadow-modal
```

Именно их используют компоненты.

---

## Component Tokens

Описывают конкретный компонент.

Например:

```text
--capy-button-padding

--capy-card-radius

--capy-modal-width
```

---

# 4. Token Categories

Система содержит следующие группы.

```
Color

Typography

Spacing

Radius

Border

Shadow

Motion

Opacity

Grid

Breakpoint

Z-index

Component

Icon
```

---

# 5. Namespace

Все токены используют пространство имён

```text
--capy-
```

Например

```text
--capy-color-brand

--capy-space-4

--capy-radius-lg

--capy-shadow-md
```

---

# 6. Color Tokens

Источник:

```
colors.md
```

Namespace

```text
--capy-color-*
```

Semantic

```text
--capy-color-success
--capy-color-warning
--capy-color-danger
--capy-color-info
```

Modes

```text
--capy-mode-local
--capy-mode-readonly
--capy-mode-production
--capy-mode-mock
```

Operations

```text
--capy-operation-payment
--capy-operation-charge
--capy-operation-sweep
```

---

# 7. Typography Tokens

Источник

```
typography.md
```

Namespaces

```text
--capy-font-*

--capy-font-weight-*

--capy-line-height-*

--capy-letter-spacing-*
```

---

# 8. Layout Tokens

Источник

```
spacing.md
```

Namespaces

```text
--capy-space-*

--capy-radius-*

--capy-shadow-*

--capy-grid-*

--capy-breakpoint-*

--capy-z-*
```

---

# 9. Motion Tokens

Источник

```
motion.md
```

Namespaces

```text
--capy-motion-*

--capy-easing-*
```

---

# 10. Icon Tokens

Источник

```
icons.md
```

Namespaces

```text
--capy-icon-*
```

---

# 11. Component Tokens

Каждый компонент имеет собственное пространство имён.

Например

```
Button

↓

--capy-button-padding

--capy-button-height

--capy-button-radius

--capy-button-font
```

```
Card

↓

--capy-card-padding

--capy-card-shadow

--capy-card-radius
```

```
Table

↓

--capy-table-row-height

--capy-table-padding

--capy-table-border
```

Новые компоненты обязаны использовать тот же принцип.

---

# 12. Theme Architecture

Все темы используют одинаковые семантические токены.

```
Light Theme

↓

Semantic Tokens

↓

Components
```

```
Dark Theme

↓

Semantic Tokens

↓

Components
```

Компоненты не знают, какая тема используется.

Меняются только значения токенов.

---

# 13. Vue Usage

Все Vue-компоненты используют только CSS Variables.

Допустимо

```css
background: var(--capy-color-surface);
```

Недопустимо

```css
background: #FFFFFF;
```

---

# 14. Figma Mapping

Каждый токен должен существовать одновременно в трёх местах:

```
Figma Variable

↓

CSS Variable

↓

Vue Component
```

Названия должны совпадать.

---

# 15. Build Pipeline

Рекомендуемая схема.

```
Design System

↓

Figma Variables

↓

tokens.json

↓

Style Dictionary
(или Tokens Studio)

↓

tokens.css

↓

Vue Application
```

При отсутствии автоматической генерации допускается ручное сопровождение `tokens.css`, но структура имён должна полностью соответствовать этому документу.

---

# 16. Versioning

Изменение значения токена не считается breaking change.

Удаление токена — breaking change.

Переименование токена — breaking change.

Перед удалением токен должен пройти этап Deprecated.

---

# 17. Lint Rules

Во фронтенде рекомендуется использовать Stylelint/ESLint-правила, запрещающие:

* HEX-цвета в компонентах;
* фиксированные размеры;
* inline-стили с визуальными значениями;
* произвольные `border-radius`.

---

# 18. Testing

Во время Code Review необходимо проверить:

* используются ли только токены;
* отсутствуют ли магические числа;
* совпадают ли имена с SSOT;
* не появились ли дублирующие токены.

---

# 19. Dependencies

Использует:

* README.md
* colors.md
* typography.md
* spacing.md
* motion.md
* icons.md

Используется:

* vue-mapping.md
* figma-structure.md
* tokens.css
* все Vue-компоненты проекта

---

# 20. Related Files

Архитектурная документация:

```
css-tokens.md
```

Рабочий файл фронтенда:

```
tokens.css
```

Источник дизайна:

```
Figma Variables
```

---

# 21. Changelog

## v1.0 · 2026-07-02

* Зафиксирована архитектура дизайн-токенов Capybara.
* Определена трёхуровневая модель Primitive → Semantic → Component.
* Установлены единые пространства имён для CSS Variables.
* Описан процесс интеграции с Vue 3 и Figma Variables.
* Подготовлена схема автоматической генерации `tokens.css`.
