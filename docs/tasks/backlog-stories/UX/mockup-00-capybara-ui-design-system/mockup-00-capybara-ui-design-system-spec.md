# mockup-00-capybara-ui-design-system-spec.md

Version: v1.0
Status: SSOT (Single Source of Truth)
Project: Capybara Family Wallet
Story: STORY-SCR-CAPYUI-00
Last update: 2026-07-02

---

# 1. Purpose

Данный документ является единственным источником истины (SSOT) для визуальной части Capybara UI.

Никакой экран не имеет права:

- вводить собственные цвета;
- придумывать собственные радиусы;
- использовать нестандартные кнопки;
- создавать собственные размеры текста.

Любое изменение сначала производится здесь.

После этого применяется на экранах.

---

# 2. Design principles

## Product values

• Family
• Friendly
• Calm
• Reliable
• Transparent

---

## Emotional goals

Пользователь должен ощущать:

✓ тепло

✓ спокойствие

✓ порядок

✓ безопасность

✓ доверие

Не должен ощущать:

✗ банк

✗ криптобиржу

✗ корпоративную систему

✗ детскую игрушку

---

# 3. Theme

Default theme:

Light

Future support:

Dark

Все токены проектируются сразу под две темы.

---

# 4. Color Tokens

## Brand

--capy-color-brand-50
--capy-color-brand-100
--capy-color-brand-200
--capy-color-brand-300
--capy-color-brand-400
--capy-color-brand-500 (Primary Ochre)
--capy-color-brand-600
--capy-color-brand-700

---

## Accent

--capy-color-accent-success

Soft Green

Используется:

• успешные операции

• подтверждение

• выплаты

---

## Danger

--capy-color-danger

Используется:

• реальные переводы

• ошибки

• удаление

---

## Warning

--capy-color-warning

Используется:

• боевой режим

• подтверждения

---

## Neutral

--capy-color-bg

--capy-color-surface

--capy-color-surface-secondary

--capy-color-border

--capy-color-text

--capy-color-text-secondary

--capy-color-placeholder

---

# 5. Typography

Primary font

Inter

Fallback

system-ui

---

Display XL

Главные суммы

---

Heading L

Название страницы

---

Heading M

Название карточек

---

Body L

Основной текст

---

Body M

Стандартный текст

---

Body S

Вспомогательный текст

---

Caption

Метки

Подписи

TX Hash

---

Mono

tx

wallet

block

hash

---

CSS Tokens

--capy-font-display

--capy-font-heading

--capy-font-body

--capy-font-caption

--capy-font-mono

---

# 6. Radius

--capy-radius-sm

--capy-radius-md

--capy-radius-lg

--capy-radius-xl

Карточки используют:

LG

Кнопки:

MD

Модалки:

XL

---

# 7. Shadows

Shadow XS

Shadow SM

Shadow MD

Shadow LG

Только мягкие тёплые тени.

Жёсткие тени запрещены.

---

# 8. Spacing

Используется шкала 4px

4

8

12

16

24

32

40

48

64

CSS

--capy-space-1

...

--capy-space-9

---

# 9. Grid

Desktop

1440

12 columns

Max content width

1280

Container

Centered

---

# 10. Motion

Fast

120 ms

Default

180 ms

Large

250 ms

Modal

280 ms

Easing

ease-out

---

# 11. Icons

Style

Rounded

Outline

Толщина

2px

Иконки:

Wallet

History

Transfer

Settings

Search

Filter

Warning

Success

Error

Capy

---

# 12. Mascot

Главный персонаж проекта.

Базовая версия:

сидящая капибара.

Дополнительные эмоции:

• neutral

• happy

• thinking

• waiting

• success

• warning

• error

Маскот никогда не показывает:

агрессию

злость

страх

---

# 13. Component Library

## App Shell

Header

Navigation

Mode Badge

Page Title

Status

---

## Buttons

Primary

Secondary

Ghost

Danger

Icon

Loading

Disabled

---

## Inputs

Text

Search

Select

Number

Readonly

Disabled

Error

Loading

---

## Cards

Default

Success

Warning

Danger

Empty

Loading

---

## Tables

Header

Row

Expanded Row

Selected Row

Loading

Empty

Error

Hover

---

## Filters

Search

Wallet

Date

Mode

Type

Amount

Reset

---

## Modal

Default

Confirmation

Danger

Loading

Success

---

## Toast

Success

Error

Warning

Info

---

## Badges

Mock

Production

Readonly

Local

Charge

Sweep

Payment

---

## Empty State

Capybara illustration

Title

Description

Primary action

---

## Error State

Capybara illustration

Explanation

Retry

---

## Skeleton

Table

Card

Filters

Modal

---

# 14. Accessibility

Minimum contrast

WCAG AA

Visible focus

Required

Minimum touch target

32x32

Preferred

40x40

Keyboard navigation

Required

Screen reader labels

Required

---

# 15. Selector namespace

capy-app

capy-header

capy-nav

capy-card

capy-table

capy-modal

capy-button

capy-input

capy-badge

capy-toast

capy-empty

capy-error

---

# 16. Interaction Rules

Боевые операции всегда требуют подтверждение.

Подтверждение боевого режима всегда требует перепечатать сумму.

Ошибки никогда не скрываются автоматически.

Toast не заменяет сообщение об ошибке.

Loading всегда имеет Skeleton.

---

# 17. File naming

mockup-NN-capybara-ui-<slug>.png

mockup-NN-capybara-ui-<slug>.md

---

# 18. Story Mapping

STORY-SCR-CAPYUI-00

Design System

↓

Все остальные STORY используют данный документ.

---

# 19. Changelog

## v1

Первичная версия дизайн-системы.

Основа всех последующих артбордов.