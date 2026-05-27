'use client';

import { useState, useEffect } from 'react';

// === МАССИВ ВСЕХ БАЛЬЗАМОВ (Обогащенный научными и сенсорными данными) ===
const BALM_VARIANTS = [
  {
    id: 'scorpion',
    badge: '🦂 Skorpion',
    tag: 'Oryginalna Formuła Transdermalna',
    title: 'Czarny Balsam',
    highlight: 'z Jadem Skorpiona',
    gradient: 'from-red-400 to-orange-400',
    bgGradient: 'from-red-950 via-zinc-900 to-orange-950',
    btnGradient: 'from-red-600 hover:from-red-500 to-orange-600 hover:to-orange-500',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    desc: 'Natychmiastowa ulga w bólach mięśni i stawów. Ponad 100 tajskich ziół leczniczych + ekstrakt z jadu skorpiona dla maksymalnej prędkości wchłaniania.',
    scienceSub: 'Szybka penetracja tkankowa',
    sensoryText: 'Gęsta, aksamitna maść o głębokim ziołowym aromacie. Pozostawia intensywne uczucie rozgrzania uśmierzające ból.',
    image: '/assets/images/scorpion-balm.avif',
  },
  {
    id: 'cobra',
    badge: '🐍 Kobra',
    tag: 'Głęboka Regeneracja Stawów',
    title: 'Czarny Balsam',
    highlight: 'z Ekstraktem z Kobry',
    gradient: 'from-zinc-300 to-zinc-500',
    bgGradient: 'from-zinc-950 via-zinc-900 to-zinc-800',
    btnGradient: 'from-zinc-700 hover:from-zinc-600 to-zinc-900 hover:to-zinc-800',
    glowColor: 'rgba(161, 161, 170, 0.4)',
    desc: 'Silna maść rozgrzewająca z ekstraktem z czarnej kobry. Przynosi szybką ulgę przy przewlekłych bólach stawów i napięciu mięśniowym.',
    scienceSub: 'Wysokie stężenie bio-aktywne',
    sensoryText: 'Gładka tekstura łatwo wnikająca w skórę. Zapewnia długotrwały efekt termoaktywny bez podrażnień.',
    image: '/assets/images/kobra.jpg', 
  },
  {
    id: 'tiger',
    badge: '🐅 Tygrys',
    tag: 'Klasyczna Receptura Mnichów',
    title: 'Tradycyjny Balsam',
    highlight: 'Tygrysi',
    gradient: 'from-orange-400 to-yellow-500',
    bgGradient: 'from-orange-950 via-zinc-900 to-amber-950',
    btnGradient: 'from-orange-600 hover:from-orange-500 to-amber-600 hover:to-amber-500',
    glowColor: 'rgba(249, 115, 22, 0.4)',
    desc: 'Legendarna maść rozgrzewająca. Niezawodna przy przeziębieniach, migrenach, bólach mięśni i ukąszeniach owadów.',
    scienceSub: 'Uniwersalny profil terapeutyczny',
    sensoryText: 'Złocista, skoncentrowana maść o rześkim zapachu kamfory i mentolu. Chłodzi, a następnie głęboko rozgrzewa.',
    image: '/assets/images/tiger.jpg', 
  },
  {
    id: 'yellow',
    badge: '💛 Żółty',
    tag: 'Stymulacja Krążenia',
    title: 'Żółta Maść',
    highlight: 'Ziołowa',
    gradient: 'from-yellow-300 to-amber-400',
    bgGradient: 'from-yellow-950 via-zinc-900 to-orange-950',
    btnGradient: 'from-yellow-500 hover:from-yellow-400 to-amber-600 hover:to-amber-500',
    glowColor: 'rgba(234, 179, 8, 0.4)',
    desc: 'Doskonale pobudza krążenie i łagodzi zmęczenie. Idealna do rozluźniającego masażu oraz przy bólach reumatycznych.',
    scienceSub: 'Aktywacja mikrokrążenia',
    sensoryText: 'Lekka, oleista konsystencja idealna do masażu. Przynosi odprężające ciepło i relaksuje spięte powięzie.',
    image: '/assets/images/yellow.jpg', 
  },
  {
    id: 'green',
    badge: '🌿 Zielony',
    tag: 'Krio-Terapia i Ukojenie',
    title: 'Zielona Maść',
    highlight: 'Ziołowa',
    gradient: 'from-green-400 to-emerald-400',
    bgGradient: 'from-green-950 via-zinc-900 to-emerald-950',
    btnGradient: 'from-green-600 hover:from-green-500 to-emerald-600 hover:to-emerald-500',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    desc: 'Działa odświeżająco i chłodząco. Doskonale radzi sobie z napięciem karku, bólami po treningu i obrzękami.',
    scienceSub: 'Kompleks krio-ochronny',
    sensoryText: 'Szmaragdowy balsam o rześkim zapachu eukaliptusa. Daje natychmiastowy efekt "kostki lodu", redukując stan zapalny.',
    image: '/assets/images/green.jpeg', 
  },
  {
    id: 'red',
    badge: '🔴 Czerwony',
    tag: 'Maksymalna Moc Rozgrzewania',
    title: 'Czerwona Maść',
    highlight: 'Ziołowa',
    gradient: 'from-red-500 to-rose-500',
    bgGradient: 'from-red-950 via-zinc-900 to-rose-950',
    btnGradient: 'from-red-600 hover:from-red-500 to-rose-700 hover:to-rose-600',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    desc: 'Penetruje najgłębiej w tkanki, najmocniej rozgrzewa. Stworzona dla osób cierpiących na rwę kulszową i silne nerwobóle.',
    scienceSub: 'Głęboka penetracja powięziowa',
    sensoryText: 'Rubinowa, intensywna formuła. Wywołuje potężną falę terapeutycznego ciepła, która utrzymuje się godzinami.',
    image: '/assets/images/red.jpg', 
  }
];

export default function AsianEcomProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeVariant, setActiveVariant] = useState(BALM_VARIANTS[0]);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // На мобильных показываем Sticky CTA чуть раньше, так как первый экран плотнее
      if (window.scrollY > 350) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 font-sans pb-24 lg:pb-0 selection:bg-red-500 selection:text-white">
      <HeroSection 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
        setVariant={setActiveVariant} 
      />
      <SensorySection variant={activeVariant} />
      <ScienceDeepDive variant={activeVariant} />
      <SocialProof />
      <HowToUseRitual />
      <FinalCloseSection 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
      />
      <StickyCTA 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
        isVisible={showStickyCTA} 
      />
    </main>
  );
}

// ==========================================
// 1. HERO SECTION (Оптимизировано под Mobile First-Screen)
// ==========================================
function HeroSection({ quantity, setQuantity, variant, setVariant }: any) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b ${variant.bgGradient} transition-colors duration-700 pt-3 pb-12 lg:pt-12 lg:pb-20 border-b border-white/10`}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Лайтбокс */}
      {isImageOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 transition-all" onClick={() => setIsImageOpen(false)}>
          <button className="absolute top-6 right-6 text-white/80 hover:text-white text-4xl font-light transition z-10">×</button>
          <div className="relative max-w-xl w-full">
            <img src={variant.image} alt={variant.title} className="w-full rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 object-cover" />
            <p className="text-center text-xs text-zinc-400 mt-3">Kliknij gdziekolwiek, aby zamknąć</p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-3 sm:px-6 grid lg:grid-cols-12 gap-6 items-start relative z-10">
        
        {/* ЛЕВАЯ СТОРОНА: Оффер и конверсионный блок */}
        <div className="lg:col-span-7 flex flex-col w-full">
          
          {/* Плашка TikTok: скрываем или делаем максимально тонкой на мобильных */}
          <div className="w-full max-w-md mb-3 lg:mb-6 p-2 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg hover:bg-white/10 transition duration-300">
            <a href="https://www.tiktok.com/@balsamdladuszy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 group">
              <img src="/assets/images/balsamdladuszy.jpeg" alt="TikTok" className="w-8 h-8 lg:w-10 lg:h-10 rounded-full border border-white/20 object-cover shrink-0 group-hover:scale-105 transition" />
              <div className="leading-tight flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] lg:text-xs font-bold text-white">Wspieraj kanał TikTok</span>
                  <span className="text-[9px] bg-red-500/20 text-red-400 px-1 py-0.2 rounded font-mono">LIVE</span>
                </div>
                <p className="text-zinc-400 text-[10px] lg:text-xs mt-0.5 truncate">Wspierasz twórczość <span className="text-white font-medium">@balsamdladuszy</span></p>
              </div>
            </a>
          </div>

          {/* МОБИЛЬНЫЙ ВЕРХНИЙ БЛОК: Заголовок + Компактное фото + Цена (Всё на виду сразу) */}
          <div className="flex flex-col sm:block">
            
            {/* Теги */}
            <div className="flex items-center gap-1.5 mb-2 flex-wrap">
              <span className="text-[9px] sm:text-[11px] font-bold tracking-wider uppercase bg-white/10 text-zinc-300 px-2.5 py-0.5 rounded-full border border-white/10">
                {variant.tag}
              </span>
              <span className="text-[9px] sm:text-[11px] text-emerald-400 font-medium flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Dostawa 24h
              </span>
            </div>

            {/* Главный Заголовок */}
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {variant.title}{' '}
              <span className={`inline lg:block text-transparent bg-clip-text bg-gradient-to-r ${variant.gradient}`}>
                {variant.highlight}
              </span>
            </h1>

            {/* МОБИЛЬНЫЙ РЕНДЕР: Картинка и цена рядом или в плотной связке */}
            <div className="block lg:hidden mt-3 mb-1">
              <div className="flex gap-3 items-center bg-zinc-900/40 p-2 rounded-2xl border border-white/5">
                <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 relative group cursor-pointer" onClick={() => setIsImageOpen(true)}>
                  <img src={variant.image} alt={variant.title} className="w-full h-full rounded-xl object-cover shadow-md border border-white/10 active:scale-95 transition" />
                  <span className="absolute bottom-1 right-1 bg-black/70 backdrop-blur-sm text-[8px] text-zinc-300 px-1.5 py-0.5 rounded">🔍</span>
                </div>

                <div className="flex-1 py-1">
                  <div className="flex items-center text-amber-400 text-xs gap-0.5 mb-1">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    <span className="text-white font-bold text-[11px] ml-1">4.88</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none">33,91 zł</div>
                  <div className="text-xs text-zinc-500 line-through mt-0.5 font-medium">55,00 zł</div>
                  <div className={`inline-block mt-1.5 px-2 py-0.5 bg-gradient-to-r ${variant.btnGradient} text-white text-[9px] font-black rounded uppercase tracking-wider`}>
                    -38% Tanji
                  </div>
                </div>
              </div>
            </div>

            {/* ДЕСКТОПНАЯ ЦЕНА И РЕЙТИНГ */}
            <div className="hidden lg:block">
              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center text-amber-400 text-sm gap-0.5">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <span className="text-sm font-bold text-white">4.88 / 5.0</span>
                <span className="text-xs text-zinc-400">({variant.id === 'scorpion' ? '1 429' : '842'} opinii)</span>
              </div>

              <div className="mt-4 flex items-baseline gap-4 bg-white/5 p-3.5 rounded-2xl border border-white/5 w-full max-w-lg">
                <div className="text-4xl font-extrabold text-white tracking-tight">33,91 zł</div>
                <div className="text-lg text-zinc-500 line-through font-medium">55,00 zł</div>
                <div className={`ml-auto px-2.5 py-1 bg-gradient-to-r ${variant.btnGradient} text-white text-xs font-black rounded-lg uppercase tracking-wider shadow-md`}>
                  Oszczędzasz 38%
                </div>
              </div>
            </div>

          </div>

          {/* Описание: на мобильном делаем компактным */}
          <p className="mt-2.5 text-xs sm:text-base text-zinc-300 max-w-xl leading-relaxed line-clamp-2 sm:line-clamp-none">
            {variant.desc}
          </p>

          {/* ИНТЕРАКТИВНАЯ МАТРИЦА ВЫБОРА БАЛЬЗАМОВ (Исправленная сетка) */}
          <div className="mt-4 w-full max-w-xl border-t border-white/10 pt-3.5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider">1. Wybierz wariant:</span>
              <span className="text-[10px] text-zinc-500 font-mono">Słoiczek 50g</span>
            </div>
            
            {/* Жесткая сетка в 3 колонки: предотвращает выстраивание в один длинный ряд */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {BALM_VARIANTS.map((item) => {
                const isActive = variant.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setVariant(item)}
                    className={`relative p-2 sm:p-2.5 rounded-xl text-left transition-all duration-200 border flex flex-col justify-between overflow-hidden ${
                      isActive 
                        ? 'bg-zinc-900 border-white shadow-[0_0_15px_rgba(255,255,255,0.1)] scale-[1.02]' 
                        : 'bg-zinc-950/60 border-white/5 hover:border-white/20 active:bg-zinc-900/50'
                    }`}
                  >
                    {isActive && (
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`}></div>
                    )}
                    <span className={`text-[11px] sm:text-xs font-bold block truncate leading-tight ${isActive ? 'text-white' : 'text-zinc-400'}`}>
                      {item.badge}
                    </span>
                    <span className="text-[9px] text-zinc-500 block mt-0.5 font-medium truncate">
                      {item.scienceSub.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* БЛОК ПОКУПКИ (Компактный горизонтальный для мобилок) */}
          <div className="mt-4 w-full max-w-xl border-t border-white/10 pt-3.5">
            <span className="text-[11px] sm:text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">2. Ilość i zamówienie:</span>
            
            {/* Выстраиваем селектор и кнопку строго в один ряд */}
            <div className="flex gap-2 items-center w-full">
              
              {/* Селектор количества */}
              <div className="flex items-center bg-zinc-900 rounded-xl p-1 border border-white/10 shrink-0 h-12">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-9 h-full rounded-lg bg-zinc-950 hover:bg-zinc-800 text-zinc-300 font-bold text-base transition flex items-center justify-center active:scale-95"
                  aria-label="Zmniejsz ilość"
                >−</button>
                <span className="w-8 text-center text-white font-bold text-sm sm:text-base">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-9 h-full rounded-lg bg-zinc-950 hover:bg-zinc-800 text-zinc-300 font-bold text-base transition flex items-center justify-center active:scale-95"
                  aria-label="Zwiększ ilość"
                >+</button>
              </div>

              {/* Кнопка заказа */}
              <form action="/api/checkout_sessions" method="POST" className="flex-1 h-12">
                <input type="hidden" name="quantity" value={quantity} />
                <input type="hidden" name="variantId" value={variant.id} />
                <button 
                  type="submit" 
                  className={`w-full h-full px-3 sm:px-6 rounded-xl bg-gradient-to-r ${variant.btnGradient} text-white font-extrabold text-xs sm:text-sm shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-1 sm:gap-2 group`}
                >
                  <span className="truncate">Zamawiam Ulgę</span>
                  <span className="bg-black/20 text-white/90 text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-mono shrink-0">
                    {(33.91 * quantity).toFixed(2)} zł
                  </span>
                </button>
              </form>
            </div>
            
            {/* Трастовые иконки */}
            <div className="mt-2.5 flex items-center justify-between text-[10px] sm:text-[11px] text-zinc-500 font-medium px-1">
              <span>🛡️ Bezpiecznie</span>
              <span>🇹🇭 Tajlandia</span>
              <span>📦 Nadanie 24h</span>
            </div>
          </div>

        </div>

        {/* ПРАВАЯ СТОРОНА: Десктопный макро-рендер продукта */}
        <div className="hidden lg:block lg:col-span-5 relative">
          <div className="sticky top-24">
            <div 
              className="absolute inset-0 blur-[100px] opacity-20 rounded-full transition-all duration-700 pointer-events-none"
              style={{ backgroundColor: variant.glowColor.replace('0.4', '0.6') }}
            ></div>
            
            <div className="relative bg-zinc-900/60 p-6 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl group cursor-pointer" onClick={() => setIsImageOpen(true)}>
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[10px] text-zinc-400 font-mono">
                Waga netto: 50g
              </div>
              <img 
                src={variant.image} 
                alt={variant.title} 
                className="w-full rounded-2xl object-cover aspect-square shadow-inner group-hover:scale-[1.03] transition-transform duration-500" 
              />
              <div className="absolute bottom-4 inset-x-4 bg-zinc-950/80 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center">
                <p className="text-xs font-bold text-white flex items-center justify-center gap-1">
                  <span>✨</span> Kliknij, aby zobaczyć detale
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ==========================================
// 2. SENSORY SECTION
// ==========================================
function SensorySection({ variant }: any) {
  return (
    <section className="py-12 sm:py-16 bg-zinc-900/40 border-b border-white/5 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest block mb-1">Doświadczenie Sensoryczne</span>
          <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
            Poczuj terapeutyczne ciepło od pierwszej sekundy
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-zinc-950/60 p-4 sm:p-5 rounded-2xl border border-white/5">
            <div className="text-xl sm:text-2xl mb-2">🌡️</div>
            <h3 className="text-xs sm:text-sm font-bold text-white mb-1">Efekt Termo-Aktywny</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed">
              Balsam reaguje z temperaturą ciała, uwalniając stopniowo ciepło (lub chłód), które dociera do ogniska bólu.
            </p>
          </div>
          <div className="bg-zinc-950/60 p-4 sm:p-5 rounded-2xl border border-white/5">
            <div className="text-xl sm:text-2xl mb-2">🌿</div>
            <h3 className="text-xs sm:text-sm font-bold text-white mb-1">Profil Tekstury</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed">
              {variant.sensoryText}
            </p>
          </div>
          <div className="bg-zinc-950/60 p-4 sm:p-5 rounded-2xl border border-white/5">
            <div className="text-xl sm:text-2xl mb-2">💨</div>
            <h3 className="text-xs sm:text-sm font-bold text-white mb-1">Aromaterapia Mnichów</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed">
              Naturalne olejki eteryczne błyskawicznie udrażniają drogi oddechowe i redukują poziom stresu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 3. INGREDIENT DEEP-DIVE (Исправлено наложение текста)
// ==========================================
function ScienceDeepDive({ variant }: any) {
  return (
    <section className="py-12 sm:py-20 bg-zinc-950 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Левая колонка: Заголовок и концепция (sticky включен ТОЛЬКО на десктопе) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
              // Weryfikacja Naukowa
            </span>
            
            {/* Исправлен leading (межстрочный интервал), чтобы строки не наезжали */}
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.2] sm:leading-tight mb-3">
              Dlaczego głęboka penetracja ma znaczenie?
            </h2>
            
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Zwykłe żele działają jedynie na powierzchni. Tajska formuła wykorzystuje naturalne nośniki lipidowe, aby cząsteczki aktywne mogły pokonać barierę rogową skóry.
            </p>

            <div className="mt-4 sm:mt-6 p-3.5 sm:p-4 rounded-xl bg-zinc-900 border border-white/5 flex gap-3 sm:gap-4 items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 font-bold text-sm sm:text-lg shrink-0">
                100+
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-300 leading-normal">
                Synergia ponad stu składników potęguje działanie przeciwzapalne o <span className="text-white font-bold">18.4%</span> w porównaniu do syntetyków.
              </p>
            </div>
          </div>

          {/* Правая колонка: Список аргументов */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 mt-4 lg:mt-0">
            
            <div className="p-4 sm:p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <span className="text-[10px] font-mono bg-white/10 text-white px-2 py-0.5 rounded">Składnik Główny</span>
              <h3 className="text-sm sm:text-base font-bold text-white mt-2 mb-1">
                Ekstrakty Specjalistyczne ({variant.badge.split(' ')[1]})
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Obecność biologicznie aktywnych peptydów działa rozszerzająco na naczynia włosowate, przyspieszając transport substancji kojących bezpośrednio do zdegenerowanej chrząstki.
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <span className="text-[10px] font-mono bg-white/10 text-white px-2 py-0.5 rounded">Baza Ziołowa</span>
              <h3 className="text-sm sm:text-base font-bold text-white mt-2 mb-1">
                Olejek Golteriowy & Kamfora
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Salicylan metylu działa jak naturalna aspiryna. Szybko blokuje syntezę prostaglandyn odpowiedzialnych za odczuwanie rwania i pulsowania w stawach.
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <span className="text-[10px] font-mono bg-white/10 text-white px-2 py-0.5 rounded">Regeneracja</span>
              <h3 className="text-sm sm:text-base font-bold text-white mt-2 mb-1">
                Centella Asiatica (Wąkrota)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Stymuluje fibroblasty do syntezy kolagenu, wspierając gojenie naciągniętych ścięgien po urazach sportowych i przeciążeniach.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
// ==========================================
// 4. SOCIAL PROOF
// ==========================================
function SocialProof() {
  const reviews = [
    { name: "Marek Z.", text: "Rozgrzewa tak głęboko, że w końcu przesypiam 8 godzin bez pobudki.", variant: "🦂 Skorpion" },
    { name: "Anna K.", text: "Najpierw przyjemnie mrozi, a potem powoli puszcza całe napięcie.", variant: "🌿 Zielony" },
    { name: "Piotr W.", text: "Efekt uśmierzenia bólu jest nieporównywalny z niczym z naszej apteki.", variant: "🔴 Czerwony" }
  ];

  return (
    <section className="py-12 bg-zinc-900/20 border-t border-b border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Prawdziwe rezultaty</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <div key={i} className="bg-zinc-950 p-4 sm:p-6 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-white">{r.name}</span>
                <span className="text-[10px] text-zinc-500">{r.variant}</span>
              </div>
              <div className="text-amber-400 text-xs mb-1">★★★★★</div>
              <p className="text-xs text-zinc-300 italic">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 5. APPLICATION RITUAL
// ==========================================
function HowToUseRitual() {
  return (
    <section className="py-12 bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Protokół Aplikacji</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-zinc-900 p-4 rounded-xl border border-white/5">
            <h3 className="text-xs font-bold text-white mb-1">01. Dozowanie</h3>
            <p className="text-[11px] text-zinc-400">Pobierz niewielką ilość maści (wielkości ziarna grochu).</p>
          </div>
          <div className="bg-zinc-900 p-4 rounded-xl border border-white/5">
            <h3 className="text-xs font-bold text-red-400 mb-1">02. Aktywacja</h3>
            <p className="text-[11px] text-zinc-400">Wcieraj w skórę kolistymi ruchami przez 30-60 sekund.</p>
          </div>
          <div className="bg-zinc-900 p-4 rounded-xl border border-white/5">
            <h3 className="text-xs font-bold text-white mb-1">03. Rytuał</h3>
            <p className="text-[11px] text-zinc-400">Stosuj 2-3 razy dziennie dla trwałej regeneracji.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 6. FINAL CLOSE
// ==========================================
function FinalCloseSection({ quantity, setQuantity, variant }: any) {
  return (
    <section className={`relative py-16 bg-gradient-to-t ${variant.bgGradient} border-t border-white/10`}>
      <div className="mx-auto max-w-md px-4 text-center relative z-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Życie bez bólu</h2>
        
        <div className="bg-zinc-950/80 p-4 sm:p-6 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between bg-zinc-900 p-2 rounded-xl border border-white/5 mb-4">
            <span className="text-xs text-zinc-400 pl-1">Słoiczków (50g):</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-lg bg-zinc-800 text-white font-bold">−</button>
              <span className="text-xs font-bold text-white w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-lg bg-zinc-800 text-white font-bold">+</button>
            </div>
          </div>

          <form action="/api/checkout_sessions" method="POST">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className={`w-full py-3 rounded-xl bg-gradient-to-r ${variant.btnGradient} text-white font-black text-xs uppercase tracking-wider`}>
              Zamawiam z dostawą
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 7. STICKY CTA
// ==========================================
function StickyCTA({ quantity, setQuantity, variant, isVisible }: any) {
  return (
    <div 
      className={`fixed bottom-0 inset-x-0 z-50 bg-zinc-950/95 backdrop-blur-lg border-t border-white/10 px-3 py-2.5 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <img src={variant.image} alt="" className="w-8 h-8 rounded-lg object-cover border border-white/10" />
          <div className="hidden xs:block">
            <span className="text-[11px] font-bold text-white block leading-none">{variant.badge}</span>
            <span className="text-[9px] text-zinc-400 block font-mono mt-0.5">{(33.91 * quantity).toFixed(2)} zł</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-1 justify-end">
          <div className="flex items-center bg-zinc-900 rounded-lg border border-white/10 p-0.5 shrink-0">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 h-7 text-zinc-400 font-bold text-xs">−</button>
            <span className="w-5 text-center text-xs font-bold text-white">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="w-7 h-7 text-zinc-400 font-bold text-xs">+</button>
          </div>

          <form action="/api/checkout_sessions" method="POST" className="shrink-0">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className={`px-3 py-2 rounded-lg bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-[11px] uppercase tracking-wider whitespace-nowrap`}>
              Kup teraz
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}