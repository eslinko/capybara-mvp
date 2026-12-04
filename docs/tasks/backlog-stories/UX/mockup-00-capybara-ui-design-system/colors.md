# Capybara UI Design System

## Color System

**Version:** v1.0

**Status:** SSOT

---

# 1. Purpose

Данный документ определяет всю цветовую систему проекта Capybara.

Любой цвет интерфейса обязан ссылаться на токен, определённый в этом документе.

Использование "случайных" HEX-значений в макетах, компонентах или CSS запрещено.

---

# 2. Design Goals

Цветовая система должна создавать ощущение:

* домашнего уюта;
* спокойствия;
* доверия;
* прозрачности;
* безопасности.

Интерфейс не должен ассоциироваться с:

* криптобиржей;
* банковским кабинетом;
* корпоративным SaaS;
* игровым интерфейсом.

---

# 3. Color Philosophy

Вместо большого количества ярких цветов используется принцип:

> **Один бренд → несколько семантических цветов.**

Пользователь должен понимать состояние интерфейса по смыслу цвета, а не просто видеть красивую палитру.

---

# 4. Brand Palette

## Primary Brand

Тёплая охра.

Используется для:

* фирменных элементов;
* логотипа;
* активных элементов навигации;
* основных CTA.

CSS Token

```css
--capy-color-brand
```

---

## Brand Light

Более светлая версия основного цвета.

Используется для:

* hover;
* мягких фонов;
* декоративных элементов;
* вторичных акцентов.

```css
--capy-color-brand-light
```

---

## Brand Dark

Более насыщенная версия.

Используется:

* pressed;
* active;
* заголовки логотипа.

```css
--capy-color-brand-dark
```

---

# 5. Neutral Palette

Фоновые цвета.

## Background

Основной фон приложения.

```css
--capy-color-bg
```

---

## Surface

Карточки.

```css
--capy-color-surface
```

---

## Surface Secondary

Вложенные карточки.

```css
--capy-color-surface-secondary
```

---

## Border

Все стандартные границы.

```css
--capy-color-border
```

---

## Divider

Разделители.

```css
--capy-color-divider
```

---

# 6. Typography Colors

## Primary Text

Основной текст.

```css
--capy-color-text
```

Используется:

* заголовки;
* суммы;
* кнопки.

---

## Secondary Text

Вторичный текст.

```css
--capy-color-text-secondary
```

Используется:

* описания;
* подписи;
* даты.

---

## Muted Text

Малозначимая информация.

```css
--capy-color-text-muted
```

---

## Placeholder

Поля ввода.

```css
--capy-color-placeholder
```

---

## Disabled Text

```css
--capy-color-text-disabled
```

---

# 7. Semantic Colors

## Success

Используется:

* успешная операция;
* выплаты;
* выполнено;
* подтверждение.

```css
--capy-color-success
```

---

## Warning

Используется:

* боевой режим;
* подтверждение перевода;
* действия, требующие внимания.

```css
--capy-color-warning
```

---

## Danger

Используется:

* ошибки;
* необратимые действия;
* удаление;
* отменённые операции.

```css
--capy-color-danger
```

---

## Info

Используется:

* подсказки;
* информационные сообщения.

```css
--capy-color-info
```

---

# 8. Operation Colors

Для повышения читаемости журнала операций каждому типу действия назначается собственный цветовой акцент.

## Payment

Родитель → ребёнок.

```css
--capy-operation-payment
```

---

## Sweep

Ребёнок → родитель.

```css
--capy-operation-sweep
```

---

## Charge

Списание в общий пул.

```css
--capy-operation-charge
```

---

## Check

Проверка состояния.

```css
--capy-operation-check
```

---

# 9. Mode Colors

## Local

```css
--capy-mode-local
```

Используется:

* бейдж режима;
* индикатор подключения.

---

## Readonly

```css
--capy-mode-readonly
```

---

## Production

Боевой режим.

Использует палитру Warning.

```css
--capy-mode-production
```

---

## Mock

Тестовый режим.

Использует нейтральную палитру.

```css
--capy-mode-mock
```

---

# 10. Component States

Каждый интерактивный компонент обязан поддерживать единый набор цветовых состояний.

Default

```css
--capy-state-default
```

Hover

```css
--capy-state-hover
```

Pressed

```css
--capy-state-pressed
```

Focus

```css
--capy-state-focus
```

Disabled

```css
--capy-state-disabled
```

Loading

```css
--capy-state-loading
```

Selected

```css
--capy-state-selected
```

Error

```css
--capy-state-error
```

---

# 11. Focus Ring

Все интерактивные элементы используют единый токен.

```css
--capy-focus-ring-color
```

Толщина определяется в `spacing.md`.

---

# 12. Shadows

Цвета теней также являются токенами.

```css
--capy-shadow-color
```

```css
--capy-shadow-color-soft
```

Запрещено использовать абсолютно чёрные тени.

---

# 13. Future Dark Theme

Тёмная тема строится не через переопределение компонентов, а через замену цветовых токенов.

Компоненты не знают, какая тема активна.

Они используют только переменные.

---

# 14. Usage Rules

Разработчикам запрещается использовать HEX-значения непосредственно в компонентах.

Допустимо только:

```css
color: var(--capy-color-text);
```

Недопустимо:

```css
color: #5F4327;
```

---

# 15. Design Rules

Не использовать цвет как единственный носитель смысла.

Каждое состояние должно дополнительно подтверждаться:

* текстом;
* иконкой;
* бейджем;
* изменением формы или композиции.

---

# 16. Token Naming Convention

Все цветовые токены используют пространство имён:

```text
--capy-color-*
```

Семантические токены:

```text
--capy-color-success
--capy-color-warning
--capy-color-danger
```

Токены режимов:

```text
--capy-mode-*
```

Токены операций:

```text
--capy-operation-*
```

---

# 17. Dependencies

Используется документами:

* typography.md
* components.md
* mascot.md
* motion.md
* css-tokens.md

Используется всеми UX-мокапами проекта.

---

# 18. Changelog

## v1.0 · 2026-07-02

* Зафиксирована архитектура цветовой системы.
* Определены семантические группы цветов.
* Определены CSS namespace и правила использования.
* Добавлены токены для режимов приложения и типов финансовых операций.
