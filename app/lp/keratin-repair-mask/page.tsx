'use client';

interface ProductProps {
  quantity: number;
  setQuantity: (quantity: number) => void;
  price: number;
}

import { useState, useEffect } from 'react';

// Хотспоты для макро-инфографики продукта
const PRODUCT_HOTSPOTS = [
  { id: 'keratin', top: '30%', left: '25%', title: 'Mikro-Keratyna', desc: 'Inteligentnie wykrywa ubytki w strukturze i wypełnia je, działając jak cement rekonstrukcyjny.' },
  { id: 'hyaluron', top: '45%', left: '75%', title: 'Kwas Hialuronowy', desc: 'Działa jak gąbka molekularna, wiążąc 1000x więcej wody wewnątrz rdzenia włosa.' },
  { id: 'ph', top: '70%', left: '35%', title: 'Stabilne pH 4.5 – 5.5', desc: 'Kwaśny odczyn domyka rozchylone łuski włosa, blokując wilgoć i tworząc efekt tafli.' }
];

export default function LandingPage() {
  const [quantity, setQuantity] = useState(1);
  const price = 61.00; 

  return (
    <main className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-pink-200 overflow-x-hidden">
      <StickyHeader />
      <Hero quantity={quantity} setQuantity={setQuantity} price={price} />
      <Marquee />
      <BeforeAfter />
      <VideoSection />
      <IngredientsFocus />
      <Benefits />
      <HowToUse />
      <CTA quantity={quantity} setQuantity={setQuantity} price={price} />
    </main>
  );
}

// ==========================================
// 1. STICKY HEADER
// ==========================================
function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex justify-between items-center">
        <div className="font-extrabold text-xl md:text-2xl tracking-tight text-zinc-800">
          NATRA<span className="text-pink-600">THAI</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-bold text-zinc-600">
          <a href="#benefits" className="hover:text-pink-600 transition">Korzyści</a>
          <a href="#how-to-use" className="hover:text-pink-600 transition">Jak stosować</a>
          <a href="#video" className="hover:text-pink-600 transition">Obejrzyj wideo</a>
        </nav>
        <div className="hidden md:block w-[88px]"></div>
      </div>
    </header>
  );
}

// ==========================================
// 2. HERO SECTION (Интерактивная макро-графика + Оптимизация под Above the Fold)
// ==========================================
function Hero({ quantity, setQuantity, price }: ProductProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<any | null>(null);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 pt-16 pb-12 md:pt-32 md:pb-24 border-b border-pink-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Компактная плашка TikTok */}
        <div className="w-full max-w-xl mb-4 md:mb-8">
          <div className="p-2.5 md:p-3.5 rounded-2xl bg-white/70 backdrop-blur-lg border border-pink-100 shadow-sm">
            <a href="https://www.tiktok.com/@balsamdladuszy" target="_blank" rel="noopener noreferrer" className="flex flex-row items-center gap-3 hover:opacity-80 transition group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-pink-400 shadow-sm shrink-0 overflow-hidden bg-zinc-200">
                <img src="/assets/images/balsamdladuszy.jpeg" alt="TikTok" className="w-full h-full object-cover" />
              </div>
              <div className="text-left truncate">
                <p className="text-zinc-900 text-xs md:text-sm font-bold flex items-center gap-1.5 mb-0.5">
                  💝 Wspieraj nasz TikTok!
                </p>
                <p className="text-zinc-600 text-[11px] md:text-xs">
                  Kupując, pomagasz tworzyć content: <span className="text-pink-600 font-black">@balsamdladuszy</span>
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* ЛЕВАЯ КОЛОНКА: Оффер и блок немедленной покупки */}
          <div className="lg:col-span-7 flex flex-col items-start w-full">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="inline-block text-[10px] md:text-xs font-bold tracking-widest uppercase bg-pink-100 text-pink-700 px-3 py-1 rounded-full border border-pink-200">
                Tajska Pielęgnacja Premium
              </span>
              <span className="inline-block text-[10px] md:text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200">
                W magazynie (Dostawa 24h)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-zinc-900">
              Regenerująca <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                Maska Keratynowa
              </span>
            </h1>

            {/* ИНТЕРАКТИВНЫЙ МОБИЛЬНЫЙ РЕНДЕР (Картинка с хотспотами в зоне видимости первого экрана) */}
            <div className="block lg:hidden w-full max-w-[280px] sm:max-w-xs mx-auto mt-4 mb-2 relative bg-white rounded-3xl p-3 border border-pink-100 shadow-md">
              <img
                src="https://static.wixstatic.com/media/c2c919_3b317899a12a41d7a68eaa8de16fe7c6~mv2.jpg/v1/fill/w_1730,h_1730,q_90,enc_avif,quality_auto/c2c919_3b317899a12a41d7a68eaa8de16fe7c6~mv2.jpg"
                alt="Maska Lolane"
                className="w-full rounded-2xl object-cover aspect-square select-none"
              />
              
              {/* Хотспоты на мобильном */}
              {PRODUCT_HOTSPOTS.map((pt) => {
                const isActive = selectedHotspot?.id === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedHotspot(isActive ? null : pt)}
                    className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center focus:outline-none"
                    style={{ top: pt.top, left: pt.left }}
                  >
                    <span className="absolute inset-0 rounded-full bg-pink-500 animate-ping opacity-40"></span>
                    <span className={`w-3.5 h-3.5 rounded-full border-2 transition-transform shadow ${isActive ? 'bg-white border-pink-600 scale-110' : 'bg-pink-600 border-white'}`} />
                  </button>
                );
              })}

              {/* Модальная инфо-карточка хотспота */}
              {selectedHotspot && (
                <div className="absolute inset-x-2 bottom-2 z-30 p-2.5 rounded-xl bg-zinc-950/95 backdrop-blur-md border border-white/10 text-left animate-[fadeIn_0.2s_ease-out]">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-pink-400">Analiza Strukturalna</span>
                    <button type="button" onClick={() => setSelectedHotspot(null)} className="text-zinc-500 hover:text-white text-xs font-bold px-1">×</button>
                  </div>
                  <strong className="text-xs text-white block font-bold">{selectedHotspot.title}</strong>
                  <p className="text-[10px] text-zinc-300 leading-tight mt-0.5">{selectedHotspot.desc}</p>
                </div>
              )}
            </div>

            <p className="mt-3 text-xs sm:text-base text-zinc-600 max-w-md leading-relaxed font-medium">
              Intensywna rekonstrukcja dla suchych, zniszczonych włosów. Gładkie, lśniące i głęboko nawilżone pasma już po pierwszym użyciu.
            </p>

            {/* КОНВЕРСИОННЫЙ БЛОК: Сцепка счетчика и кнопки в одну линию */}
            <div className="mt-4 md:mt-6 flex flex-row gap-2 w-full sm:w-auto items-center border-t border-pink-100 pt-4 sm:border-0 sm:pt-0">
              
              {/* Компактный счетчик */}
              <div className="flex items-center bg-white rounded-xl p-1 border border-zinc-200 shadow-sm shrink-0 h-12">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-full rounded-lg bg-zinc-50 hover:bg-zinc-100 text-zinc-600 font-bold text-sm transition flex items-center justify-center shadow-inner">−</button>
                <span className="w-7 text-center text-zinc-900 font-bold text-sm sm:text-base">{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)} className="w-8 h-full rounded-lg bg-pink-50 hover:bg-pink-100 text-pink-600 font-bold text-sm transition flex items-center justify-center shadow-inner">+</button>
              </div>

              {/* Форма заказа с мгновенным рассчетом */}
              <form action="/api/checkout_sessions" method="POST" className="flex-1 sm:w-64 h-12">
                <input type="hidden" name="quantity" value={quantity} />
                <button type="submit" className="w-full h-full px-4 rounded-xl bg-pink-600 text-white font-bold text-xs sm:text-sm tracking-wide uppercase shadow-lg shadow-pink-200/50 hover:bg-pink-700 active:scale-95 transition-all flex items-center justify-center gap-1.5">
                  <span>Kup teraz</span>
                  <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0">{(price * quantity).toFixed(2).replace('.', ',')} zł</span>
                </button>
              </form>
            </div>
            
            {/* Метрики доверия */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-medium justify-center sm:justify-start">
              <span className="flex items-center gap-1 bg-yellow-50 text-yellow-800 px-2.5 py-1 rounded-full font-bold border border-yellow-100 shadow-sm">
                ★ 4.9 <span className="font-normal text-zinc-400 text-[10px] ml-0.5">(284 opinii)</span>
              </span>
              <span className="bg-zinc-100 px-2.5 py-1 rounded-full">Słoiczek 200g</span>
              <span className="bg-zinc-100 px-2.5 py-1 rounded-full">pH 4.5 – 5.5</span>
            </div>
          </div>

          {/* ИNТЕРАКТИВНЫЙ ДЕСКТОПНЫЙ РЕНДЕР (Правая колонка) */}
          <div className="hidden lg:block lg:col-span-5 relative w-full max-w-sm mx-auto ml-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-300 to-purple-300 blur-[60px] opacity-40 rounded-full scale-105"></div>
            
            <div className="relative bg-white p-4 rounded-[2rem] border border-white/60 shadow-xl overflow-hidden group">
              <span className="absolute top-3 right-4 z-20 bg-zinc-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[9px] font-mono text-zinc-300 tracking-wider uppercase">
                Step 2: Treat
              </span>
              
              <img
                src="https://static.wixstatic.com/media/c2c919_3b317899a12a41d7a68eaa8de16fe7c6~mv2.jpg/v1/fill/w_1730,h_1730,q_90,enc_avif,quality_auto/c2c919_3b317899a12a41d7a68eaa8de16fe7c6~mv2.jpg"
                alt="Maska Lolane"
                className="w-full rounded-xl object-cover aspect-square group-hover:scale-[1.01] transition-transform duration-500 select-none"
              />

              {/* Хотспоты на десктопе */}
              {PRODUCT_HOTSPOTS.map((pt) => {
                const isActive = selectedHotspot?.id === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedHotspot(isActive ? null : pt)}
                    className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center focus:outline-none"
                    style={{ top: pt.top, left: pt.left }}
                  >
                    <span className="absolute inset-0 rounded-full bg-pink-500 animate-ping opacity-30"></span>
                    <span className={`w-4 h-4 rounded-full border-2 transition-transform duration-200 shadow ${isActive ? 'bg-white border-pink-600 scale-125 shadow-lg' : 'bg-pink-600 border-white hover:scale-110'}`} />
                  </button>
                );
              })}

              {/* Настольный вид описания точки */}
              {selectedHotspot && (
                <div className="absolute inset-x-4 bottom-4 z-30 p-3 rounded-xl bg-zinc-950/95 backdrop-blur-sm border border-white/10 text-left shadow-2xl animate-[fadeIn_0.2s_ease-out]">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-pink-400">Specyfikacja Aktywna</span>
                    <button type="button" onClick={() => setSelectedHotspot(null)} className="text-zinc-500 hover:text-white text-xs font-bold px-1">×</button>
                  </div>
                  <strong className="text-xs text-white block font-bold">{selectedHotspot.title}</strong>
                  <p className="text-[11px] text-zinc-300 leading-normal mt-0.5">{selectedHotspot.desc}</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ==========================================
// 3. MARQUEE SECTION
// ==========================================
function Marquee() {
  return (
    <div className="bg-zinc-900 py-3.5 overflow-hidden flex whitespace-nowrap relative">
      <div className="animate-[marquee_35s_linear_infinite] flex gap-8 items-center text-pink-300 font-bold text-xs tracking-widest uppercase">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>✧ 100% Oryginalne Kosmetyki z Tajlandii</span>
            <span>✧ Lustrzany blask taflі</span>
            <span>✧ Głęboka odbudowa lipidowa</span>
            <span>✧ Rekonstrukcja keratynowa</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 4. BEFORE / AFTER (Интерактивная визуализация)
// ==========================================
function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden border-b border-zinc-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">[ Rezultaty Kliniczne ]</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-900 mb-3">Zobacz Różnicę</h2>
        <p className="text-sm md:text-base text-zinc-600 mb-10 max-w-md mx-auto">Efekt domowej laminacji i domknięcia łusek strukturalnych już после 1. użycia.</p>
        
        <div className="relative w-full max-w-2xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-xl bg-zinc-100 group border border-zinc-200">
          <img src="/assets/images/after1.png" alt="Po zabiegu" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
          
          <img 
            src="/assets/images/before.png" 
            alt="Przed zabiegiem" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          />

          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_8px_rgba(0,0,0,0.3)]"
            style={{ left: `calc(${sliderPosition}% - 2px)` }}
          >
            <div className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center border border-zinc-200">
              <span className="text-pink-600 text-xs font-bold">↔</span>
            </div>
          </div>

          <input 
            type="range" min="0" max="100" value={sliderPosition} 
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          />

          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full text-xs font-medium pointer-events-none">Przed</div>
          <div className="absolute top-3 right-3 bg-pink-600/90 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full text-xs font-medium pointer-events-none">Po (Efekt Tafli)</div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 5. VIDEO SECTION (UGC & Social Proof)
// ==========================================
function VideoSection() {
  return (
    <section id="video" className="py-16 md:py-24 bg-zinc-50 border-b border-zinc-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 grid md:grid-cols-12 gap-10 items-center">
        
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[240px] sm:max-w-[260px] aspect-[9/16] bg-zinc-900 rounded-[2.5rem] border-[8px] border-zinc-900 shadow-2xl overflow-hidden ring-4 ring-pink-100">
            <div className="absolute top-0 inset-x-0 h-4 flex justify-center z-20">
              <div className="w-20 h-4 bg-zinc-900 rounded-b-lg"></div>
            </div>
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-85">
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-3 left-3 right-12 text-white z-10 text-left">
              <p className="font-bold text-xs">@balsamdladuszy</p>
              <p className="text-[10px] mt-0.5 opacity-90 leading-tight">Sekret ekspresowej regeneracji z Azji 🌸 ✨ #haircare</p>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-7 text-center md:text-left">
          <span className="text-[10px] font-mono text-pink-600 uppercase tracking-widest block mb-1">[ Prezentacja Organiczna ]</span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-900 mb-4">Zobacz w akcji</h2>
          <p className="text-xs sm:text-base text-zinc-600 mb-6 leading-relaxed font-medium">
            Tajskie formuły premium charakteryzują się natychмиastowym działнием okluzyjnym. Gęsta konsystencja maski otula łodygę włosa, tworząc niewidzialny film lipidowy, który chroni pasma przed uszkodzeniami termicznymi и rozdwajaniem.
          </p>
          <a href="https://www.tiktok.com/@balsamdladuszy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-pink-600 hover:text-pink-700 transition text-sm">
            Zaobserwuj nas na TikToku <span className="text-base">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

// ==========================================
// 6. INGREDIENTS FOCUS (Clinical Transparency)
// ==========================================
function IngredientsFocus() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-zinc-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">[ Aktywne Kompleksy ]</span>
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 mb-3">Sekret lustrzanego blasku</h2>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Naukowe podejście к odbudowie struktur keratynowych bez obciążania delikatnych pasm u nasady.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          
          {/* Ингредиент 1 */}
          <div className="relative rounded-2xl bg-zinc-50 p-6 border border-zinc-100 flex flex-col justify-between overflow-hidden group">
            <div className="mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-4 text-xl border border-amber-200">✨</div>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-1.5">Aktywna Keratyna Bio-Mimetyczna</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Podstawowy element budulcowy łodygi włosa. Inteligentnie namierza ubytki strukturalne w korze, wbudowuje się w nie и <strong className="text-zinc-900 font-semibold">uszczelnia zniszczone mostki dwusiarczkowe</strong> po inwazyjnych zabiegach chemicznych.
              </p>
            </div>
            <div className="w-full h-36 rounded-xl overflow-hidden mt-2 relative">
              <img src="/assets/images/keratin.png" alt="Keratyna" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

          {/* Ингредиент 2 */}
          <div className="relative rounded-2xl bg-zinc-50 p-6 border border-zinc-100 flex flex-col justify-between overflow-hidden group">
            <div className="mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-xl border border-blue-200">💧</div>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-1.5">Kwas Hialuronowy Nisko-Cząsteczkowy</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Hydro-regulator nowej generacji. Blokuje utratę wilgoci (TEWL), nawadniając przesuszoną strukturę rdzenia. Transformuje szorstkie, matowe и puszące się włosy w <strong className="text-zinc-900 font-semibold">elastyczną, miękką taflę</strong> o zredukowanej porowatości.
              </p>
            </div>
            <div className="w-full h-36 rounded-xl overflow-hidden mt-2 relative">
              <img src="/images/hyaluron.jpg" alt="Kwas hialuronowy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// ==========================================
// 7. BENEFITS SECTION
// ==========================================
function Benefits() {
  const items = [
    { t: "Głębokie Nawilżenie", d: "Kwas hialuronowy wiąże cząsteczki wody wewnątrz kory włosa.", icon: "💧" },
    { t: "Odbudowa Struktury", d: "Uzupełnia keratynę, eliminując kruchość и łamliwość końcówek.", icon: "✨" },
    { t: "Domykanie Łusek", d: "Kwaśne pH wygładza łodygę, nadając idealny blask tafli.", icon: "🌟" },
    { t: "Ochrona Termiczna", d: "Tworzy filtr ochronny przed gorącym powietrzem suszarki.", icon: "💆‍♀️" },
  ];

  return (
    <section id="benefits" className="py-16 bg-white border-b border-zinc-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-black text-center text-zinc-900 mb-10">
          Rezultaty potwierdzone trichologicznie
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((x, i) => (
            <div key={i} className="flex flex-row sm:flex-col items-start p-5 rounded-2xl bg-zinc-50 border border-zinc-100 gap-3.5 sm:gap-0">
              <div className="text-xl bg-white w-10 h-10 flex items-center justify-center rounded-xl shadow-sm border border-zinc-100 shrink-0 sm:mb-3">
                {x.icon}
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-zinc-900 text-left">{x.t}</h3>
                <p className="text-[11px] sm:text-xs text-zinc-600 mt-1 text-left leading-relaxed">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 8. HOW TO USE (Layered Care Ritual)
// ==========================================
function HowToUse() {
  return (
    <section id="how-to-use" className="py-16 bg-pink-50/50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">[ Protokół Pielęgnacyjny ]</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Zasada Trójfazowej Aktywacji</h2>
        </div>
        
        <div className="space-y-3">
          {[
            { step: 1, t: "Oczyszczenie pasm", d: "Umyj włosy szamponem oczyszczającym, aby otworzyć łuski strukturalne." },
            { step: 2, t: "Aplikacja i kompres (Treat)", d: "Rozprowadź porcję maski równomiernie na wilgotnych pasmach, omijając nasadę skóry głowy." },
            { step: 3, t: "Emulgowanie и spłukanie", d: "Pozostaw formułę na 3-5 minut под wpływem ciepła, a następnie dokładnie zmyj letnią wodą." }
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-center p-4 rounded-xl bg-white border border-pink-100/60 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center font-bold text-sm shrink-0 border border-pink-200">
                0{item.step}
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm sm:text-base text-zinc-900">{item.t}</h4>
                <p className="text-zinc-600 text-xs mt-0.5">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 9. FINAL CTA & RISK REVERSAL
// ==========================================
function CTA({ quantity, setQuantity, price }: ProductProps) {
  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-[2rem] py-10 px-5 sm:px-10 text-center shadow-2xl relative overflow-hidden flex flex-col items-center border border-zinc-800">
          
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-pink-600 opacity-15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 bg-purple-600 opacity-15 rounded-full blur-3xl" />

          <div className="text-yellow-400 mb-2.5 text-sm font-bold tracking-widest">
            ★★★★★
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
            Zregeneruj swoje włosy już dziś
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            Dołącz do grona świadomych kobiet dbających o strukturę włosa. Efekt domowej laminacji gwarantowany od 1. użycia.
          </p>

          {/* Финальная кнопка */}
          <form action="/api/checkout_sessions" method="POST" className="mt-6 w-full max-w-xs relative z-20">
            <input type="hidden" name="quantity" value={quantity} />
            <button type="submit" className="w-full py-3.5 rounded-xl bg-pink-600 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-pink-600/20 hover:bg-pink-500 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              <span>Zamawiam Maseczkę — {(price * quantity).toFixed(2).replace('.', ',')} zł</span>
            </button>
          </form>

          {/* Элементы снятия рисков */}
          <div className="mt-8 grid grid-cols-3 gap-2 w-full border-t border-zinc-800 pt-6 text-[10px] sm:text-xs text-zinc-500 font-medium font-mono">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1">
              <span>🛡️ Secure SSL</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1">
              <span>🇹🇭 100% Import</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1">
              <span>📦 Nadanie 24h</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}