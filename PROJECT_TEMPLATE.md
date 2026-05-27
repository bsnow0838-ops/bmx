# Шаблон проекта для быстрого развертывания

## Быстрый старт

### 1. Клонирование шаблона
```bash
# Создание нового проекта на основе шаблона
npx create-next-app@latest ваш-проект --typescript --tailwind --app --no-eslint
cd ваш-проект
```

### 2. Установка зависимостей
```bash
npm install @stripe/stripe-js stripe
npm install --save-dev @types/node @types/react @types/react-dom
```

### 3. Копирование структуры
Скопируйте следующую структуру в ваш проект:

## Базовая структура проекта

### Файлы конфигурации

**package.json:**
```json
{
  "name": "ваш-проект",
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

### Основные компоненты

**app/layout.tsx:**
```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ваш интернет-магазин',
  description: 'Продажа товаров через безопасные онлайн-платежи',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

**app/globals.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 214, 219, 220;
  --background-end-rgb: 255, 255, 255;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground-rgb: 255, 255, 255;
    --background-start-rgb: 0, 0, 0;
    --background-end-rgb: 0, 0, 0;
  }
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}
```

### Stripe интеграция

**lib/stripe.ts:**
```typescript
import 'server-only'
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2026-01-28.clover',
})
```

**app/api/checkout_sessions/route.ts:**
```typescript
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '../../../lib/stripe'

const STRIPE_PRICES: Record<string, string> = {
    product1: 'price_test_1234567890',
}

export async function POST(request: Request) {
    try {
        const headersList = await headers()
        const origin = headersList.get('origin')

        const formData = await request.formData()
        const quantity = parseInt(formData.get('quantity') as string || '1', 10)
        const productId = formData.get('productId') as string || 'product1'

        const priceId = STRIPE_PRICES[productId]

        if (!priceId) {
            throw new Error(`Price ID for product ${productId} is missing.`)
        }

        const session = await stripe.checkout.sessions.create({
            line_items: [{
                price: priceId,
                quantity: quantity,
            }],
            mode: 'payment',
            success_url: `${origin}/success`,
            cancel_url: `${origin}/cancel`,
            billing_address_collection: 'required',
        })

        if (!session.url) {
            throw new Error('Failed to create checkout session')
        }

        return NextResponse.redirect(session.url, 303)
    } catch (err) {
        const error = err as { message: string; statusCode?: number }
        return NextResponse.json(
            { error: error.message },
            { status: error.statusCode || 500 }
        )
    }
}
```

### Базовая лендинг-страница

**app/page.tsx:**
```tsx
'use client';

import { useState } from 'react';

export default function HomePage() {
  const [quantity, setQuantity] = useState(1);
  const price = 33.91;

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8">
          Ваш продукт
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Левая колонка - изображение продукта */}
          <div className="bg-zinc-800 rounded-2xl p-6">
            <div className="aspect-square bg-zinc-700 rounded-xl mb-4"></div>
            <p className="text-zinc-300 text-sm">
              Описание вашего продукта
            </p>
          </div>

          {/* Правая колонка - информация о покупке */}
          <div className="bg-zinc-800 rounded-2xl p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Информация о покупке</h2>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold">{price} zł</span>
                <span className="text-zinc-400 line-through">55.00 zł</span>
              </div>
            </div>

            {/* Выбор количества */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Количество</label>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-zinc-700 flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-xl font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-zinc-700 flex items-center justify-center"
                >
                  +
                </button>
                <span className="text-zinc-300">
                  Итого: {(price * quantity).toFixed(2)} zł
                </span>
              </div>
            </div>

            {/* Кнопка покупки */}
            <form action="/api/checkout_sessions" method="POST">
              <input type="hidden" name="quantity" value={quantity} />
              <input type="hidden" name="productId" value="product1" />
              <button 
                type="submit"
                className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
              >
                Купить сейчас
              </button>
            </form>

            {/* Гарантии */}
            <div className="mt-6 pt-6 border-t border-zinc-700">
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <div className="text-2xl mb-1">🔒</div>
                  <div>Безопасная оплата</div>
                </div>
                <div>
                  <div className="text-2xl mb-1">🚚</div>
                  <div>Быстрая доставка</div>
                </div>
                <div>
                  <div className="text-2xl mb-1">↩️</div>
                  <div>Возврат 30 дней</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
```

## Скрипты для автоматизации

### setup.sh (для Linux/Mac)
```bash
#!/bin/bash

# Создание проекта
echo "Создание Next.js проекта..."
npx create-next-app@latest $1 --typescript --tailwind --app --no-eslint

cd $1

echo "Установка зависимостей..."
npm install @stripe/stripe-js stripe
npm install --save-dev @types/node @types/react @types/react-dom

echo "Создание структуры проекта..."
mkdir -p app/api/checkout_sessions app/api/webhooks
mkdir -p app/components
mkdir -p lib
mkdir -p public/assets/images

echo "Создание конфигурационных файлов..."
# Копирование файлов из шаблона

echo "Проект $1 создан успешно!"
echo "Следующие шаги:"
echo "1. cd $1"
echo "2. Создайте .env файл с Stripe ключами"
echo "3. npm run dev"
```

### setup.ps1 (для Windows)
```powershell
# Создание проекта
Write-Host "Создание Next.js проекта..." -ForegroundColor Green
npx create-next-app@latest $args[0] --typescript --tailwind --app --no-eslint

Set-Location $args[0]

Write-Host "Установка зависимостей..." -ForegroundColor Green
npm install @stripe/stripe-js stripe
npm install --save-dev @types/node @types/react @types/react-dom

Write-Host "Создание структуры проекта..." -ForegroundColor Green
New-Item -ItemType Directory -Force -Path "app/api/checkout_sessions"
New-Item -ItemType Directory -Force -Path "app/api/webhooks"
New-Item -ItemType Directory -Force -Path "app/components"
New-Item -ItemType Directory -Force -Path "lib"
New-Item -ItemType Directory -Force -Path "public/assets/images"

Write-Host "Проект $($args[0]) создан успешно!" -ForegroundColor Green
Write-Host "Следующие шаги:" -ForegroundColor Yellow
Write-Host "1. cd $($args[0])"
Write-Host "2. Создайте .env файл с Stripe ключами"
Write-Host "3. npm run dev"
```

## Готовые команды

### Для быстрого создания проекта
```bash
# Скачайте и запустите скрипт
curl -o setup.sh https://ваш-домен/setup.sh
chmod +x setup.sh
./setup.sh ваш-проект
```

### Для Windows
```powershell
# Скачайте и запустите скрипт
Invoke-WebRequest -Uri "https://ваш-домен/setup.ps1" -OutFile "setup.ps1"
.\setup.ps1 ваш-проект
```

## Переменные окружения

Создайте файл `.env`:
```env
# Stripe (тестовые ключи)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_ваш_ключ
STRIPE_SECRET_KEY=sk_test_ваш_ключ
STRIPE_WEBHOOK_SECRET=whsec_ваш_секрет

# Google Analytics (опционально)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXX
GA_API_SECRET=ваш_секрет
```

## Деплой

### На Vercel (рекомендуется)
```bash
# Установка Vercel CLI
npm i -g vercel

# Логин
vercel login

# Деплой
vercel
```

### На Netlify
```bash
# Установка Netlify CLI
npm i -g netlify-cli

# Логин
netlify login

# Деплой
netlify deploy --prod
```

## Поддержка

### Частые проблемы и решения

**Проблема:** Stripe ключи не работают
**Решение:** Проверьте, что ключи правильные и актуальные

**Проблема:** Ошибки TypeScript
**Решение:** Убедитесь, что все типы правильно определены

**Проблема:** Стили не применяются
**Решение:** Проверьте конфигурацию Tailwind CSS

**Проблема:** API endpoints не работают
**Решение:** Проверьте маршруты и обработчики

### Полезные команды для отладки
```bash
# Проверка TypeScript ошибок
npx tsc --noEmit

# Проверка ESLint
npx eslint .

# Проверка сборки
npm run build

# Запуск в production режиме
npm start
```

## Дальнейшие шаги

### После создания проекта:
1. **Настройте Stripe товары** - создайте реальные товары в Dashboard
2. **Добавьте контент** - замените placeholder тексты
3. **Настройте домен** - подключите свой домен
4. **Добавьте аналитику** - настройте полное отслеживание
5. **Оптимизируйте SEO** - добавьте мета-теги и структурированные данные

### Для масштабирования:
1. **Добавьте больше продуктов** - создайте дополнительные страницы
2. **Интегрируйте CRM** - для управления клиентами
3. **Настройте email рассылки** - для маркетинга
4. **Добавьте блог** - для контент-маркетинга

---
*Шаблон обновлен: 20 мая 2026*
*Версия: 1.0.0*