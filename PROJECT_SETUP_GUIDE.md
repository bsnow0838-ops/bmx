# Руководство по развертыванию проекта: Интернет-магазин тайских бальзамов

## Обзор проекта

Это руководство описывает процесс полного развертывания интернет-магазина тайских бальзамов с нуля. Проект включает:
- Next.js приложение с TypeScript
- Интеграцию Stripe для платежей
- Google Analytics для отслеживания
- 7 лендинг-страниц для разных продуктов
- Адаптивный дизайн на Tailwind CSS

## Требования к системе

### Обязательные компоненты:
1. **Node.js** 18+ 
2. **npm** или **yarn**
3. **Git** для контроля версий
4. **Аккаунт Stripe** (тестовый или реальный)
5. **Аккаунт Google Analytics** (опционально)

### Рекомендуемые инструменты:
- VS Code или другой редактор кода
- Git клиент
- Терминал/командная строка

## Пошаговое руководство по развертыванию

### Шаг 1: Настройка окружения

#### 1.1 Установка Node.js
```bash
# Проверка версии Node.js
node --version  # Должно быть 18+

# Проверка npm
npm --version
```

#### 1.2 Создание нового проекта Next.js
```bash
# Создание нового Next.js проекта с TypeScript и Tailwind
npx create-next-app@latest lp-stripe --typescript --tailwind --app --no-eslint

# Переход в директорию проекта
cd lp-stripe

# Инициализация Git
git init
```

### Шаг 2: Установка зависимостей

#### 2.1 Основные зависимости
```bash
# Установка Stripe и дополнительных библиотек
npm install @stripe/stripe-js stripe
npm install react react-dom next
```

#### 2.2 Dev зависимости
```bash
npm install --save-dev @types/node @types/react @types/react-dom
npm install --save-dev eslint prettier
```

### Шаг 3: Настройка структуры проекта

#### 3.1 Создание базовой структуры
```
lp-stripe/
├── app/
│   ├── api/
│   │   ├── checkout_sessions/
│   │   └── webhooks/
│   ├── components/
│   ├── lp/
│   │   ├── scorpion-balm/
│   │   ├── keratin-repair-mask/
│   │   └── game/
│   └── layout.tsx
├── lib/
├── public/
│   └── assets/images/
└── package.json
```

#### 3.2 Создание основных файлов
```bash
# Создание директорий
mkdir -p app/api/checkout_sessions app/api/webhooks
mkdir -p app/components
mkdir -p app/lp/{scorpion-balm,keratin-repair-mask,game}
mkdir -p lib
mkdir -p public/assets/images
```

### Шаг 4: Настройка Stripe

#### 4.1 Получение Stripe ключей
1. Зарегистрируйтесь на [stripe.com](https://stripe.com)
2. Перейдите в Dashboard → Developers → API keys
3. Скопируйте:
   - Publishable key (pk_test_...)
   - Secret key (sk_test_...)
   - Webhook secret (whsec_...)

#### 4.2 Создание файла конфигурации Stripe
```typescript
// lib/stripe.ts
import 'server-only'
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2026-01-28.clover',
})
```

#### 4.3 Создание API endpoints

**Checkout Session API:**
```typescript
// app/api/checkout_sessions/route.ts
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '../../../lib/stripe'

const STRIPE_PRICES: Record<string, { prod: string, dev: string }> = {
    scorpion: { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', 
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC' 
    }
    // Добавьте другие товары
}

export async function POST(request: Request) {
    // Реализация обработки платежей
}
```

**Webhook Handler:**
```typescript
// app/api/webhooks/route.ts
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe } from '../../../lib/stripe'

export async function POST(req: Request) {
    // Реализация обработки webhook
}
```

### Шаг 5: Создание лендинг-страниц

#### 5.1 Базовая структура лендинга
```typescript
// app/lp/scorpion-balm/page.tsx
'use client';

import { useState } from 'react';

const BALM_VARIANTS = [
  {
    id: 'scorpion',
    title: 'Czarny Balsam',
    highlight: 'z Jadem Skorpiona',
    price: 33.91,
    // ... остальные свойства
  }
];

export default function Page() {
  const [activeVariant, setActiveVariant] = useState(BALM_VARIANTS[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Реализация интерфейса */}
    </main>
  );
}
```

#### 5.2 Компоненты для лендингов
- **ProductSelector**: Выбор варианта продукта
- **QuantityControl**: Управление количеством
- **CheckoutForm**: Форма оформления заказа
- **HotspotComponent**: Интерактивные точки на изображениях
- **TrustBadges**: Элементы доверия

### Шаг 6: Настройка Google Analytics

#### 6.1 Создание аккаунта GA4
1. Перейдите на [analytics.google.com](https://analytics.google.com)
2. Создайте новый аккаунт и ресурс
3. Получите Measurement ID (G-XXXXXXXXXX)
4. Создайте API Secret

#### 6.2 Интеграция с проектом
```typescript
// app/components/analytics.tsx
'use client';

import Script from 'next/script'

export function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  )
}
```

### Шаг 7: Настройка окружения

#### 7.1 Создание .env файла
```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-...
GA_API_SECRET=...

# Другие переменные
NODE_ENV=development
```

#### 7.2 Создание .env.example
```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key_here
STRIPE_SECRET_KEY=your_secret_key_here
STRIPE_WEBHOOK_SECRET=your_webhook_secret_here

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=your_measurement_id_here
GA_API_SECRET=your_api_secret_here
```

### Шаг 8: Настройка Tailwind CSS

#### 8.1 Конфигурация tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Кастомные цвета для бальзамов
        scorpion: '#ef4444',
        cobra: '#a1a1aa',
        tiger: '#f59e0b',
      },
      animation: {
        marquee: 'marquee 20s linear infinite',
        fadeIn: 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

### Шаг 9: Создание продуктов в Stripe

#### 9.1 Создание товаров через Dashboard
1. Перейдите в Stripe Dashboard → Products
2. Нажмите "Add product"
3. Для каждого бальзама создайте:
   - **Name**: Czarny Balsam z Jadem Skorpiona
   - **Price**: 33.91 PLN
   - **Description**: Описание продукта
   - **Images**: Загрузите изображения

#### 9.2 Получение Price IDs
После создания товаров скопируйте Price IDs:
- **Test mode**: price_test_...
- **Live mode**: price_live_...

### Шаг 10: Настройка вебхуков

#### 10.1 Создание вебхука в Stripe
1. Перейдите в Stripe Dashboard → Developers → Webhooks
2. Нажмите "Add endpoint"
3. Укажите URL: `https://ваш-домен/api/webhooks`
4. Выберите события:
   - `checkout.session.completed`
   - `checkout.session.async_payment_failed`
5. Скопируйте Signing secret

#### 10.2 Тестирование вебхуков
```bash
# Установка Stripe CLI
stripe login
stripe listen --forward-to localhost:3000/api/webhooks
```

### Шаг 11: Разработка компонентов

#### 11.1 Основные компоненты

**Logo Component:**
```typescript
// app/components/logo.tsx
export default function Logo() {
  return (
    <div className="text-2xl font-bold text-white">
      ThaiBalm
    </div>
  );
}
```

**Analytics Component:**
```typescript
// app/components/analytics.tsx
'use client';

export function Analytics() {
  // Реализация отправки событий в GA
}
```

#### 11.2 Страницы успеха/ошибки
```typescript
// app/lp/scorpion-balm/success/page.tsx
export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1>Płatność zakończona sukcesem!</h1>
    </div>
  );
}
```

### Шаг 12: Тестирование

#### 12.1 Локальное тестирование
```bash
# Запуск в development режиме
npm run dev

# Откройте http://localhost:3000
```

#### 12.2 Тестирование платежей
1. Используйте тестовые карты Stripe:
   - Успешная оплата: `4242 4242 4242 4242`
   - Неудачная оплата: `4000 0000 0000 0002`
2. Проверьте вебхуки
3. Проверьте Google Analytics события

### Шаг 13: Деплой

#### 13.1 Подготовка к продакшену
```bash
# Сборка проекта
npm run build

# Проверка сборки
npm start
```

#### 13.2 Настройка продакшен переменных
Обновите .env.production:
- Используйте live Stripe ключи
- Настройте домен для вебхуков
- Проверьте GA настройки

#### 13.3 Варианты деплоя
**Vercel (рекомендуется):**
```bash
# Установка Vercel CLI
npm i -g vercel

# Деплой
vercel --prod
```

**Другие платформы:**
- Netlify
- AWS Amplify
- Railway
- Heroku

### Шаг 14: Мониторинг и поддержка

#### 14.1 Мониторинг
- **Stripe Dashboard**: Отслеживание платежей
- **Google Analytics**: Аналитика трафика
- **Vercel Analytics**: Производительность

#### 14.2 Поддержка
- Настройка email уведомлений
- Создание страницы контактов
- Настройка FAQ

## Шаблоны файлов

### package.json
```json
{
  "name": "lp-stripe",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@stripe/stripe-js": "^8.7.0",
    "next": "^16.1.6",
    "react": "19.2.3",
    "react-dom": "19.2.3",
    "stripe": "^20.3.1",
    "tailwindcss": "^4.1.18"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.18",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.1.6",
    "prettier": "^3.8.1",
    "typescript": "^5"
  }
}
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### next.config.ts
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

## Часто задаваемые вопросы

### Q: Как добавить новый продукт?
A: 
1. Создайте новую директорию в `app/lp/`
2. Создайте товар в Stripe Dashboard
3. Добавьте Price ID в `STRIPE_PRICES`
4. Создайте компонент продукта

### Q: Как изменить цены?
A:
1. Обновите цены в Stripe Dashboard
2. Обновите Price IDs в коде
3. Обновите отображаемые цены в компонентах

### Q: Как добавить новую страну доставки?
A:
1. В `checkout_sessions/route.ts` добавьте страну в `shipping_address_collection`
2. Настройте логистику для новой страны

### Q: Как настроить email уведомления?
A:
1. Используйте Stripe Customer Portal для автоматических уведомлений
2. Интегрируйте с email сервисом (SendGrid, Mailchimp)
3. Настройте webhook обработчики для отправки кастомных email

## Ресурсы

### Документация:
- [Next.js Documentation](https://nextjs.org/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Google Analytics 4](https://developers.google.com/analytics)

### Полезные ссылки:
- [Stripe Test Cards](https://stripe.com/docs/testing)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Поддержка

Для получения поддержки:
1. Проверьте документацию
2. Создайте issue в репозитории
3. Обратитесь в Stripe Support
4. Используйте сообщества разработчиков

---
*Версия руководства: 1.0.0*
*Дата создания: 20 мая 2026*