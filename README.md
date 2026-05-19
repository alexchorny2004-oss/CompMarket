# CompMarket

React + TypeScript проєкт каталогу комп'ютерної техніки (ноутбуки, ПК, моноблоки) з фільтрами, пошуком та сторінками товарів/блогу.

## Стек

- React 18
- TypeScript
- Vite
- React Router v6
- Bootstrap
- Jest + `react-test-renderer` + `ts-jest`

## Встановлення

```bash
npm install
```

## Основні команди

```bash
# запуск dev-сервера
npm run dev

# production-збірка
npm run build

# локальний preview зібраного застосунку
npm run preview

# перевірка lint
npm run lint

# запуск unit/component тестів
npm test
```

## Покриття тестами

У проєкті `8` test suites (`22` тести):

- `src/utils/filterProducts.test.ts`:
  - пошук за назвою/брендом;
  - фільтрація за процесором, RAM, накопичувачем, GPU, дисплеєм, ОС;
  - фільтрація за рейтингом, типом, наявністю, діапазоном ціни;
  - комбіновані фільтри та reset до default.
- `src/components/search/search.test.tsx`: відображення value та виклик `onChange`.
- `src/components/rating/rating.test.tsx`: коректна передача значення рейтингу в стилі.
- `src/components/header/header.test.tsx`: рендер заголовка і навігаційних посилань.
- `src/components/product/card/card.test.tsx`: рендер основної інформації картки товару.
- `src/pages/product/product.test.tsx`: рендер характеристик і fallback для неіснуючого товару.
- `src/pages/blog/blog.test.tsx`: рендер карток статей та посилань.
- `src/pages/blog/blog-article.test.tsx`: рендер повної статті та fallback для невідомого `slug`.

## Швидка перевірка тестів

```bash
npm test
```

Останній запуск: `8/8 suites passed`, `22/22 tests passed`.