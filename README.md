# Управление учетными записями

## Описание

Веб-приложение для управления списком учетных записей. Реализовано на Vue 3 (Composition API), TypeScript, Pinia, Element Plus.

- Добавление, удаление, редактирование учетных записей
- Валидация обязательных полей
- Сохранение состояния в localStorage
- UI на Element Plus

## Запуск

1. Установите зависимости:

   ```powershell
   npm install
   ```

2. Запустите проект:

   ```powershell
   npm run dev
   ```

3. Откройте в браузере адрес, указанный в консоли (обычно http://localhost:5173)

## Структура

- `components/AccountsForm.vue` — форма управления учетными записями
- `components/AccountItem.vue` — отдельная учетная запись
- `stores/accounts.ts` — Pinia store
- `types/account.ts` — типы

## Требования
- Node.js 16+
- npm

## UI-фреймворк
- [Element Plus](https://element-plus.org/)

---
