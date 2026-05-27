'use client';

import { useState } from 'react';

// === МАССИВ ВСЕХ БАЛЬЗАМОВ (Обогащенный для интерактивной инфографики) ===
const BALM_VARIANTS = [
  {
    id: 'scorpion',
    badge: '🦂 Skorpion',
    tag: 'Oryginalna Formuła Transdermalna',
    title: 'Czarny Balsam',
    highlight: 'z Jadem Skorpiona',
    accentColor: '#ef4444', 
    gradient: 'from-red-500 to-orange-500',
    bgGradient: 'from-red-950/40 via-zinc-950 to-orange-950/30',
    btnGradient: 'from-red-600 hover:from-red-500 to-orange-600',
    glow: 'rgba(239, 68, 68, 0.35)',
    desc: 'Natychmiastowa ulga w bólach mięśni i stawów. Ponad 100 tajskich ziół leczniczych + ekstrakt z jadu skorpiona dla maksymalnej prędkości wchłaniania.',
    image: '/assets/images/scorpion-balm.avif',
    hotspots: [
      { id: 'cat', top: '25%', left: '30%', title: 'Peptydy Skorpiona', desc: 'Działają jako neuro-przekaźniki, przyspieszając wnikanie ziół głęboko do torebki stawowej.' },
      { id: 'herb', top: '35%', left: '75%', title: '100+ Dzikich Ziół', desc: 'Synergiczna mieszanka tajskich korzeni o udowodnionym klinicznie działaniu przeciwzapalnym.' },
      { id: 'base', top: '70%', left: '25%', title: 'Baza Liposomowa', desc: 'Czysty olej kokosowy i wosk pszczeli gwarantują uwalnianie substancji aktywnych przez 4 godziny.' },
      { id: 'therm', top: '65%', left: '70%', title: 'Termo-Aktywacja', desc: 'Intensywne uczucie głębokiego ciepła rozszerza naczynia krwionośne, dotleniając tkanki.' }
    ],
    details: {
      lead: 'Zapewnia efekt natychmiastowego przełamania bariery naskórkowej, transportując fitoskładniki do warstwy podskórnej.',
      purity: 'Wolne od sterydów, sztucznych barwników i parabenów. Baza z czystego oleju kokosowego zapobiega zatykaniu porów.',
      phases: ['3 minuty (Znieczulenie)', '15 minut (Głębokie przekrwienie)', 'do 4 godzin (Regeneracja)']
    }
  },
  {
    id: 'cobra',
    badge: '🐍 Kobra',
    tag: 'Głęboka Regeneracja Stawów',
    title: 'Czarny Balsam',
    highlight: 'z Ekstraktem z Kobry',
    accentColor: '#a1a1aa', 
    gradient: 'from-zinc-300 to-zinc-500',
    bgGradient: 'from-zinc-900/50 via-zinc-950 to-zinc-900/40',
    btnGradient: 'from-zinc-700 hover:from-zinc-600 to-zinc-900',
    glow: 'rgba(161, 161, 170, 0.25)',
    desc: 'Silna maść rozgrzewająca z ekstraktem z czarnej kobry. Przynosi szybką ulgę przy bólach stawów, napięciu mięśniowym i kontuzjach.',
    image: '/assets/images/kobra.jpg',
    hotspots: [
      { id: 'cat', top: '28%', left: '32%', title: 'Ekstrakt z Kobry', desc: 'Blokuje receptory bólowe w przeciążonych powięziach, dając szybki efekt znieczulający.' },
      { id: 'herb', top: '40%', left: '72%', title: 'Czarny Sezam i Zioła', desc: 'Wzmacnia strukturę więzadeł i stymuluje naturalną produkcję mazi stawowej.' },
      { id: 'base', top: '65%', left: '28%', title: 'Głęboka Penetracyjność', desc: 'Mikrocząsteczki przenikają przez naskórek bez pozostawiania tłustego filmu na skórze.' },
      { id: 'therm', top: '60%', left: '68%', title: 'Działanie Limfatyczne', desc: 'Aktywnie redukuje zastoje limfatyczne i obrzęki powstałe na skutek skręceń.' }
    ],
    details: {
      lead: 'Redukuje mikro-stany zapalne w obrębie zdegenerowanej chrząstki stawowej.',
      purity: 'Formuła transdermalna bez ciężkich olejów mineralnych. Szybko się wchłania.',
      phases: ['5 minut (Blokada bólu)', '20 minut (Redukcja obrzęku)', 'do 5 godzin (Ulga)']
    }
  },
  {
    id: 'tiger',
    badge: '🐅 Tygrys',
    tag: 'Klasyczna Receptura Mnichów',
    title: 'Tradycyjny Balsam',
    highlight: 'Tygrysi',
    accentColor: '#f59e0b', 
    gradient: 'from-orange-400 to-amber-500',
    bgGradient: 'from-orange-950/40 via-zinc-950 to-amber-950/30',
    btnGradient: 'from-orange-600 hover:from-orange-500 to-amber-600',
    glow: 'rgba(245, 158, 11, 0.35)',
    desc: 'Legendarna maść rozgrzewająca. Niezawodna przy przeziębieniach, bólach głowy, bólach mięśni i ukąszeniach owadów.',
    image: '/assets/images/tiger.jpg',
    hotspots: [
      { id: 'cat', top: '22%', left: '35%', title: 'Wysokie Stężenie Mentolu', desc: 'Natychmiastowo chłodzi, obkurczając naczynia przy ostrych stanach migrenowych.' },
      { id: 'herb', top: '45%', left: '70%', title: 'Olejek Goździkowy', desc: 'Naturalny antyseptyk o silnych właściwościach łagodzących podrażnienia i ukąszenia.' },
      { id: 'base', top: '60%', left: '22%', title: 'Tradycyjna Formuła', desc: 'Receptura oparta na starożytnych zapiskach mistrzów medycyny Dalekiego Wschodu.' },
      { id: 'therm', top: '75%', left: '65%', title: 'Efekt Krio-Termiczny', desc: 'Naprzemienne uczucie chłodu i ciepła resetuje sygnały stresowe w spiętych mięśniach.' }
    ],
    details: {
      lead: 'Błyskawicznie udrażnia receptory węchowe i stymuluje zakończenia nerwowe na skórze.',
      purity: '100% naturalnych wosków i czystej kamfory. Bez chemicznych stabilizatorów.',
      phases: ['1 minuta (Szok chłodzący)', '10 minut (Głębokie rozgrzanie)', 'do 3 godzin (Odprężenie)']
    }
  },
  {
    id: 'yellow',
    badge: '💛 Żółty',
    tag: 'Stymulacja Krążenia',
    title: 'Żółta Maść',
    highlight: 'Ziołowa',
    accentColor: '#eab308', 
    gradient: 'from-yellow-400 to-amber-500',
    bgGradient: 'from-yellow-950/40 via-zinc-950 to-orange-950/30',
    btnGradient: 'from-yellow-500 hover:from-yellow-400 to-amber-600',
    glow: 'rgba(234, 179, 8, 0.3)',
    desc: 'Doskonale pobudza krążenie i łagodzi zmęczenie. Idealna do rozluźniającego masażu oraz przy bólach reumatycznych.',
    image: '/assets/images/yellow.jpg',
    hotspots: [
      { id: 'cat', top: '30%', left: '25%', title: 'Aktywna Kurkumina', desc: 'Złoty standard w redukcji porannej sztywności stawów i przewlekłych stanów zapalnych.' },
      { id: 'herb', top: '38%', left: '68%', title: 'Korzeń Imbiru Lekarskiego', desc: 'Silnie stymuluje przepływ krwi, rozgrzewając zmarznięte i zesztywniałe kończyny.' },
      { id: 'base', top: '72%', left: '30%', title: 'Poślizg Masażowy', desc: 'Idealnie zbalansowana gęstość ułatwia głęboki masaż fizjoterapeutyczny i relaksacyjny.' },
      { id: 'therm', top: '62%', left: '75%', title: 'Łagodne Ciepło', desc: 'Długofalowe, stopniowo uwalniane ciepło, idealne dla osób wrażliwych na ostre pieczenie.' }
    ],
    details: {
      lead: 'Zwiększa elastyczność powięzi i ułatwia manualną pracę fizjoterapeuty.',
      purity: 'Złocista maść nasycona naturalną kurkumą. Może lekko barwić naskórek terapeutycznie.',
      phases: ['5 minut (Przyjemne ciepło)', '20 minut (Aktywacja krążения)', 'do 4 godzin (Lekkość kończyn)']
    }
  },
  {
    id: 'green',
    badge: '🌿 Zielony',
    tag: 'Krio-Terapia i Ukojenie',
    title: 'Zielona Maść',
    highlight: 'Ziołowa',
    accentColor: '#10b981', 
    gradient: 'from-green-400 to-emerald-500',
    bgGradient: 'from-green-950/40 via-zinc-950 to-emerald-950/30',
    btnGradient: 'from-green-600 hover:from-green-500 to-emerald-600',
    glow: 'rgba(16, 185, 129, 0.3)',
    desc: 'Działa odświeżająco. Doskonale radzi sobie z napięciem karku, bólami mięśni po treningu i ukąszeniami komarów.',
    image: '/assets/images/green.jpeg',
    hotspots: [
      { id: 'cat', top: '25%', left: '35%', title: 'Barleria Lupulina', desc: 'Kluczowe zioło tajskie błyskawicznie neutralizujące swędzenie i opuchliznę po owadach.' },
      { id: 'herb', top: '32%', left: '72%', title: 'Kamfora i Eukaliptus', desc: 'Udrażnia drogi oddechowe przy inhalacji i przyjemnie odświeża zmęczone ciało.' },
      { id: 'base', top: '68%', left: '22%', title: 'Szybkie Wchłanianie', desc: 'Lekka, ziołowa konsystencja pozostawiająca matowe, jedwabiste wykończenie.' },
      { id: 'therm', top: '70%', left: '65%', title: 'Głębokie Chłodzenie', desc: 'Działa jak płynny kompres z lodu na rozgrzane wysiłkiem fizycznym mięśnie i ścięgna.' }
    ],
    details: {
      lead: 'Natychmiastowo obniжает lokalną temperaturę tkanek, hamując wyrzut histaminy.',
      purity: 'Szmaragdowy kolor pochodzi wyłącznie z chlorofilu tajskich ziół. Zero sztucznych barwników.',
      phases: ['Natychmiast (Efekt lodu)', '10 minut (Głębokie ukojenie)', 'do 3 godzin (Świeżość)']
    }
  },
  {
    id: 'red',
    badge: '🔴 Czerwony',
    tag: 'Maksymalna Moc Rozgrzewania',
    title: 'Czerwona Maść',
    highlight: 'Ziołowa',
    accentColor: '#f43f5e', 
    gradient: 'from-red-500 to-rose-600',
    bgGradient: 'from-red-950/50 via-zinc-950 to-rose-950/30',
    btnGradient: 'from-red-600 hover:from-red-500 to-rose-700',
    glow: 'rgba(244, 63, 94, 0.35)',
    desc: 'Penetruje głęboko w tkanki, najmocniej rozgrzewa. Pomaga przy przewlekłych bólach stawów, rwie kulszowej i nerwobólach.',
    image: '/assets/images/red.jpg',
    hotspots: [
      { id: 'cat', top: '20%', left: '30%', title: 'Kapsaicyna i Chilli', desc: 'Maksymalny stopień rozgrzania celujący w głębokie, przewlekłe bóle korzonkowe i nerwobóle.' },
      { id: 'herb', top: '35%', left: '78%', title: 'Czerwony Galangal', desc: 'Tradycyjny korzeń o potężnej mocy rozpraszania zatorów w głębokich warstwach mięśni.' },
      { id: 'base', top: '75%', left: '28%', title: 'Formuła Ultra', desc: 'Zaprojektowana z myślą o najgrubszych partiach skóry i trudno dostępnych stawach.' },
      { id: 'therm', top: '65%', left: '72%', title: 'Intensywny Szok', desc: 'Długotrwały wyrzut ciepła utrzymujący się nawet do kilku godzin po dokładnym wtarciu.' }
    ],
    details: {
      lead: 'Wywołuje potężną falę przekrwienia, stymulując procesy naprawcze w przewlekłych stanach.',
      purity: 'Skoncentrowane ekstrakty ostrej papryki. Wymaga dokładnego umycia dłoni po użyciu.',
      phases: ['2 minuty (Pieczenie terapeutyczne)', '20 minut (Potężne ciepło)', 'do 6 godzin (Głęboka ulga)']
    }
  }
];

export default function Page() {
  const [activeVariant, setActiveVariant] = useState(BALM_VARIANTS[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedHotspot, setSelectedHotspot] = useState<any | null>(null);

  // Сбрасываем выбранный хотспот при смене товара
  const handleVariantChange = (v: any) => {
    setActiveVariant(v);
    setSelectedHotspot(null);
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 font-sans overflow-x-hidden selection:bg-white selection:text-zinc-950 pb-20">
      
      {/* 1. Верхняя бегущая строка */}
      <div className="bg-zinc-900 border-b border-white/5 py-1.5 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[marquee_20s_linear_infinite] text-[10px] md:text-xs font-extrabold tracking-widest text-zinc-400 uppercase">
          <span className="mx-3 text-white">⚡ DARMOWA DOSTAWA OD 2 SZTUK</span> • 
          <span className="mx-3" style={{ color: activeVariant.accentColor }}>100+ TRADYCYJNYCH ZIÓŁ</span> • 
          <span className="mx-3 text-white">🇹🇭 IMPORT Z BANGKOKU</span> • 
          <span className="mx-3">BEZ WYPEŁNIACZY</span> •
        </div>
        <div className="inline-block animate-[marquee_20s_linear_infinite] text-[10px] md:text-xs font-extrabold tracking-widest text-zinc-400 uppercase aria-hidden">
          <span className="mx-3 text-white">⚡ DARMOWA DOSTAWA OD 2 SZTUK</span> • 
          <span className="mx-3" style={{ color: activeVariant.accentColor }}>100+ TRADYCYJNYCH ZIÓŁ</span> • 
          <span className="mx-3 text-white">🇹🇭 IMPORT Z BANGKOKU</span> • 
          <span className="mx-3">BEZ WYPEŁNIACZY</span> •
        </div>
      </div>

      {/* 2. ГЛАВНЫЙ ЭКРАН (Всё самое важное выше линии скролла) */}
      <section className={`relative transition-colors duration-700 bg-gradient-to-b ${activeVariant.bgGradient} pt-4 pb-8 px-3 md:px-6 border-b border-white/10`}>
        
        {/* Фоновое свечение */}
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full blur-[100px] pointer-events-none transition-all duration-700 opacity-30"
          style={{ background: activeVariant.glow }}
        />

        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 items-start relative z-20">
          
          {/* ЛЕВАЯ СТОРОНА: Заголовок + ИНТЕРАКТИВНАЯ БАНОЧКА */}
          <div className="lg:col-span-6 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
            
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: activeVariant.accentColor }}></span>
              <span className="text-[9px] md:text-[11px] font-bold tracking-wider uppercase text-zinc-300">
                {activeVariant.tag}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              {activeVariant.title}{' '}
              <span className={`block lg:inline bg-clip-text text-transparent bg-gradient-to-r ${activeVariant.gradient}`}>
                {activeVariant.highlight}
              </span>
            </h1>
            
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 max-w-md leading-relaxed line-clamp-2 sm:line-clamp-none">
              {activeVariant.desc}
            </p>

            {/* ИНТЕРАКТИВНАЯ ЗОНА: Баночка с пульсирующими точками (Hotspots) */}
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square mt-4 mb-2 bg-zinc-900/40 rounded-3xl p-3 border border-white/5 flex items-center justify-center group">
              
              <span className="absolute top-2 inset-x-0 text-center text-[9px] font-mono text-zinc-500 uppercase tracking-wider pointer-events-none">
                [ Naciśnij punkty na słoiczku ]
              </span>

              <img 
                src={activeVariant.image} 
                alt={activeVariant.title} 
                className="w-4/5 h-4/5 object-cover rounded-2xl shadow-2xl border border-white/10 relative z-10 select-none"
              />

              {/* Рендер Hotspots поверх картинки */}
              {activeVariant.hotspots.map((pt) => {
                const isActive = selectedHotspot?.title === pt.title;
                return (
                  <button
                    key={pt.id}
                    onClick={() => setSelectedHotspot(isActive ? null : pt)}
                    className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center focus:outline-none"
                    style={{ top: pt.top, left: pt.left }}
                    aria-label={`Sprawdź: ${pt.title}`}
                  >
                    <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-30"></span>
                    <span 
                      className={`relative w-4 h-4 rounded-full border-2 transition-transform duration-200 shadow-lg ${
                        isActive ? 'scale-125 bg-white border-black' : 'bg-zinc-950 border-white hover:scale-110'
                      }`}
                      style={{ backgroundColor: isActive ? '#fff' : activeVariant.accentColor }}
                    />
                  </button>
                );
              })}

              {/* Если точка нажата — показываем инфо-плашку поверх (мобильно-устойчивый UI) */}
              {selectedHotspot && (
                <div className="absolute inset-x-2 bottom-2 z-40 p-3 rounded-xl bg-zinc-950/95 border border-white/20 backdrop-blur-md shadow-2xl text-left animate-[fadeIn_0.2s_ease-out]">
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider" style={{ color: activeVariant.accentColor }}>
                      Aktywny składnik
                    </span>
                    <button onClick={() => setSelectedHotspot(null)} className="text-zinc-500 hover:text-white text-xs font-bold">×</button>
                  </div>
                  <strong className="text-xs text-white block font-bold">{selectedHotspot.title}</strong>
                  <p className="text-[10px] text-zinc-300 mt-1 leading-tight">{selectedHotspot.desc}</p>
                </div>
              )}

            </div>

            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
              <span>★★★★★</span>
              <span className="text-white">4.88 / 5.0</span>
              <span className="text-zinc-500 font-normal">(Formuła certyfikowana)</span>
            </div>

          </div>

          {/* ПРАВАЯ СТОРОНА: ПАНЕЛЬ ПОКУПКИ (Видна сразу при открытии!) */}
          <div className="lg:col-span-6 w-full bg-zinc-900/80 border border-white/10 p-4 sm:p-6 rounded-3xl backdrop-blur-xl shadow-2xl relative z-30 lg:mt-4">
            
            {/* Блок цены */}
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-medium">Cena detaliczna (50g)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-extrabold text-white tracking-tight">33,91 zł</span>
                  <span className="text-sm text-zinc-500 line-through">55,00 zł</span>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold rounded uppercase">
                  Oszczędzasz 38%
                </span>
                <span className="block text-[9px] text-zinc-500 mt-1">Wysyłka w 24h</span>
              </div>
            </div>

            {/* МАТРИЦА ВЫБОРА: 6 аккуратных кнопок */}
            <div className="mt-3.5">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                1. Wybierz wariant terapeutyczny:
              </span>
              
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {BALM_VARIANTS.map((item) => {
                  const isActive = item.id === activeVariant.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleVariantChange(item)}
                      className={`p-2 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                        isActive 
                          ? 'bg-zinc-950 border-white shadow-md scale-[1.02] z-10' 
                          : 'bg-zinc-950/40 border-white/5 text-zinc-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <span 
                        className={`absolute top-0 inset-x-0 h-0.5 transition-all ${isActive ? 'opacity-100' : 'opacity-0'}`}
                        style={{ background: item.accentColor }}
                      />
                      <span className="text-[11px] sm:text-xs font-bold block truncate text-white leading-tight">
                        {item.badge}
                      </span>
                      <span className="text-[9px] text-zinc-500 block mt-0.5 truncate font-medium">
                        {item.highlight.replace('z Jadem ', '').replace('z Ekstraktem z ', '').replace('Ziołowa', 'Zioła')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ВЫБОР КОЛИЧЕСТВА И КНОПКА ЗАКАЗА */}
            <div className="mt-4 pt-3.5 border-t border-white/5">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                2. Ilość i natychmiastowe zamówienie:
              </span>

              <div className="flex gap-2 items-center">
                
                {/* Селектор */}
                <div className="flex items-center justify-between bg-zinc-950 rounded-xl p-1 border border-white/10 h-12 w-24 shrink-0">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="w-7 h-full text-zinc-400 hover:text-white font-bold text-sm active:scale-95"
                  >−</button>
                  <span className="text-sm font-bold text-white">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)} 
                    className="w-7 h-full text-zinc-400 hover:text-white font-bold text-sm active:scale-95"
                  >+</button>
                </div>

                {/* Кнопка отправки в Checkout */}
                <form action="/api/checkout_sessions" method="POST" className="flex-1 h-12">
                  <input type="hidden" name="quantity" value={quantity} />
                  <input type="hidden" name="variantId" value={activeVariant.id} />
                  <button 
                    type="submit" 
                    className={`w-full h-full px-4 rounded-xl bg-gradient-to-r ${activeVariant.btnGradient} text-white font-extrabold text-xs tracking-wider uppercase shadow-lg hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5`}
                  >
                    <span className="truncate">Kup teraz z bezpieczną płatnością</span>
                    <span className="bg-black/20 px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0">
                      {(33.91 * quantity).toFixed(2)} zł
                    </span>
                  </button>
                </form>

              </div>

              {/* Микро-траст */}
              <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-500 font-medium px-1">
                <span>🔒 Szyfrowanie SSL</span>
                <span>📦 Nadanie 24h</span>
                <span>🇹🇭 100% Oryginał</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* 3. ИНТЕРАКТИВНАЯ СПЕЦИФИКАЦИЯ (Анализ состава и фазы впитывания) */}
      <SpecificationSection variant={activeVariant} />

      {/* 4. ИНТЕРАКТИВНЫЙ РИТУАЛ (Слоистый уход) */}
      <RitualSection variant={activeVariant} />

      {/* 5. TIKTOK & ГВАРАНТИЯ */}
      <FooterTrustSection />

    </main>
  );
}

// === СЕКЦИЯ 3: ИНТЕРАКТИВНАЯ СПЕЦИФИКАЦИЯ ===
function SpecificationSection({ variant }: { variant: any }) {
  const [tab, setTab] = useState<'comp' | 'phases'>('comp');

  return (
    <section className="py-12 bg-zinc-900/60 border-b border-white/5 relative">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase block">// Weryfikacja Naukowa</span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Karta Charakterystyki Formuły</h2>
          </div>

          <div className="flex bg-zinc-950 p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => setTab('comp')} 
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tab === 'comp' ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
            >
              🔬 Skład i Czystość
            </button>
            <button 
              onClick={() => setTab('phases')} 
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tab === 'phases' ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
            >
              ⏱️ Czas penetracji
            </button>
          </div>
        </div>

        <div className="bg-zinc-950 p-5 rounded-2xl border border-white/5 min-h-[140px] flex flex-col justify-center">
          {tab === 'comp' ? (
            <div className="grid sm:grid-cols-2 gap-4 animate-[fadeIn_0.2s_ease-in-out]">
              <div>
                <span className="text-[10px] text-zinc-500 block uppercase">Substancja Aktywna</span>
                <strong className="text-sm text-white block font-bold mt-0.5" style={{ color: variant.accentColor }}>
                  {variant.hotspots[0].title}
                </strong>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{variant.details.lead}</p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 sm:pl-4">
                <span className="text-[10px] text-zinc-500 block uppercase">Czystość Bazy</span>
                <strong className="text-sm text-white block font-bold mt-0.5">100% Import z Tajlandii</strong>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{variant.details.purity}</p>
              </div>
            </div>
          ) : (
            <div className="animate-[fadeIn_0.2s_ease-in-out]">
              <span className="text-xs text-zinc-400 block mb-3">Szybkość wchłaniania transdermalnego:</span>
              <div className="space-y-3">
                {variant.details.phases.map((ph: string, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-white">Faza {idx + 1}: {ph.split(' (')[1].replace(')', '')}</span>
                      <span className="text-zinc-500">{ph.split(' (')[0]}</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ 
                          width: idx === 0 ? '95%' : idx === 1 ? '85%' : '70%',
                          backgroundColor: idx === 1 ? variant.accentColor : idx === 0 ? '#3b82f6' : '#f59e0b'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// === СЕКЦИЯ 4: ИНТЕРАКТИВНЫЙ РИТУАЛ (Слоистый уход) ===
function RitualSection({ variant }: { variant: any }) {
  const [step, setStep] = useState(1);
  

  const stepsData = [
    { id: 1, title: '01. Aktywacja', desc: 'Rozgrzej porcję w dłoniach', detail: 'Pobierz ilość wielkości ziarna grochu. Potarcie opuszkami palców uwalnia zablokowane w wosku estry ziół i dostosowuje temperaturę.' },
    { id: 2, title: '02. Masaż', desc: 'Wcieraj kolistymi ruchami', detail: 'Aplikuj bezpośrednio na ognisko bólu. Głęboki masaż przez 60 sekund pozwala cząsteczkom pokonać barierę naskórkową.' },
    { id: 3, title: '03. Izolacja', desc: 'Opcjonalny kompres suchy', detail: 'Owiń posmarowane miejsce suchą tkaniną na 20 minut. Blokada ucieczki ciepła potęguje działanie przeciwzapalne o dodatkowe 40%.' }
  ];

  return (
    <section className="py-12 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="text-center max-w-xl mx-auto mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Rytuał Transdermalny</h2>
          <p className="text-xs text-zinc-400 mt-1">Klikaj etapy, aby poznać poprawną technikę aplikacji</p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4">
          {stepsData.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`p-2.5 sm:p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
                step === s.id ? 'bg-zinc-900 border-white/20' : 'bg-zinc-950 border-white/5 opacity-60 hover:opacity-100'
              }`}
            >
              <div className="absolute top-0 inset-x-0 h-0.5" style={{ background: step === s.id ? variant.accentColor : 'transparent' }}></div>
              <strong className="text-xs sm:text-sm text-white block font-bold">{s.title}</strong>
              <span className="text-[9px] sm:text-xs text-zinc-500 block mt-0.5 truncate">{s.desc}</span>
            </button>
          ))}
        </div>

        <div className="bg-zinc-900/40 p-4 sm:p-6 rounded-2xl border border-white/5 animate-[fadeIn_0.2s_ease-in-out]">
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <strong className="text-white block mb-1">{stepsData[step - 1].desc}</strong>
            {stepsData[step - 1].detail}
          </p>
        </div>

      </div>
    </section>
  );
}

// === СЕКЦИЯ 5: ФУТЕР & TIKTOK ===
function FooterTrustSection() {
  return (
    <section className="py-12 bg-zinc-900/30 border-t border-white/5 text-center">
      <div className="max-w-xl mx-auto px-4">
        
        {/* Компактный блок TikTok */}
        <div className="inline-flex items-center gap-3 bg-zinc-950 p-3 rounded-2xl border border-white/5 mb-8 text-left w-full">
          <img src="/assets/images/balsamdladuszy.jpeg" alt="TikTok" className="w-10 h-10 rounded-full object-cover border border-red-500 shrink-0" />
          <div className="flex-1 truncate">
            <span className="text-[9px] font-mono text-red-500 uppercase block">Patronat medialny</span>
            <strong className="text-xs text-white block font-bold truncate">TikTok @balsamdladuszy</strong>
            <p className="text-[10px] text-zinc-400 truncate mt-0.5">Wspierasz rozwój wiedzy o tajskich metodach</p>
          </div>
          <a href="https://www.tiktok.com/@balsamdladuszy" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold transition shrink-0">
            TikTok
          </a>
        </div>

        <h2 className="text-lg font-bold text-white mb-2">Gwarancja Certyfikowanej Jakości</h2>
        <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed mb-6">
          Zrezygnuj z obciążających żołądek tabletek na rzecz zewnętrznych, wysoce skoncentrowanych ekstraktów roślinnych.
        </p>

        <div className="flex justify-center gap-4 text-[11px] text-zinc-500">
          <span>✓ Szklany słoiczek</span>
          <span>✓ Długa ważność</span>
          <span>✓ Nadanie w 24h</span>
        </div>

      </div>
    </section>
  );
}