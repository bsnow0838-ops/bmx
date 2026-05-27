'use client';

import React, { useState, useEffect } from 'react';

// === МАССИВ ВСЕХ БАЛЬЗАМОВ ===
const BALM_VARIANTS = [
  {
    id: 'scorpion',
    badge: '🦂 Skorpion',
    tag: 'Oryginalny tajski balsam',
    title: 'Czarny Balsam',
    highlight: 'z Jadem Skorpiona',
    gradient: 'from-red-400 to-orange-400',
    bgGradient: 'from-red-950 via-zinc-900 to-orange-950',
    btnGradient: 'from-red-600 to-orange-600',
    accentColor: 'border-red-500/50',
    desc: 'Natychmiastowa ulga w bólach mięśni i stawów. Ponad 100 tajskich ziół leczniczych + ekstrakt z jadu skorpiona dla maksymalnej skuteczności.',
    image: '/assets/images/scorpion-balm.avif',
    symptom: 'Silny ból stawów i kręgosłupa',
    ingredients: ['Ekstrakt z jadu skorpiona', 'Olej z czarnego sezamu', 'Borneol', 'Mentol leczniczy'],
    action: 'Głęboka penetracja tkanek, blokowanie sygnałów bólowych.',
  },
  {
    id: 'cobra',
    badge: '🐍 Kobra',
    tag: 'Czarna Kobra',
    title: 'Czarny Balsam',
    highlight: 'z Ekstraktem z Kobry',
    gradient: 'from-zinc-300 to-zinc-500',
    bgGradient: 'from-zinc-950 via-zinc-900 to-zinc-800',
    btnGradient: 'from-zinc-700 to-zinc-900',
    accentColor: 'border-zinc-500/50',
    desc: 'Silna maść rozgrzewająca z ekstraktem z czarnej kobry. Przynosi szybką ulgę przy bólach stawów, napięciu mięśniowym i kontuzjach.',
    image: '/assets/images/kobra.jpg', 
    symptom: 'Kontuzje sportowe i stany zapalne',
    ingredients: ['Jad kobry czarnej', 'Olejek eukaliptusowy', 'Goździki', 'Kamfora'],
    action: 'Zmniejsza obrzęki, przyspiesza regenerację włókien.',
  },
  {
    id: 'tiger',
    badge: '🐅 Tygrys',
    tag: 'Klasyczna receptura',
    title: 'Tradycyjny Balsam',
    highlight: 'Tygrysi',
    gradient: 'from-orange-400 to-yellow-500',
    bgGradient: 'from-orange-950 via-zinc-900 to-amber-950',
    btnGradient: 'from-orange-600 to-amber-600',
    accentColor: 'border-orange-500/50',
    desc: 'Legendarna maść rozgrzewająca. Niezawodna przy przeziębieniach, bólach głowy, bólach mięśni i ukąszeniach owadów.',
    image: '/assets/images/tiger.jpg', 
    symptom: 'Przeziębienia, migreny, zmęczenie',
    ingredients: ['Olejek cynamonowy', 'Mięta pieprzowa', 'Kamfora tajska', 'Olejek kajeptowy'],
    action: 'Rozszerza naczynia krwionośne, ułatwia oddychanie.',
  },
  {
    id: 'yellow',
    badge: '💛 Żółty',
    tag: 'Pobudza krążenie',
    title: 'Żółta Maść',
    highlight: 'Ziołowa',
    gradient: 'from-yellow-300 to-amber-400',
    bgGradient: 'from-yellow-950 via-zinc-900 to-orange-950',
    btnGradient: 'from-yellow-500 to-amber-600',
    accentColor: 'border-yellow-500/50',
    desc: 'Doskonale pobudza krążenie i łagodzi zmęczenie. Idealna do rozluźniającego masażu oraz przy bólach reumatycznych.',
    image: '/assets/images/yellow.jpg', 
    symptom: 'Reumatyzm, zimne stopy, zdrętwienia',
    ingredients: ['Imbir tajski (Plai)', 'Kurkuma długa', 'Olej kokosowy', 'Zioła leśne'],
    action: 'Stymuluje mikrokrążenie, znosi uczucie ciężkich nóg.',
  },
  {
    id: 'green',
    badge: '🌿 Zielony',
    tag: 'Chłodząco-kojąca',
    title: 'Zielona Maść',
    highlight: 'Ziołowa',
    gradient: 'from-green-400 to-emerald-400',
    bgGradient: 'from-green-950 via-zinc-900 to-emerald-950',
    btnGradient: 'from-green-600 to-emerald-600',
    accentColor: 'border-green-500/50',
    desc: 'Działa odświeżająco. Doskonale radzi sobie z napięciem karku, bólami mięśni po treningu i ukąszeniami komarów.',
    image: '/assets/images/green.jpeg', 
    symptom: 'Napięcie karku, ukąszenia',
    ingredients: ['Clinacanthus nutans', 'Trawa cytrynowa', 'Mentol', 'Paczula'],
    action: 'Chłodzi, neutralizuje swędzenie, relaksuje mięśnie.',
  },
  {
    id: 'red',
    badge: '🔴 Czerwony',
    tag: 'Mocno rozgrzewająca',
    title: 'Czerwona Maść',
    highlight: 'Ziołowa',
    gradient: 'from-red-500 to-rose-500',
    bgGradient: 'from-red-950 via-zinc-900 to-rose-950',
    btnGradient: 'from-red-600 to-rose-700',
    accentColor: 'border-rose-500/50',
    desc: 'Penetruje głęboko w tkanki, najmocniej rozgrzewa. Pomaga przy przewlekłych bólach stawów, rwie kulszowej i nerwobólach.',
    image: '/assets/images/red.jpg', 
    symptom: 'Rwa kulszowa, przewlekłe nerwobóle',
    ingredients: ['Chili tajskie', 'Olejek z golterii', 'Cynamoniec', 'Parafina'],
    action: 'Długotrwałe ciepło rozluźnia powięzi i uwalnia nerwy.',
  }
];

export default function Page() {
  const [quantity, setQuantity] = useState(1);
  const [activeVariant, setActiveVariant] = useState(BALM_VARIANTS[0]);
  const [selectedBundle, setSelectedBundle] = useState<'single' | 'trio' | 'full'>('single');

  const handleBundleChange = (type: 'single' | 'trio' | 'full') => {
    setSelectedBundle(type);
    if (type === 'single') setQuantity(1);
    if (type === 'trio') setQuantity(3);
    if (type === 'full') setQuantity(6);
  };

  return (
    <main className="min-h-screen bg-zinc-900 text-zinc-100 font-sans selection:bg-red-500 selection:text-white pb-24">
      {/* Верхняя полоса доверия */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white text-[11px] sm:text-xs font-bold py-1.5 px-2 text-center tracking-wide flex justify-center items-center gap-1 sm:gap-2">
        <span>🔥 Błyskawiczna wysyłka z PL</span>
        <span>•</span>
        <span>100% Oryginał z Tajlandii 🇹🇭</span>
      </div>

      <Hero 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
        setVariant={setActiveVariant}
      />
      
      <SmartSelector activeVariant={activeVariant} setVariant={setActiveVariant} />
      <ScienceAndTradition variant={activeVariant} />
      <BundlesSection 
        variant={activeVariant} 
        selectedBundle={selectedBundle} 
        onBundleChange={handleBundleChange} 
      />
      <Benefits />
      <HowToUse />
      <SocialProofBlock />
      <CTA quantity={quantity} setQuantity={setQuantity} variant={activeVariant} />

      <StickyCheckoutBar 
        variant={activeVariant} 
        quantity={quantity} 
      />
    </main>
  );
}

// === 1. HERO СЕКЦИЯ (Оптимизирована под первый экран мобилки) ===
function Hero({ quantity, setQuantity, variant, setVariant }: any) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${variant.bgGradient} transition-colors duration-700 pt-4 pb-8 border-b border-white/5`}>
      {/* Сетка на фоне */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 pointer-events-none"></div>

      {/* Lightbox */}
      {isImageOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setIsImageOpen(false)}>
          <button className="absolute top-6 right-6 text-white text-4xl font-light">×</button>
          <img src={variant.image} alt={variant.title} className="max-w-full max-h-[80vh] rounded-2xl object-contain" />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-6 items-center relative z-10">
        
        {/* ЛЕВАЯ КОЛОНКА */}
        <div className="lg:col-span-7 flex flex-col items-stretch w-full">
          
          {/* Заголовок (Компактный на мобилках) */}
          <div className="text-center lg:text-left">
            <div className="inline-block text-[10px] font-bold tracking-wider uppercase bg-white/10 text-white px-2.5 py-0.5 rounded border border-white/10 mb-1">
              {variant.tag}
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {variant.title}{' '}
              <span className={`block sm:inline lg:block text-transparent bg-clip-text bg-gradient-to-r ${variant.gradient}`}>
                {variant.highlight}
              </span>
            </h1>
          </div>

          {/* МОБИЛЬНЫЙ БЛОК: Картинка + Цена в один ряд (Экономия места!) */}
          <div className="flex lg:hidden items-center justify-between gap-3 my-3 p-2.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="relative w-24 h-24 shrink-0">
              <img 
                src={variant.image} 
                alt={variant.title} 
                className="w-full h-full rounded-xl object-cover shadow-md border border-white/10 cursor-pointer"
                onClick={() => setIsImageOpen(true)} 
              />
              <span className="absolute -bottom-1 -right-1 bg-black/80 text-[8px] text-white px-1 rounded">🔍</span>
            </div>

            <div className="flex-1 text-right">
              <span className="text-xs text-zinc-400 block">Cena promocyjna:</span>
              <div className="flex items-baseline justify-end gap-1.5">
                <span className="text-2xl font-black text-white">33,91 zł</span>
                <span className="text-xs text-zinc-500 line-through">55 zł</span>
              </div>
              <span className={`inline-block mt-1 px-2 py-0.5 bg-gradient-to-r ${variant.btnGradient} text-white text-[9px] font-bold rounded`}>
                Oszczędzasz 21,09 zł
              </span>
            </div>
          </div>

          {/* Десктопное описание и цена */}
          <p className="hidden lg:block mt-3 text-sm text-zinc-300 max-w-xl leading-relaxed">
            {variant.desc}
          </p>

          <div className="hidden lg:block mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 max-w-lg">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-extrabold text-white">33,91 zł</span>
              <span className="text-lg text-zinc-500 line-through">55,00 zł</span>
              <span className={`px-2 py-0.5 bg-gradient-to-r ${variant.btnGradient} text-white text-xs font-bold rounded`}>
                Oszczędzasz 21,09 zł
              </span>
            </div>
          </div>

          {/* ВЫБОР ВАРИАНТА (Компактная сетка) */}
          <div className="mt-2 lg:mt-6 w-full max-w-lg mx-auto lg:mx-0">
            <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 text-center lg:text-left">
              Wybierz wariant ({BALM_VARIANTS.length}):
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {BALM_VARIANTS.map((item) => {
                const isActive = variant.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setVariant(item)}
                    className={`p-1.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center relative ${
                      isActive 
                        ? 'bg-white text-zinc-900 border-white shadow-md font-bold z-10 scale-[1.02]' 
                        : 'bg-zinc-950/60 text-zinc-400 border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-base sm:text-lg leading-none">{item.badge.split(' ')[0]}</span>
                    <span className="text-[9px] sm:text-[10px] font-semibold leading-tight block truncate w-full mt-0.5">
                      {item.badge.split(' ')[1]}
                    </span>
                    {isActive && <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-500"></span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ФОРМА ЗАКАЗА: Счетчик и кнопка строго в один ряд */}
          <div className="mt-4 w-full max-w-lg mx-auto lg:mx-0">
            <form action="/api/checkout_sessions" method="POST" className="flex items-center gap-2">
              <input type="hidden" name="variantId" value={variant.id} />
              <input type="hidden" name="quantity" value={quantity} />
              
              {/* Счетчик */}
              <div className="flex items-center justify-between bg-zinc-950 rounded-xl p-1 border border-white/10 w-24 sm:w-28 h-12 shrink-0">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 sm:w-8 h-full rounded-lg bg-zinc-900 text-white font-bold text-sm">−</button>
                <span className="text-white font-bold text-sm sm:text-base">{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)} className="w-7 sm:w-8 h-full rounded-lg bg-zinc-900 text-white font-bold text-sm">+</button>
              </div>

              {/* Главная кнопка */}
              <button 
                type="submit" 
                className={`flex-1 h-12 rounded-xl bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-xs sm:text-base shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-1.5`}
              >
                <span>Zamów Teraz</span>
                <span className="text-white/80 font-normal text-[11px] sm:text-xs shrink-0">
                  ({(33.91 * quantity).toFixed(2)} zł)
                </span>
              </button>
            </form>
            
            {/* Траст-бейдж TikTok под кнопкой */}
            <div className="mt-3 flex items-center justify-center lg:justify-start gap-2 bg-white/5 py-1 px-3 rounded-full border border-white/5 w-fit mx-auto lg:mx-0">
              <span className="text-[10px] text-zinc-400">Polecane na TikToku</span>
              <span className="text-red-500 font-bold text-[10px]">@balsamdladuszy</span>
            </div>
          </div>

        </div>

        {/* ПРАВАЯ КОЛОНКА (Только для десктопа) */}
        <div className="hidden lg:block lg:col-span-5 relative">
          <div className="relative rounded-3xl p-3 bg-zinc-900/80 border border-white/10 shadow-2xl">
            <img 
              src={variant.image} 
              alt={variant.title} 
              className="w-full rounded-2xl object-cover aspect-[4/5]"
            />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-zinc-950/90 border border-white/10 text-center">
              <p className="text-[11px] text-zinc-400">Główny cel:</p>
              <p className="text-xs font-bold text-white truncate">{variant.symptom}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// === 2. SMART SELECTOR (Исправлено: 2 колонки на мобилках вместо 1 ряда) ===
function SmartSelector({ activeVariant, setVariant }: any) {
  return (
    <section className="py-8 bg-zinc-950 border-b border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-6">
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">
            Dopasowanie do objawów
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Wybierz swój problem
          </h2>
        </div>

        {/* ИСПРАВЛЕНИЕ: grid-cols-2 для мобилок, карточки сгруппированы вертикально */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {BALM_VARIANTS.map((item) => {
            const isSelected = activeVariant.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setVariant(item)}
                className={`p-2.5 sm:p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected 
                    ? 'bg-zinc-900 border-white shadow-lg ring-1 ring-white/20' 
                    : 'bg-zinc-900/30 border-white/5 hover:bg-zinc-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-lg sm:text-xl shrink-0">{item.badge.split(' ')[0]}</span>
                    <h4 className="font-bold text-xs sm:text-sm text-white truncate">
                      {item.badge.split(' ')[1]}
                    </h4>
                  </div>
                  <p className="text-[10px] sm:text-xs text-red-400 font-semibold leading-tight line-clamp-2">
                    {item.symptom}
                  </p>
                </div>
                <p className="text-[9px] sm:text-[11px] text-zinc-500 mt-2 line-clamp-2 leading-tight border-t border-white/5 pt-1.5">
                  {item.action}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// === 3. НАУКА И СОСТАВ ===
function ScienceAndTradition({ variant }: any) {
  return (
    <section className="py-10 bg-zinc-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">
              Skład medyczny
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Formuła {variant.badge.split(' ')[1]}
            </h2>
            
            <div className="mt-4 grid grid-cols-2 gap-2">
              {variant.ingredients.map((ing: string, i: number) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-zinc-950/50 border border-white/5 text-xs text-zinc-300">
                  <span className="text-red-400 font-bold">✓</span>
                  <span className="truncate">{ing}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-950 border border-white/5 space-y-2">
            <h3 className="text-xs font-bold text-white mb-2">Fazy działania:</h3>
            <div className="text-xs text-zinc-400 space-y-1.5 border-l-2 border-red-500 pl-3">
              <p><strong className="text-zinc-200">0-2 min:</strong> Chłodzenie powierzchniowe i blokada bóлу.</p>
              <p><strong className="text-zinc-200">2-15 min:</strong> Głębokie rozgrzewние powięzi i stawów.</p>
              <p><strong className="text-zinc-200">Do 6h:</strong> Długofalowa ulga i redukcja stanów zapalnych.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// === 4. ПАКЕТЫ (BUNDLES) ===
function BundlesSection({ variant, selectedBundle, onBundleChange }: any) {
  return (
    <section className="py-10 bg-zinc-950 border-t border-b border-white/5">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-white mb-6">Wybierz zestaw kuracyjny</h2>

        <div className="grid sm:grid-cols-3 gap-4">
          {/* 1x */}
          <div 
            onClick={() => onBundleChange('single')}
            className={`rounded-xl p-4 border cursor-pointer flex flex-col justify-between ${selectedBundle === 'single' ? 'bg-zinc-900 border-white' : 'bg-zinc-900/30 border-white/5'}`}
          >
            <div>
              <span className="text-[9px] uppercase font-bold text-zinc-500 block">Na próbę</span>
              <h4 className="font-bold text-sm text-white">1x Balsam (50g)</h4>
            </div>
            <div className="mt-4 pt-2 border-t border-white/5 font-bold text-white text-lg">33,91 zł</div>
          </div>

          {/* 3x */}
          <div 
            onClick={() => onBundleChange('trio')}
            className={`rounded-xl p-4 border cursor-pointer relative flex flex-col justify-between ${selectedBundle === 'trio' ? 'bg-zinc-900 border-red-500 ring-1 ring-red-500' : 'bg-zinc-900/50 border-white/10'}`}
          >
            <span className="absolute top-0 right-0 bg-red-600 text-white font-bold text-[8px] uppercase px-2 py-0.5 rounded-bl">Popularne</span>
            <div>
              <span className="text-[9px] uppercase font-bold text-red-400 block">Pełna kuracja</span>
              <h4 className="font-bold text-base text-white">3x Trio (-25%)</h4>
            </div>
            <div className="mt-4 pt-2 border-t border-white/5 flex justify-between items-baseline">
              <span className="font-black text-white text-xl">76,29 zł</span>
              <span className="text-[10px] text-red-400 font-bold">25,43 zł / szt</span>
            </div>
          </div>

          {/* 6x */}
          <div 
            onClick={() => onBundleChange('full')}
            className={`rounded-xl p-4 border cursor-pointer flex flex-col justify-between ${selectedBundle === 'full' ? 'bg-zinc-900 border-white' : 'bg-zinc-900/30 border-white/5'}`}
          >
            <div>
              <span className="text-[9px] uppercase font-bold text-amber-400 block">Zapas Max</span>
              <h4 className="font-bold text-sm text-white">6x Pakiet (-38%)</h4>
            </div>
            <div className="mt-4 pt-2 border-t border-white/5 flex justify-between items-baseline">
              <span className="font-bold text-white text-lg">126,14 zł</span>
              <span className="text-[10px] text-amber-400">21,02 zł / szt</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// === 5. ПРЕИМУЩЕСТВА ===
function Benefits() {
  const items = [
    { icon: "⚡", t: "Szybkie działanie", d: "Ulga w bólu już po 2 minutach." },
    { icon: "🌿", t: "100+ ziół", d: "Czysty skład medyczny z Tajlandii." },
    { icon: "💪", t: "Na stany zapalne", d: "Rwa kulszowa, stawy, mięśnie." }
  ];
  return (
    <section className="py-8 bg-zinc-900">
      <div className="mx-auto max-w-5xl px-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((x, i) => (
          <div key={i} className="p-3 bg-zinc-950 rounded-xl flex items-center gap-3">
            <span className="text-xl">{x.icon}</span>
            <div>
              <h4 className="text-xs font-bold text-white">{x.t}</h4>
              <p className="text-[11px] text-zinc-400">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === 6. ИНСТРУКЦИЯ ===
function HowToUse() {
  return (
    <section className="py-8 bg-zinc-950 text-center text-xs text-zinc-400 border-t border-white/5">
      <p>👉 <strong>Stosowanie:</strong> Wcierać małą ilość w bolące miejsce 2-3 razy dziennie. Umyć dłonie po użyciu.</p>
    </section>
  );
}

// === 7. ОТЗЫВЫ ===
function SocialProofBlock() {
  return (
    <section className="py-8 bg-zinc-900 border-t border-white/5 text-center">
      <div className="mx-auto max-w-md px-4">
        <p className="text-xs text-zinc-300 italic">"Balsam ze skorpionem uratował mój kręgosłup. Po tygodniu śpię bez bólu."</p>
        <span className="text-[10px] text-zinc-500 block mt-1">— Piotr R., zweryfikowany zakup ★★★★★</span>
      </div>
    </section>
  );
}

// === 8. CTA ===
function CTA({ quantity, variant }: any) {
  return (
    <section className="py-12 bg-zinc-950 text-center px-4">
      <h2 className="text-lg font-bold text-white mb-4">Zamów z gwarancją dostawy</h2>
      <form action="/api/checkout_sessions" method="POST" className="max-w-xs mx-auto">
        <input type="hidden" name="variantId" value={variant.id} />
        <input type="hidden" name="quantity" value={quantity} />
        <button type="submit" className={`w-full h-12 rounded-xl bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-sm`}>
          Kup {variant.badge.split(' ')[1]} ({quantity} szt.)
        </button>
      </form>
    </section>
  );
}

// === 9. ЛИПКАЯ ПАНЕЛЬ (Появляется при скролле) ===
function StickyCheckoutBar({ variant, quantity }: any) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-md border-t border-white/10 z-40 p-2 sm:p-3 animate-slide-up">
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img src={variant.image} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
          <div className="truncate">
            <p className="text-xs font-bold text-white truncate">{variant.badge.split(' ')[1]}</p>
            <p className="text-[9px] text-emerald-400">{quantity} szt. • {(33.91 * quantity).toFixed(2)} zł</p>
          </div>
        </div>

        <form action="/api/checkout_sessions" method="POST" className="shrink-0">
          <input type="hidden" name="variantId" value={variant.id} />
          <input type="hidden" name="quantity" value={quantity} />
          <button type="submit" className={`h-9 px-4 rounded-lg bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-xs`}>
            Zamów
          </button>
        </form>
      </div>
    </div>
  );
}