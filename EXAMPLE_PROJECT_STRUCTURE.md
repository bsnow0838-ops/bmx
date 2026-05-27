# Пример полной структуры проекта

## Полная файловая структура

```
ваш-интернет-магазин/
├── .env.example                    # Пример переменных окружения
├── .gitignore                      # Git ignore файл
├── package.json                    # Зависимости и скрипты
├── tsconfig.json                   # TypeScript конфигурация
├── next.config.ts                  # Next.js конфигурация
├── tailwind.config.js              # Tailwind CSS конфигурация
├── postcss.config.mjs              # PostCSS конфигурация
├── README.md                       # Документация проекта
├── PROJECT_DESCRIPTION.md          # Описание проекта
├── PROJECT_SETUP_GUIDE.md          # Руководство по настройке
├── PROJECT_TEMPLATE.md             # Шаблон для быстрого старта
│
├── app/                            # Основное приложение
│   ├── layout.tsx                  # Корневой layout
│   ├── page.tsx                    # Главная страница
│   ├── globals.css                 # Глобальные стили
│   ├── not-found.tsx               # Страница 404
│   │
│   ├── api/                        # API endpoints
│   │   ├── checkout_sessions/
│   │   │   └── route.ts            # Обработка платежей
│   │   └── webhooks/
│   │       └── route.ts            # Обработка вебхуков Stripe
│   │
│   ├── components/                 # React компоненты
│   │   ├── analytics.tsx           # Google Analytics
│   │   ├── logo.tsx                # Логотип
│   │   ├── ProductCard.tsx         # Карточка продукта
│   │   ├── QuantitySelector.tsx    # Выбор количества
│   │   └── TrustBadges.tsx         # Элементы доверия
│   │
│   └── lp/                         # Лендинг-страницы
│       ├── product-1/              # Продукт 1
│       │   ├── page.tsx            # Основная страница
│       │   ├── success/
│       │   │   └── page.tsx        # Страница успешной оплаты
│       │   └── failure/
│       │       └── page.tsx        # Страница отмены оплаты
│       │
│       ├── product-2/              # Продукт 2
│       │   ├── page.tsx
│       │   ├── success/
│       │   │   └── page.tsx
│       │   └── failure/
│       │       └── page.tsx
│       │
│       └── game/                   # Игровая/промо страница
│           └── page.tsx
│
├── lib/                            # Вспомогательные библиотеки
│   └── stripe.ts                   # Конфигурация Stripe
│
└── public/                         # Статические файлы
    ├── favicon.ico                 # Иконка сайта
    ├── robots.txt                  # Robots.txt
    └── assets/                     # Ресурсы
        └── images/                 # Изображения
            ├── product-1.jpg       # Изображение продукта 1
            ├── product-2.jpg       # Изображение продукта 2
            ├── before-after-1.jpg  # До/после
            ├── before-after-2.jpg
            └── logos/              # Логотипы
                ├── stripe.svg      # Лого Stripe
                ├── ssl.svg         # Лого SSL
                └── trustpilot.svg  # Лого Trustpilot
```

## Подробное описание файлов

### 1. Конфигурационные файлы

**package.json:**
```json
{
  "name": "thai-balm-shop",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write ."
  },
  "dependencies": {
    "@stripe/stripe-js": "^8.7.0",
    "next": "^16.1.6",
    "react": "^19.2.3",
    "react-dom": "^19.2.3",
    "stripe": "^20.3.1",
    "tailwindcss": "^4.1.18"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.18",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@typescript-eslint/eslint-plugin": "^8",
    "@typescript-eslint/parser": "^8",
    "eslint": "^9",
    "eslint-config-next": "16.1.6",
    "prettier": "^3.8.1",
    "typescript": "^5"
  }
}
```

**tsconfig.json:**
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

**tailwind.config.js:**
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
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
        secondary: {
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
```

### 2. Основные компоненты

**app/components/ProductCard.tsx:**
```tsx
'use client';

interface ProductCardProps {
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  accentColor: string;
  features: string[];
  onSelect: () => void;
  isSelected: boolean;
}

export default function ProductCard({
  title,
  description,
  price,
  originalPrice,
  imageUrl,
  accentColor,
  features,
  onSelect,
  isSelected,
}: ProductCardProps) {
  return (
    <div
      className={`relative rounded-2xl border-2 p-6 transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-primary-500 bg-primary-50/10 shadow-lg scale-[1.02]'
          : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
      }`}
      onClick={onSelect}
      style={isSelected ? { borderColor: accentColor } : {}}
    >
      {isSelected && (
        <div
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ backgroundColor: accentColor }}
        >
          ✓
        </div>
      )}

      <div className="mb-4">
        <div className="w-full h-48 rounded-xl mb-4 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold" style={{ color: accentColor }}>
            {price.toFixed(2)} zł
          </span>
          {originalPrice && (
            <span className="text-gray-400 line-through text-sm">
              {originalPrice.toFixed(2)} zł
            </span>
          )}
        </div>

        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-primary-500 mt-0.5">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          className={`w-full py-3 rounded-lg font-bold transition-all ${
            isSelected
              ? 'bg-primary-500 text-white hover:bg-primary-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          style={isSelected ? { backgroundColor: accentColor } : {}}
        >
          {isSelected ? 'Wybrano' : 'Wybierz'}
        </button>
      </div>
    </div>
  );
}
```

**app/components/QuantitySelector.tsx:**
```tsx
'use client';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  quantity,
  onQuantityChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) {
  const decrement = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const increment = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center space-x-4">
      <span className="text-sm font-medium text-gray-700">Ilość:</span>
      
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button
          onClick={decrement}
          disabled={quantity <= min}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-l-lg"
        >
          <span className="text-xl">−</span>
        </button>
        
        <div className="w-12 h-10 flex items-center justify-center border-x border-gray-300">
          <span className="text-lg font-bold">{quantity}</span>
        </div>
        
        <button
          onClick={increment}
          disabled={quantity >= max}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-r-lg"
        >
          <span className="text-xl">+</span>
        </button>
      </div>
      
      <span className="text-sm text-gray-500">
        (max {max} sztuk)
      </span>
    </div>
  );
}
```

**app/components/TrustBadges.tsx:**
```tsx
export default function TrustBadges() {
  const badges = [
    {
      icon: '🔒',
      title: 'Bezpieczna płatność',
      description: 'Szyfrowanie SSL i Stripe',
    },
    {
      icon: '🚚',
      title: 'Szybka dostawa',
      description: 'Wysyłka w 24h',
    },
    {
      icon: '↩️',
      title: 'Zwrot 30 dni',
      description: 'Gwarancja satysfakcji',
    },
    {
      icon: '⭐',
      title: '4.8/5 ocen',
      description: '500+ zadowolonych klientów',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-4 text-center border border-gray-200 shadow-sm"
        >
          <div className="text-3xl mb-2">{badge.icon}</div>
          <h4 className="font-bold text-gray-800 mb-1">{badge.title}</h4>
          <p className="text-sm text-gray-600">{badge.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### 3. Пример лендинг-страницы

**app/lp/scorpion-balm/page.tsx:**
```tsx
'use client';

import { useState } from 'react';
import ProductCard from '../../components/ProductCard';
import QuantitySelector from '../../components/QuantitySelector';
import TrustBadges from '../../components/TrustBadges';

const PRODUCTS = [
  {
    id: 'scorpion',
    title: 'Czarny Balsam z Jadem Skorpiona',
    description: 'Natychmiastowa ulga w bólach mięśni i stawów. Ponad 100 tajskich ziół leczniczych.',
    price: 33.91,
    originalPrice: 55.00,
    imageUrl: '/assets/images/scorpion-balm.jpg',
    accentColor: '#ef4444',
    features: [
      '100+ tajskich ziół',
      'Ekstrakt z jadu skorpiona',
      'Głębokie wchłanianie',
      'Efekt do 4 godzin',
    ],
  },
  {
    id: 'cobra',
    title: 'Czarny Balsam z Ekstraktem z Kobry',
    description: 'Silna maść rozgrzewająca z ekstraktem z czarnej kobry.',
    price: 33.91,
    originalPrice: 55.00,
    imageUrl: '/assets/images/cobra-balm.jpg',
    accentColor: '#a1a1aa',
    features: [
      'Ekstrakt z czarnej kobry',
      'Szybkie znieczulenie',
      'Redukcja obrzęków',
      'Działanie limfatyczne',
    ],
  },
];

export default function ScorpionBalmPage() {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [quantity, setQuantity] = useState(1);

  const totalPrice = selectedProduct.price * quantity;
  const savings = selectedProduct.originalPrice 
    ? (selectedProduct.originalPrice - selectedProduct.price) * quantity 
    : 0;

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-12 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tajskie Balsamy Lecznicze
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Naturalna ulga w bólach mięśni i stawów. Importowane prosto z Tajlandii.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              isSelected={selectedProduct.id === product.id}
              onSelect={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        {/* Order Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Złóż zamówienie</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Product Details */}
            <div>
              <h3 className="text-lg font-bold mb-4">Wybrany produkt</h3>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 rounded-lg overflow-hidden">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold">{selectedProduct.title}</h4>
                  <p className="text-sm text-gray-600">{selectedProduct.description}</p>
                </div>
              </div>

              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
                min={1}
                max={5}
              />
            </div>

            {/* Right Column - Order Summary */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4">Podsumowanie zamówienia</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Cena produktu:</span>
                  <span className="font-bold">{selectedProduct.price.toFixed(2)} zł</span>
                </div>
                <div className="flex justify-between">
                  <span>Ilość:</span>
                  <span>{quantity} szt.</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Oszczędzasz:</span>
                    <span className="font-bold">{savings.toFixed(2)} zł</span>
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Razem:</span>
                  <span>{totalPrice.toFixed(2)} zł</span>
                </div>
              </div>

              <form action="/api/checkout_sessions" method="POST">
                <input type="hidden" name="productId" value={selectedProduct.id} />
                <input type="hidden" name="quantity" value={quantity} />
                
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: `linear-gradient(to right, ${selectedProduct.accentColor}, ${selectedProduct.accentColor}99)` }}
                >
                  Przejdź do bezpiecznej płatności
                </button>
              </form>

              <p className="text-sm text-gray-500 text-center mt-4">
                Płatność obsługiwana przez Stripe. Twoje dane są bezpieczne.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <TrustBadges />

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Często zadawane pytania</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              {
                question: 'Jak długo trwa dostawa?',
                answer: 'Wysyłka w ciągu 24h, dostawa 2-3 dni roboczych.',
              },
              {
                question: 'Czy mogę zwrócić produkt?',
                answer: 'Tak, masz 30 dni na zwrot produktu.',
              },
              {
                question: 'Czy balsam jest bezpieczny?',
                answer: 'Tak, wszystkie składniki są naturalne i przebadane.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold mb-2">{faq.question}</h4>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

### 4. API Endpoints

**app/api/checkout_sessions/route.ts:**
```typescript
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '../../../lib/stripe'

const STRIPE_PRICES: Record<string, { test: string; live: string }> = {
  scorpion: {
    test: 'price_test_1234567890',
    live: 'price_live_1234567890',
  },
  cobra: {
    test: 'price_test_0987654321',
    live: 'price_live_0987654321',
  },
}

export async function POST(request: Request) {
  try {
    const headersList = await headers()
    const origin = headersList.get('origin') || 'http://localhost:3000'

    const formData = await request.formData()
    const quantity = parseInt(formData.get('quantity') as string || '1', 10)
    const productId = formData.get('productId') as string || 'scorpion'

    // Определяем среду
    const isProduction = process.env.NODE_ENV === 'production'
    const priceKey = isProduction ? 'live' : 'test'
    const priceId = STRIPE_PRICES[productId]?.[priceKey]

    if (!priceId) {
      throw new Error(`Price ID for product ${productId} not found`)
    }

    // Создаем сессию Stripe
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: priceId,
          quantity: quantity,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/lp/${productId}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/lp/${productId}/failure`,
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: ['PL'],
      },
      locale: 'pl',
      metadata: {
        product_id: productId,
      },
    })

    if (!session.url) {
      throw new Error('Failed to create checkout session')
    }

    return NextResponse.redirect(session.url, 303)
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas przetwarzania płatności' },
      { status: 500 }
    )
  }
}
```

### 5. Утилитарные файлы

**lib/stripe.ts:**
```typescript
import 'server-only'
import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2026-01-28.clover',
  typescript: true,
})
```

**.env.example:**
```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
GA_API_SECRET=your_api_secret_here

# Environment
NODE_ENV=development
```

**.gitignore:**
```gitignore
# Dependencies
node_modules/
.next/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build output
.next/
out/

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

## Инструкции по использованию

### Шаг 1: Клонирование структуры
```bash
# Создайте базовую структуру
mkdir -p ваш-проект/{app/{api/{checkout_sessions,webhooks},components,lp},lib,public/assets/images}

# Создайте основные файлы
touch ваш-проект/package.json
touch ваш-проект/tsconfig.json
# ... и так далее для всех файлов
```

### Шаг 2: Копирование содержимого
Скопируйте содержимое каждого файла из примера выше в соответствующие файлы вашего проекта.

### Шаг 3: Настройка
1. Обновите `package.json` с вашим именем проекта
2. Настройте `tailwind.config.js` под ваш дизайн
3. Обновите цены и описания продуктов
4. Добавьте свои изображения в `public/assets/images/`

### Шаг 4: Запуск
```bash
cd ваш-проект
npm install
npm run dev
```

## Кастомизация

### Изменение цветовой схемы
Обновите `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Ваши цвета
      },
    },
  },
}
```

### Добавление новых продуктов
1. Добавьте новый объект в массив `PRODUCTS`
2. Создайте соответствующий Price ID в Stripe
3. Добавьте Price ID в `STRIPE_PRICES`
4. Добавьте изображение продукта

### Изменение текстов
Обновите все текстовые константы в компонентах и страницах под ваш бизнес.

## Поддержка

Эта структура проекта готова к использованию и может быть легко модифицирована под ваши нужды. Все компоненты являются модульными и могут быть переиспользованы.

---
*Структура обновлена: 20 мая 2026*
*Версия: 1.0.0*