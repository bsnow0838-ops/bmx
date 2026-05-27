'use client';

import { useState } from 'react';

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
    desc: 'Natychmiastowa ulga w bólach mięśni i stawów. Ponad 100 tajskich ziół leczniczych + ekstrakt z jadu skorpiona dla maksymalnej skuteczności.',
    image: '/assets/images/scorpion-balm.avif',
    symptoms: ['acute', 'joints', 'sciatica'],
    science: 'Jad skorpiona działa jako silny biokatalizator, przyspieszając głębokie wnikanie 100+ ziół leczniczych prosto do ogniska zapalnego.',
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
    desc: 'Silna maść rozgrzewająca z ekstraktem z czarnej kobry. Przynosi szybką ulgę przy bólach stawów, napięciu mięśniowym i kontuzjach.',
    image: '/assets/images/kobra.jpg', 
    symptoms: ['sprains', 'muscles', 'joints'],
    science: 'Ekstrakt z kobry stymuluje miejscowe krążenie limfatyczne, redukując obrzęki i blokując sygnały bólowe w przeciążonych tkankach.',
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
    desc: 'Legendarna maść rozgrzewająca. Niezawodna przy przeziębieniach, bólach głowy, bólach mięśni i ukąszeniach owadów.',
    image: '/assets/images/tiger.jpg', 
    symptoms: ['headache', 'cold', 'universal'],
    science: 'Wysokie stężenie naturalnego kamfory i mentolu wywołuje naprzemienny efekt krio-termiczny, natychmiast odwracając uwagę od bólu.',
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
    desc: 'Doskonale pobudza krążenie i łagodzi zmęczenie. Idealna do rozluźniającego masażu oraz przy bólach reumatycznych.',
    image: '/assets/images/yellow.jpg', 
    symptoms: ['massage', 'fatigue', 'rheumatism'],
    science: 'Olejek z korzenia imbiru lekarskiego i kurkumy działa synergicznie, rozgrzewając zesztywniałe stawy i poprawiając elastyczność powięzi.',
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
    desc: 'Działa odświeżająco. Doskonale radzi sobie z napięciem karku, bólami mięśni po treningu i ukąszeniami komarów.',
    image: '/assets/images/green.jpeg', 
    symptoms: ['sport', 'sprains', 'headache'],
    science: 'Ekstrakty z tajskich ziół chłodzących błyskawicznie obniżają temperaturę w tkankach objętych stanem zapalnym, działając jak płynny lód.',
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
    desc: 'Penetruje głęboko w tkanki, najmocniej rozgrzewa. Pomaga przy przewlekłych bólach stawów, rwie kulszowej i nerwobólach.',
    image: '/assets/images/red.jpg', 
    symptoms: ['chronic', 'sciatica', 'joints'],
    science: 'Formuła o maksymalnym gradiencie termicznym. Rozszerza naczynia krwionośne, dostarczając tlen i składniki odżywcze do głębokich warstw mięśni.',
  }
];

const SYMPTOM_FILTERS = [
  { id: 'all', label: '✨ Wszystkie rodzaje' },
  { id: 'joints', label: '🦴 Stawy i Artretyzm' },
  { id: 'sciatica', label: '⚡ Rwa kulszowa i silny ból' },
  { id: 'sport', label: '🏋️ Regeneracja po sporcie' },
  { id: 'massage', label: '💆 Zmęczenie i masaż' },
  { id: 'headache', label: '💨 Ból głowy i przeziębienie' },
];

export default function Page() {
  const [quantity, setQuantity] = useState(1);
  const [activeVariant, setActiveVariant] = useState(BALM_VARIANTS[0]);
  const [selectedSymptom, setSelectedSymptom] = useState('all');

  const filteredVariants = selectedSymptom === 'all' 
    ? BALM_VARIANTS 
    : BALM_VARIANTS.filter(v => v.symptoms.includes(selectedSymptom));

  const handleSymptomChange = (symptomId: string) => {
    setSelectedSymptom(symptomId);
    const matching = BALM_VARIANTS.filter(v => symptomId === 'all' || v.symptoms.includes(symptomId));
    if (matching.length > 0 && !matching.find(m => m.id === activeVariant.id)) {
      setActiveVariant(matching[0]);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-red-500 selection:text-white pb-20 md:pb-0">
      {/* Flash Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-red-600 to-orange-600 text-white text-[11px] md:text-sm font-bold text-center py-1.5 px-3 shadow-md flex items-center justify-center gap-1.5">
        <span className="animate-pulse">🔥</span> 
        <span className="truncate">Zniżka -38% aktywna przez:</span>
        <span className="bg-black/30 px-1.5 py-0.5 rounded font-mono shrink-0">04:15:22</span>
      </div>

      <Hero 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
        setVariant={setActiveVariant} 
      />

      <SmartSelector 
        selectedSymptom={selectedSymptom} 
        onSelectSymptom={handleSymptomChange} 
        variants={filteredVariants}
        activeVariant={activeVariant}
        setVariant={setActiveVariant}
      />

      <ScienceSection variant={activeVariant} />
      <Benefits />
      <ApplicationRitual />
      <SocialProof />

      <CTA 
        quantity={quantity} 
        setQuantity={setQuantity} 
        variant={activeVariant} 
      />

      {/* Sticky Mobile Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-900/95 backdrop-blur-md border-t border-white/10 p-3 flex md:hidden items-center justify-between shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
        <div>
          <p className="text-[9px] text-zinc-400 font-medium uppercase truncate max-w-[120px]">{activeVariant.badge}</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-white">33,91 zł</span>
            <span className="text-[11px] text-zinc-500 line-through">55 zł</span>
          </div>
        </div>
        <form action="/api/checkout_sessions" method="POST" className="flex items-center gap-2">
          <input type="hidden" name="quantity" value={quantity} />
          <input type="hidden" name="variantId" value={activeVariant.id} />
          <button 
            type="submit" 
            className={`px-5 py-2.5 rounded-xl bg-gradient-to-r ${activeVariant.btnGradient} text-white font-bold text-sm shadow-lg active:scale-95 transition-transform flex items-center gap-1`}
          >
            <span>Kup teraz</span>
            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded">×{quantity}</span>
          </button>
        </form>
      </div>
    </main>
  );
}

// === HERO СЕКЦИЯ ===
function Hero({ quantity, setQuantity, variant, setVariant }: any) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b ${variant.bgGradient} transition-colors duration-700 pt-4 pb-10 md:pt-6 md:pb-16 border-b border-white/5`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>

      {isImageOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setIsImageOpen(false)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white text-4xl transition z-10">×</button>
          <div className="relative max-w-xl w-full">
            <img src={variant.image} alt={variant.title} className="w-full rounded-2xl shadow-2xl border border-white/10" />
            <p className="text-center text-sm text-zinc-400 mt-3 font-medium">Kliknij gdziekolwiek, aby zamknąć</p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-6 items-center relative z-10">
        
        {/* ЛЕВАЯ КОЛОНКА */}
        <div className="lg:col-span-7 flex flex-col items-stretch w-full">
          
          {/* Трастовые баджи */}
          <div className="flex flex-wrap items-center gap-1.5 mb-2 md:mb-4">
            <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase bg-white/10 text-white px-2.5 py-0.5 rounded-full border border-white/10 backdrop-blur-sm">
              🇹🇭 Autentyk
            </span>
            <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase bg-red-500/10 text-red-400 px-2.5 py-0.5 rounded-full border border-red-500/20">
              {variant.tag}
            </span>
          </div>

          {/* Главный заголовок */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight md:leading-none mb-2">
            {variant.title}{' '}
            <span className={`block text-transparent bg-clip-text bg-gradient-to-r ${variant.gradient}`}>
              {variant.highlight}
            </span>
          </h1>

          {/* Рейтинг */}
          <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 mb-3 text-[11px] md:text-xs text-zinc-300 w-fit">
            <div className="flex text-amber-400">★★★★★</div>
            <span className="font-bold text-white">4.9/5</span>
            <span className="text-zinc-500">|</span>
            <span><strong>12k+</strong> zadowolonych</span>
          </div>

          {/* КОМПАКТНОЕ КАРТИНКА ДЛЯ МОБИЛОК (Сразу под заголовком) */}
          <div className="block lg:hidden w-full max-w-[160px] sm:max-w-[200px] mx-auto mb-4 relative group">
            <div className={`absolute inset-0 bg-gradient-to-br ${variant.gradient} blur-xl opacity-30 rounded-full transition-colors duration-500`}></div>
            <img 
              src={variant.image} 
              alt={variant.title} 
              className="relative w-full rounded-xl shadow-md border border-white/10 object-cover aspect-square cursor-pointer" 
              onClick={() => setIsImageOpen(true)} 
            />
            <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] px-1.5 py-0.5 rounded backdrop-blur-sm border border-white/10">🔍</span>
          </div>

          {/* Блок выбора варианта (Супер-компактный для мобилок) */}
          <div className="w-full bg-zinc-900/80 backdrop-blur-sm p-3 rounded-xl border border-white/10 mb-4">
            <p className="text-[10px] md:text-xs text-zinc-400 font-bold uppercase tracking-wider mb-2">
              Wybierz formułę:
            </p>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {BALM_VARIANTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setVariant(item)}
                  className={`p-1.5 sm:p-2 rounded-lg border text-left transition-all relative overflow-hidden ${
                    variant.id === item.id 
                      ? 'bg-white text-zinc-950 border-white shadow-sm' 
                      : 'bg-zinc-950/50 text-zinc-400 border-white/5 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-[11px] sm:text-xs leading-tight truncate">
                    {item.badge}
                  </div>
                  <span className={`text-[9px] block truncate mt-0.5 ${variant.id === item.id ? 'text-zinc-600' : 'text-zinc-500'}`}>
                    {item.highlight.replace('z ', '').replace('z ', '').replace('Ekstraktem', 'Ekstrakt')}
                  </span>
                  {variant.id === item.id && (
                    <div className="absolute top-0 right-0 w-1 sm:w-1.5 h-full bg-gradient-to-b from-red-500 to-orange-500"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Блок цены и покупки */}
          <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 mb-4">
            <div className="flex items-center justify-between sm:justify-start gap-3 px-3 py-2 bg-zinc-900 rounded-xl border border-white/5">
              <div>
                <div className="text-[10px] text-zinc-500 font-medium leading-none">Cena promocyjna</div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">33,91 zł</span>
                  <span className="text-xs text-zinc-500 line-through">55 zł</span>
                </div>
              </div>
              <span className={`px-1.5 py-0.5 bg-gradient-to-r ${variant.btnGradient} text-white text-[10px] font-black rounded`}>
                -38%
              </span>
            </div>

            {/* Выбор количества + Кнопка */}
            <div className="flex items-center gap-2 flex-1">
              <div className="flex items-center justify-between bg-zinc-900 rounded-xl p-1 border border-white/10 h-11 w-24 shrink-0">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 h-full rounded-lg hover:bg-zinc-800 text-zinc-300 font-bold transition">−</button>
                <span className="text-white font-bold text-sm">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-7 h-full rounded-lg hover:bg-zinc-800 text-zinc-300 font-bold transition">+</button>
              </div>

              <form action="/api/checkout_sessions" method="POST" className="flex-1 h-11">
                <input type="hidden" name="quantity" value={quantity} />
                <input type="hidden" name="variantId" value={variant.id} />
                <button 
                  type="submit" 
                  className={`w-full h-full rounded-xl bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-sm sm:text-base shadow-md hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1`}
                >
                  <span>Kup teraz (50g)</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </form>
            </div>
          </div>

          {/* Описание уводим вниз на мобилках, чтобы поднять кнопку */}
          <p className="text-xs sm:text-sm md:text-lg text-zinc-300 leading-relaxed order-last md:order-none mt-2 md:mt-0">
            {variant.desc}
          </p>

          {/* Гарантии */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-[11px] text-zinc-500 border-t border-white/5 pt-3 w-full order-last">
            <span className="flex items-center gap-1"><span className="text-emerald-500">✔</span> Bezpieczna płatność</span>
            <span className="flex items-center gap-1"><span className="text-emerald-500">✔</span> Szybka wysyłka</span>
            <span className="flex items-center gap-1"><span className="text-emerald-500">✔</span> Słoiczek premium</span>
          </div>

        </div>

        {/* ПРАВАЯ КОЛОНКА: Desktop */}
        <div className="lg:col-span-5 hidden lg:block relative">
          <div className={`absolute inset-0 bg-gradient-to-br ${variant.gradient} blur-[100px] opacity-20 rounded-full transition-colors duration-700`}></div>
          <div className="relative bg-zinc-900/40 p-6 rounded-[2.5rem] border border-white/10 backdrop-blur-md shadow-2xl">
            <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] text-zinc-300 uppercase tracking-widest font-bold">
              Pojemność: 50g
            </div>
            <img 
              src={variant.image} 
              alt={variant.title} 
              className="w-full rounded-2xl shadow-2xl cursor-pointer hover:scale-[1.02] transition-transform duration-500 object-cover" 
              onClick={() => setIsImageOpen(true)} 
            />
            <div className="mt-4 p-3.5 bg-white/5 rounded-xl border border-white/5">
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                „Sekretna receptura mnichów buddyjskich połączona z najsilniejszymi naturalnymi ekstraktami przeciwzapalnymi Azji Południowo-Wschodniej.”
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// === J-BEAUTY: ИНТЕРАКТИВНЫЙ СЕЛЕКТОР СИМПТОМОВ ===
function SmartSelector({ selectedSymptom, onSelectSymptom, variants, activeVariant, setVariant }: any) {
  return (
    <section className="py-8 md:py-12 bg-zinc-900 border-b border-white/5 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-[11px] font-bold text-red-500 uppercase tracking-widest block mb-1">Inteligentne dopasowanie</span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Który obszar ciała potrzebuje ratunku?</h2>
          </div>
          <p className="text-xs text-zinc-400 max-w-xs hidden md:block">Wybierz objaw, aby przefiltrować tradycyjne formuły dobrane do Twojej dolegliwości.</p>
        </div>

        {/* ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ ДЛЯ КНОПОК (Решение проблемы с 1 рядом) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {SYMPTOM_FILTERS.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectSymptom(s.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                selectedSymptom === s.id 
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20 md:scale-105' 
                  : 'bg-zinc-950 text-zinc-400 border border-white/5 hover:bg-zinc-800 hover:text-zinc-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Список отфильтрованных вариантов */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {variants.map((v: any) => (
            <div 
              key={v.id} 
              onClick={() => setVariant(v)}
              className={`p-3 sm:p-4 rounded-xl border transition-all cursor-pointer flex gap-3 items-center relative overflow-hidden ${
                activeVariant.id === v.id 
                  ? 'bg-zinc-800/80 border-red-500/50 shadow-md' 
                  : 'bg-zinc-950/40 border-white/5 hover:bg-zinc-800/40'
              }`}
            >
              {activeVariant.id === v.id && (
                <div className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </div>
              )}
              <img src={v.image} alt={v.title} className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0 border border-white/10" />
              <div className="min-w-0 flex-1">
                <span className="text-[9px] text-zinc-500 block uppercase font-mono truncate">{v.badge}</span>
                <h4 className="font-bold text-xs sm:text-sm text-white mt-0.5 truncate">{v.title}</h4>
                <p className={`text-[11px] sm:text-xs font-medium truncate bg-clip-text text-transparent bg-gradient-to-r ${v.gradient}`}>
                  {v.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// === ОСТАЛЬНЫЕ СЕКЦИИ (Без изменений структуры, только косметика) ===
function ScienceSection({ variant }: any) {
  return (
    <section className="py-12 md:py-16 bg-zinc-950 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">[ Mechanizm działania ]</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Głęboka penetracja tkankowa</h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
              Aromaterapeutyczne i fizyczne właściwości składników celują bezpośrednio w receptory czuciowe, blokując transmisję impulsów bólowych do układu nerwowego.
            </p>
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/5 relative">
              <div className="absolute top-0 left-4 transform -translate-y-1/2 bg-red-600 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded text-white">
                Aktywny Wyciąg
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 font-medium leading-relaxed mt-1">
                {variant.science}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-base">🌿</span>
                <h5 className="font-bold text-[11px] text-white uppercase tracking-wide">Ponad 100 dzikich ziół</h5>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Ręcznie zbierane w ekologicznie czystych prowincjach Tajlandii. Wyciągi bogate w naturalne antyoksydanty i salicylany.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-base">🥥</span>
                <h5 className="font-bold text-[11px] text-white uppercase tracking-wide">Czysty olej kokosowy</h5>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Pełni rolę naturalnego nośnika lipidowego. Zapobiega podrażnieniom naskórka i ułatwia masaż powięziowy.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-base">❄️</span>
                <h5 className="font-bold text-[11px] text-white uppercase tracking-wide">Mentol & Kamfora</h5>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Błyskawiczne znieczulenie sensoryczne. Powodują przyjemne uczucie mrowienia, rozluźniając spięte włókna mięśniowe.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-base">🔬</span>
                <h5 className="font-bold text-[11px] text-white uppercase tracking-wide">Brak chemicznych wypełniaczy</h5>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                W 100% naturalny skład. Bez parabenów, sztucznych barwników i sterydów. Bezpieczny dla regularnego stosowania.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: "⚡", t: "Błyskawiczne działanie", d: "Ulga odczuwalna już po 3 minutach od wtarcia w bolące miejsce." },
    { icon: "🛡️", t: "Regeneracja stawów", d: "Zmniejsza sztywność poranną i wspiera odbudowę prawidłowej ruchomości." },
    { icon: "🔥", t: "Głębokie przekrwienie", d: "Silny efekt termiczny poprawia mikrokrążenie i dotlenienie spiętych tkanek." },
    { icon: "🎒", t: "Wydajność na miesiące", d: "Skoncentrowana tekstura sprawia, że słoiczek 50g wystarcza na bardzo długo." },
    { icon: "💆", t: "Efekt spa w domu", d: "Głęboki, ziołowy aromat działa relaksująco na układ nerwowy i ułatwia zasypianie." },
    { icon: "🏆", t: "Gwarancja oryginału", d: "Importujemy bezpośrednio od certyfikowanych producentów z Bangkoku." },
  ];

  return (
    <section className="py-12 md:py-16 bg-zinc-900/40 border-t border-b border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-white">Dlaczego tradycyjny balsam nie ma sobie równych?</h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">Przewaga naturalnej synergii ziół nad syntetycznymi maściami</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((x, i) => (
            <div key={i} className="p-4 sm:p-6 rounded-xl bg-zinc-950 border border-white/5">
              <div className="text-xl sm:text-2xl mb-2">{x.icon}</div>
              <h3 className="font-bold text-xs sm:text-sm text-white mb-1">{x.t}</h3>
              <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationRitual() {
  return (
    <section className="py-12 md:py-16 bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Rytuał aplikacji</span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Jak osiągnąć maksymalną skuteczność?</h2>
          <p className="text-xs text-zinc-400 mt-1">Stosuj technikę 3 kroków aktywacji składników</p>
        </div>
        <div className="relative border-l border-zinc-800 ml-3 md:ml-28 space-y-6 pb-2">
          <div className="relative pl-6 sm:pl-8">
            <div className="absolute -left-[13px] sm:-left-[17px] top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-zinc-900 border-2 border-red-500 text-white flex items-center justify-center font-bold text-xs">
              1
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono text-red-400 uppercase block mb-0.5">Krok 1: Rozgrzanie</span>
            <h3 className="font-bold text-xs sm:text-sm text-white">Pobierz i aktywuj w dłoniach</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-relaxed">
              Weź niewielką ilość balsamu i potrzyj ją przez 3 sekundy opuszkami palców. Ciepło ciała uwalnia lotne olejki eteryczne.
            </p>
          </div>
          <div className="relative pl-6 sm:pl-8">
            <div className="absolute -left-[13px] sm:-left-[17px] top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-zinc-900 border-2 border-red-500 text-white flex items-center justify-center font-bold text-xs">
              2
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono text-red-400 uppercase block mb-0.5">Krok 2: Masaż</span>
            <h3 className="font-bold text-xs sm:text-sm text-white">Wcieraj kolistymi ruchami</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-relaxed">
              Aplikuj bezpośrednio na źródło bólu. Wcieraj intensywnie przez min. 60 sekund, aż poczujesz głębokie ciepło lub chłód.
            </p>
          </div>
          <div className="relative pl-6 sm:pl-8">
            <div className="absolute -left-[13px] sm:-left-[17px] top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-zinc-900 border-2 border-red-500 text-white flex items-center justify-center font-bold text-xs">
              3
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono text-red-400 uppercase block mb-0.5">Krok 3: Ochrona</span>
            <h3 className="font-bold text-xs sm:text-sm text-white">Zabezpiecz miejsce bólu</h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-relaxed">
              Dla podwojenia efektu leczniczego, przykryj posmarowany obszar suchym, ciepłym materiałem na 20 minut.
            </p>
          </div>
        </div>
        <div className="mt-6 p-3 sm:p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex gap-2 sm:gap-3 items-start">
          <span className="text-amber-500 shrink-0 text-xs sm:text-base">⚠️</span>
          <p className="text-[10px] sm:text-[11px] text-zinc-400 leading-relaxed">
            <strong className="text-amber-400">Środki ostrożności:</strong> Omijaj okolice oczu i otwarte rany. Produkt wyłącznie do użytku zewnętrznego. Trzymać z dala od dzieci poniżej 8 roku życia.
          </p>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="py-10 md:py-12 bg-zinc-900 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-zinc-950 p-3 sm:p-4 rounded-xl border border-white/5 mb-6 w-full max-w-xl text-left mx-auto">
          <img src="/assets/images/balsamdladuszy.jpeg" alt="TikTok" className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-red-500 shrink-0" />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1 text-[11px] text-red-400 font-bold">
              <span>🎵</span> Bestseller na TikToku
            </div>
            <p className="text-xs sm:text-sm font-bold text-white mt-0.5">Wspieraj profil @balsamdladuszy</p>
          </div>
          <a 
            href="https://www.tiktok.com/@balsamdladuszy" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[11px] font-bold transition shrink-0"
          >
            Zobacz TikTok
          </a>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 text-left">
          <div className="p-3 bg-zinc-950/50 rounded-xl border border-white/5">
            <div className="flex text-amber-400 text-[10px] mb-1">★★★★★</div>
            <p className="text-[11px] text-zinc-300 italic">„Balsam z jadem skorpiona uratował mój odcinek lędźwiowy. Ból ustał całkowicie po dwóch dniach.”</p>
            <span className="block text-[9px] text-zinc-500 mt-1.5 font-medium">— Marek, 52 lata</span>
          </div>
          <div className="p-3 bg-zinc-950/50 rounded-xl border border-white/5">
            <div className="flex text-amber-400 text-[10px] mb-1">★★★★★</div>
            <p className="text-[11px] text-zinc-300 italic">„Kupiłam wersję z kobrą dla męża. Żadne apteczne żele nie dawały takiego uczucia rozluźnienia.”</p>
            <span className="block text-[9px] text-zinc-500 mt-1.5 font-medium">— Anna S.</span>
          </div>
          <div className="p-3 bg-zinc-950/50 rounded-xl border border-white/5">
            <div className="flex text-amber-400 text-[10px] mb-1">★★★★★</div>
            <p className="text-[11px] text-zinc-300 italic">„Klasyczny tygrysi zawsze mam w plecaku. Na migreny wcieram w skronie – momentalnie stawia na nogi.”</p>
            <span className="block text-[9px] text-zinc-500 mt-1.5 font-medium">— Karolina, Trenerka</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA({ quantity, setQuantity, variant }: any) {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden bg-zinc-950 border-t border-white/5 text-center">
      <div className={`absolute inset-0 bg-gradient-to-t ${variant.bgGradient} opacity-30 transition-colors duration-700`}></div>
      <div className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6">
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">Gwarancja ulgi</span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white tracking-tight">Gotowy na życie bez bólu?</h2>
        <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-lg mx-auto">
          Wybierz oryginalny produkt z Tajlandii. Wyślemy go w ciągu 24 godzin.
        </p>
        <div className="mt-6 p-3 sm:p-4 rounded-xl bg-zinc-900/80 backdrop-blur-sm border border-white/10 max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3 text-left">
            <div>
              <span className="text-[11px] text-zinc-400 block">Wybrany wariant:</span>
              <strong className="text-xs sm:text-sm text-white block">{variant.badge}</strong>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-zinc-400 block">Łącznie:</span>
              <strong className="text-sm sm:text-base text-red-500 font-bold">{(33.91 * quantity).toFixed(2)} zł</strong>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center justify-between bg-zinc-950 rounded-lg p-1 border border-white/5 h-11 w-24 shrink-0">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-7 h-full rounded hover:bg-zinc-900 text-zinc-400 font-bold transition">−</button>
              <span className="text-white font-bold text-xs sm:text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-7 h-full rounded hover:bg-zinc-900 text-zinc-400 font-bold transition">+</button>
            </div>
            <form action="/api/checkout_sessions" method="POST" className="flex-1">
              <input type="hidden" name="quantity" value={quantity} />
              <input type="hidden" name="variantId" value={variant.id} />
              <button 
                type="submit" 
                className={`w-full h-11 rounded-lg bg-gradient-to-r ${variant.btnGradient} text-white font-bold text-xs sm:text-sm shadow-md hover:opacity-95 active:scale-95 transition-all`}
              >
                Zamów ({quantity} × 50g)
              </button>
            </form>
          </div>
          <p className="text-[9px] text-zinc-500 text-center">
            🔒 Szyfrowane SSL • Blik / Karta / Przelewy24
          </p>
        </div>
      </div>
    </section>
  );
}