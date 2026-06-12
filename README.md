# Forex VPS Tariffs — Frontend

Сторінка **Buy Forex VPS plans** для перегляду та порівняння тарифів Cloud Forex. UI зібраний за Figma-макетом, дані надходять з live billing API (billmgr pricelist).

## Можливості

- Картки тарифів з ціною, специфікаціями, списком можливостей і тегами
- Фільтр дата-центрів: Poland (12), Netherlands (17), Germany (19)
- Вибір періоду оренди (1 day, 1 / 3 / 6 / 12 months)
- Dropdown з детальними специфікаціями сервера (CPU, RAM, NVMe, Speed)
- Іконка кількості терміналів (`TerminalIcon`, варіанти 1–16)
- Skeleton loader під час першого завантаження
- Обробка помилок API з кнопкою повторного запиту

## Стек

| Категорія | Технологія |
|-----------|------------|
| UI | React 19, TypeScript (strict) |
| Збірка | Vite 8 |
| Стан і дані | Redux Toolkit, RTK Query |
| Стилі | SCSS Modules, design tokens (`src/styles/tokens.scss`) |
| SVG | `vite-plugin-svgr` (`ReactComponent` import) |

## Швидкий старт

```bash
npm install
npm run dev
```

```bash
npm run build    # production build
npm run preview  # перегляд prod-збірки
npm run lint     # ESLint
```

Додаток відкривається на `http://localhost:5173`.

## API

**Endpoint:** `POST https://api.zomrodev.online/v1/api/proxy/`  
**Content-Type:** `application/x-www-form-urlencoded`

Параметри запиту (див. `src/features/forexTariffs/constants/pricelistRequest.ts`):

| Поле | Значення |
|------|----------|
| `func` | `v2.instances.order.pricelist` |
| `out` | `json` |
| `lang` | `en` |
| `page` | `1` |
| `page_size` | `999` |
| `datacenter` | `12,17,19` |

З відповіді відбираються лише Forex-інстанси:

- `title_tag.$ === 'forex_server'`
- `title.$` відповідає шаблону `Cloud Forex {N}`

Усі поля для UI (ціна, спеки, теги, features, дата-центри, періоди) формуються з API — без mock-даних.

## Архітектура

```
src/
├── app/                    # Redux store, typed hooks
├── pages/
│   └── ForexTariffsPage/   # Головна сторінка
├── components/             # UI-компоненти
│   ├── TariffCard/
│   ├── TerminalIcon/
│   ├── DataCenterFilter/
│   ├── RentPeriodSelect/
│   ├── SpecsDropdown/
│   ├── Skeleton/           # Shimmer + skeleton-стани
│   └── ApiErrorState/
├── features/
│   ├── forexFilters/       # datacenterId, period (Redux slice)
│   └── forexTariffs/
│       ├── api/            # RTK Query — getPricelist
│       ├── hooks/          # useForexTariffsPage
│       ├── types/          # View models + billmgr API types
│       └── utils/          # parse, filter, map API → UI
├── assets/images/svg/      # SVG-іконки
└── styles/                 # tokens, global
```

### Потік даних

1. `useGetPricelistQuery` — один HTTP-запит, результат кешується RTK Query.
2. `parsePricelistCatalog` — парсить каталог (дата-центри, періоди, Forex-інстанси).
3. `useMemo` у `useForexTariffsPage` — `selectForexTariffsView(catalog, datacenterId, period)` фільтрує тарифи на клієнті без повторного запиту при зміні фільтрів.
4. `TariffCard` обгорнутий у `React.memo` для оптимізації списку карток.

### Стани сторінки

| Стан | Поведінка |
|------|-----------|
| Loading | `FiltersSkeleton` + `TariffGridSkeleton` (4 картки) |
| Error | `ApiErrorState` з текстом помилки та **Try again** |
| Empty | Повідомлення, якщо для обраного DC немає планів |
| Success | Сітка `TariffCard` |

## Дизайн

Стилі прив'язані до Figma-токенів: кольори, типографіка, радіуси, відступи карток.  
Компоненти використовують семантичну розмітку (`article`, `section`, `button`) та SCSS Modules для ізоляції класів.

## Ліцензія

Приватний навчальний проєкт.
