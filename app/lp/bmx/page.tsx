'use client';

import { useState, useEffect } from 'react';

// === МАССИВ ВАРИАНТОВ BMX (Сокращен до 3 для мобильной оптимизации) ===
const BMX_VARIANTS = [
  {
    id: 'black',
    badge: '⚫ Stealth Black',
    tag: 'Pro Park Edition',
    title: 'FINGER BMX',
    highlight: 'BLACK EDITION',
    activeBorder: 'border-black',
    price: 30.00,
    comparePrice: 37.00,
    desc: 'Next-level finger BMX designed by riders, for riders. Featuring a bearing headset for ultra-smooth spin and control. Slight play (~1 mm) is part of the design and does not affect performance.',
    scienceSub: 'Chromoly Steel',
    sensoryText: 'Matte finish with high-grip pedals. Perfectly balanced for complex tailwhips and barspins.',
    image: 'https://tailwhip.pro/cdn/shop/files/4AAE3CCF-E097-496E-AB25-086CBF770B6A.jpg',
  },
  {
    id: 'oilslick',
    badge: '🌈 Oil Slick',
    tag: 'Premium Finish',
    title: 'FINGER BMX',
    highlight: 'OIL SLICK',
    activeBorder: 'border-indigo-500',
    price: 35.00,
    comparePrice: 42.00,
    desc: 'Stand out at the fingerpark with the eye-catching Oil Slick edition. Same pro-level bearing headset, upgraded mesmerizing colorway.',
    scienceSub: 'Titanium Anodized',
    sensoryText: 'Smooth glossy texture that changes color depending on the lighting. Ultimate flex for your clips.',
    image: 'https://tailwhip.pro/cdn/shop/files/finger-bmx-oil-slick-4806565.jpg',
  },
  {
    id: 'red',
    badge: '🔴 OG Red',
    tag: 'Classic Street',
    title: 'FINGER BMX',
    highlight: 'CLASSIC RED',
    activeBorder: 'border-red-600',
    price: 30.00,
    comparePrice: 37.00,
    desc: 'The original street killer. Bright red frame with contrasting black tires. Built for heavy drops and fast grinds.',
    scienceSub: 'Reinforced Dropouts',
    sensoryText: 'High-gloss red paint job with standard grip tires. Feels solid and reliable on any surface.',
    image: 'https://tailwhip.pro/cdn/shop/files/ChatGPT_Image_15_2026_._19_11_39.png',
  }
];

export default function TailwhipBMXPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeVariant, setActiveVariant] = useState(BMX_VARIANTS[0]);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Подключение шрифта Unbounded для точного соответствия макету */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500;600;700&display=swap');
        .font-unbounded { font-family: 'Unbounded', sans-serif; }
      `}} />

      <main className="min-h-screen bg-[#F6F6F6] text-black font-unbounded pb-24 lg:pb-0 selection:bg-[#FFF200] selection:text-black">
        
        {/* Анонс бар */}
        <div className="bg-black text-white text-center py-2 text-xs font-medium tracking-wider uppercase">
          🔥 FREE SHIPPING OVER $45
        </div>

        {/* Хедер */}
        <header className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center border-b border-[#DFDFDF] bg-white lg:bg-transparent">
          <div className="text-xl lg:text-2xl font-bold tracking-widest">TAILWHIP</div>
          <nav className="hidden md:flex gap-8 text-sm font-medium uppercase">
            <a href="#" className="hover:text-gray-600 transition">Shop</a>
            <a href="#" className="hover:text-gray-600 transition">Shipping</a>
            <a href="#" className="hover:text-gray-600 transition">Contact</a>
          </nav>
          <div className="flex gap-4 text-lg">
            <button>🛒 (0)</button>
          </div>
        </header>

        <HeroSection 
          quantity={quantity} 
          setQuantity={setQuantity} 
          variant={activeVariant} 
          setVariant={setActiveVariant} 
        />
        <RidingExperience variant={activeVariant} />
        <EngineeringDeepDive variant={activeVariant} />
        <SocialProof />
        <ProTips />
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
    </>
  );
}

// ==========================================
// 1. HERO SECTION (Оптимизирована для мобилок)
// ==========================================
function HeroSection({ quantity, setQuantity, variant, setVariant }: any) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <section className="relative pt-4 pb-10 lg:pt-12 lg:pb-20 border-b border-[#DFDFDF] bg-white lg:bg-transparent">
      
      {/* Лайтбокс */}
      {isImageOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 transition-all" onClick={() => setIsImageOpen(false)}>
          <button className="absolute top-6 right-6 text-white/80 hover:text-white text-4xl font-light transition z-10">×</button>
          <div className="relative max-w-2xl w-full">
            <img src={variant.image} alt={variant.title} className="w-full bg-white shadow-2xl object-cover" />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* ЛЕВАЯ СТОРОНА: Медиа галерея (Только Десктоп) */}
        <div className="hidden lg:block lg:col-span-6 relative">
          <div className="sticky top-10">
            <div className="bg-white border border-[#DFDFDF] cursor-pointer group" onClick={() => setIsImageOpen(true)}>
              <img 
                src={variant.image} 
                alt={variant.title} 
                className="w-full object-cover aspect-[4/5] group-hover:opacity-95 transition-opacity duration-300" 
              />
              <div className="absolute bottom-4 right-4 bg-white border border-black p-2 text-xs font-bold shadow-sm">
                🔍 Zoom
              </div>
            </div>
            {/* Имитация миниатюр */}
            <div className="flex gap-2 mt-2">
              <img src={variant.image} className="w-16 h-16 object-cover border-2 border-black cursor-pointer" alt="thumb" />
              <div className="w-16 h-16 bg-gray-200 border border-[#DFDFDF] cursor-pointer"></div>
              <div className="w-16 h-16 bg-gray-200 border border-[#DFDFDF] cursor-pointer"></div>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ СТОРОНА: Контент и выбор */}
        <div className="lg:col-span-6 flex flex-col w-full">
          
          {/* Рейтинг */}
          <div className="flex items-center text-xs lg:text-sm gap-2 mb-2 lg:mb-4">
            <div className="text-[#fdbc00] tracking-widest text-base lg:text-lg">★★★★★</div>
            <span className="font-medium text-gray-600">5,784+ reviews</span>
          </div>

          {/* Заголовок и Цена (Сжато для мобильных в один блок) */}
          <div className="flex justify-between items-start mb-3 lg:mb-4">
            <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black leading-tight uppercase">
              {variant.title} <br className="hidden lg:block"/>
              <span className="text-gray-500 text-sm lg:text-3xl block mt-1 lg:mt-2">{variant.highlight}</span>
            </h1>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <div className="text-2xl lg:text-3xl font-bold text-[#FF4000]">${variant.price.toFixed(2)}</div>
              <div className="text-sm lg:text-xl text-[#8A8A8A] line-through">${variant.comparePrice.toFixed(2)}</div>
            </div>
          </div>

          {/* Мобильная картинка (Компактная высота для видимости без прокрутки) */}
          <div className="block lg:hidden mb-4 cursor-pointer border border-[#DFDFDF] bg-[#F6F6F6] p-1" onClick={() => setIsImageOpen(true)}>
             <img src={variant.image} alt={variant.title} className="w-full h-40 sm:h-56 object-cover" />
          </div>

          {/* ВЫБОР ЦВЕТА (Интерактивная матрица - всегда 3 в ряд) */}
          <div className="mb-4 lg:mt-6">
            <span className="hidden lg:block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">1. Select Colorway:</span>
            <div className="grid grid-cols-3 gap-2">
              {BMX_VARIANTS.map((item) => {
                const isActive = variant.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setVariant(item)}
                    className={`p-2 lg:p-3 text-center lg:text-left transition-all duration-200 border-2 flex flex-col justify-between bg-white ${
                      isActive 
                        ? `${item.activeBorder} shadow-sm` 
                        : 'border-[#DFDFDF] hover:border-gray-400'
                    }`}
                  >
                    <span className={`text-[10px] lg:text-xs font-bold block truncate w-full ${isActive ? 'text-black' : 'text-gray-600'}`}>
                      {item.badge}
                    </span>
                    <span className="hidden lg:block text-[10px] text-gray-400 mt-1 truncate w-full">
                      {item.scienceSub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ВЫБОР КОЛИЧЕСТВА И КНОПКА КУПИТЬ */}
          <div className="mb-6 lg:mt-8">
            <span className="hidden lg:block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">2. Quantity & Checkout:</span>
            
            <div className="flex gap-2 lg:gap-3 items-stretch w-full">
              {/* Селектор */}
              <div className="flex items-center bg-white border-2 border-black h-12 lg:h-14 w-24 lg:w-32 shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-1/3 h-full text-black font-bold text-lg lg:text-xl hover:bg-gray-100 transition flex items-center justify-center"
                >−</button>
                <span className="w-1/3 text-center text-black font-bold text-sm lg:text-base">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-1/3 h-full text-black font-bold text-lg lg:text-xl hover:bg-gray-100 transition flex items-center justify-center"
                >+</button>
              </div>

              {/* Кнопка */}
              <form action="/api/checkout_sessions" method="POST" className="flex-1">
                <input type="hidden" name="quantity" value={quantity} />
                <input type="hidden" name="variantId" value={variant.id} />
                <button 
                  type="submit" 
                  className="w-full h-12 lg:h-14 bg-[#FFF200] hover:bg-black text-black hover:text-white border-2 border-black font-bold text-[11px] lg:text-sm uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-1 lg:gap-2 px-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 lg:w-5 lg:h-5" viewBox="0 0 20 20" fill="none">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3" />
                    <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M14.608 12.563v5m2.5-2.5h-5" />
                  </svg>
                  <span className="truncate">Add to cart - ${(variant.price * quantity).toFixed(2)}</span>
                </button>
              </form>
            </div>
            
            <div className="mt-2 text-center text-[10px] lg:text-xs font-medium text-gray-500">
              Shipping up to 12 days
            </div>
          </div>

          {/* Второстепенный контент (Сдвинут вниз, чтобы кнопка корзины была выше) */}
          <div className="border-t border-[#DFDFDF] pt-5 lg:mt-2">
            {/* Перки */}
            <div className="text-xs lg:text-sm leading-relaxed font-medium mb-4 space-y-1">
              <p>😱 One of a kind</p>
              <p>🔥 Free Mini Backpack with your order</p>
              <p>🛡️ 30 Days Money-Back Guarantee</p>
            </div>

            {/* Описание */}
            <p className="text-xs lg:text-sm text-gray-700 leading-relaxed mb-6">
              {variant.desc}
            </p>

            {/* Accordion (About) */}
            <div className="border-y border-[#DFDFDF]">
              <details className="group">
                <summary className="flex justify-between items-center font-bold cursor-pointer list-none py-4 text-sm">
                  <span>About Product Specs</span>
                  <span className="transition group-open:rotate-180">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 5.5L7 9.5L3 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </summary>
                <div className="text-xs lg:text-sm text-gray-700 pb-5 space-y-3">
                  <p><strong>PRO Finger BMX V1 — Premium Edition</strong></p>
                  <p>Next-level finger BMX designed by riders, for riders. Featuring real metal components for ultra-smooth control.</p>
                  <p><strong>Specs:</strong><br/>– Metal alloy frame<br/>– Premium rubber tires<br/>– Real functioning pedals and chain</p>
                  <p><strong>What’s included:</strong><br/>– Deck sticker pack (ride, swap, repeat)<br/>– Signature mini backpack tool</p>
                  <p>Built for progression. Made to ride.</p>
                </div>
              </details>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ==========================================
// Остальные секции оставлены без изменений
// ==========================================
function RidingExperience({ variant }: any) {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#DFDFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold text-[#FF4000] uppercase tracking-widest block mb-2">Riding Experience</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
            Feel the street-level precision in your hands
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-[#F6F6F6] p-6 border border-[#DFDFDF]">
            <div className="text-3xl mb-3">🛹</div>
            <h3 className="text-sm font-bold text-black mb-2">Pro-Level Balance</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Perfectly weighted frame ensures realistic air-time mechanics. Whether you're doing tailwhips or manual combos, the bike stays locked to your fingers.
            </p>
          </div>
          <div className="bg-[#F6F6F6] p-6 border border-[#DFDFDF]">
            <div className="text-3xl mb-3">⚙️</div>
            <h3 className="text-sm font-bold text-black mb-2">Tactile Feedback</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {variant.sensoryText}
            </p>
          </div>
          <div className="bg-[#F6F6F6] p-6 border border-[#DFDFDF]">
            <div className="text-3xl mb-3">🌬️</div>
            <h3 className="text-sm font-bold text-black mb-2">Smooth Roll</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Premium urethane wheels provide a soft, satisfying roll on wooden parks, concrete, or your office desk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EngineeringDeepDive({ variant }: any) {
  return (
    <section className="py-12 sm:py-20 bg-[#F6F6F6] border-b border-[#DFDFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">
              // Engineering Specs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-black tracking-tight leading-tight mb-4">
              Why does hardware quality matter?
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Toy store finger bikes snap on the first drop. The Tailwhip PRO series uses real metal alloys and functional micro-components to withstand heavy sessions.
            </p>
            <div className="p-4 bg-white border border-[#DFDFDF] flex gap-4 items-center">
              <div className="w-12 h-12 bg-[#FFF200] flex items-center justify-center text-black font-bold text-lg shrink-0 border border-black">
                1:10
              </div>
              <p className="text-xs text-gray-800 leading-normal">
                Perfect <span className="font-bold text-black">1:10 scale replica</span> geometry ensures real-world physics apply to your finger tricks.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase">Frame Material</span>
              <h3 className="text-base font-bold text-black mt-3 mb-2">
                {variant.scienceSub} ({variant.highlight})
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Die-cast alloy construction prevents bending. The weight distribution gives you the momentum needed for triple tailwhips without floating away.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase">Drivetrain</span>
              <h3 className="text-base font-bold text-black mt-3 mb-2">
                Micro-Sprocket & Real Chain
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Fully functional drivetrain mechanics. Pedal backwards to engage the freewheel, pedal forwards to rotate the rear wheel. Absolute realism.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase">Contact Points</span>
              <h3 className="text-base font-bold text-black mt-3 mb-2">
                TPR Rubber Grips & Tires
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                No cheap plastic. We use Thermoplastic Rubber for the grips and tires to ensure your fingers lock in, and your landings stick perfectly.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const reviews = [
    { name: "Justin M.", text: "The weight on this thing is insane. Feels like an actual BMX just shrunken down. Stomping flairs all day.", variant: "⚫ Stealth Black" },
    { name: "Alex K.", text: "The oil slick paint job shines like crazy. Bearings are buttery smooth straight out of the box.", variant: "🌈 Oil Slick" },
    { name: "Pete W.", text: "Finally a finger bike that doesn't break when I grind metal rails. The chrome frame is indestructible.", variant: "⚪ Chrome" }
  ];

  return (
    <section className="py-16 bg-white border-b border-[#DFDFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-8 text-center">Rider Reviews</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-[#F6F6F6] p-6 border border-[#DFDFDF]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-black">{r.name}</span>
                <span className="text-[10px] text-gray-500 font-bold px-2 py-1 border border-[#DFDFDF] bg-white">{r.variant}</span>
              </div>
              <div className="text-[#fdbc00] text-sm mb-2 tracking-widest">★★★★★</div>
              <p className="text-sm text-gray-700 italic">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProTips() {
  return (
    <section className="py-16 bg-[#F6F6F6] border-b border-[#DFDFDF]">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-8">Setup & Shred</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 border border-[#DFDFDF]">
            <h3 className="text-sm font-bold text-black mb-2">01. Unbox & Inspect</h3>
            <p className="text-xs text-gray-600">Take it out of the collector's box. Check the tire pressure (kidding, they're solid rubber).</p>
          </div>
          <div className="bg-white p-6 border border-[#DFDFDF]">
            <h3 className="text-sm font-bold text-[#FF4000] mb-2">02. Micro-Tuning</h3>
            <p className="text-xs text-gray-600">Use the included mini-tool from your backpack to adjust the bar angle to your preference.</p>
          </div>
          <div className="bg-white p-6 border border-[#DFDFDF]">
            <h3 className="text-sm font-bold text-black mb-2">03. Hit the Park</h3>
            <p className="text-xs text-gray-600">Start with bunny hops, work your way up to tailwhips. Tag us on TikTok to get featured.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCloseSection({ quantity, setQuantity, variant }: any) {
  return (
    <section className="relative py-20 bg-white">
      <div className="mx-auto max-w-lg px-4 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6 uppercase">Ready to ride?</h2>
        
        <div className="bg-[#F6F6F6] p-6 border-2 border-black">
          <div className="flex items-center justify-between bg-white p-3 border border-[#DFDFDF] mb-6">
            <span className="text-sm font-bold text-black">Quantity:</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 border border-black bg-[#F6F6F6] text-black font-bold hover:bg-black hover:text-white transition">−</button>
              <span className="text-base font-bold text-black w-8 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 border border-black bg-[#F6F6F6] text-black font-bold hover:bg-black hover:text-white transition">+</button>
            </div>
          </div>

          <form action="/api/checkout_sessions" method="POST">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className="w-full py-4 bg-[#FFF200] hover:bg-black text-black hover:text-white border-2 border-black font-bold text-sm uppercase tracking-wider transition-colors duration-300">
              Checkout - ${(variant.price * quantity).toFixed(2)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function StickyCTA({ quantity, setQuantity, variant, isVisible }: any) {
  return (
    <div 
      className={`fixed bottom-0 inset-x-0 z-50 bg-white border-t-2 border-black px-4 py-3 transition-transform duration-300 transform shadow-[0_-4px_10px_rgba(0,0,0,0.05)] ${
        isVisible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <img src={variant.image} alt="" className="w-10 h-10 object-cover border border-[#DFDFDF]" />
          <div className="hidden xs:block">
            <span className="text-xs font-bold text-black block uppercase">{variant.badge}</span>
            <span className="text-[10px] text-gray-500 block font-bold">${(variant.price * quantity).toFixed(2)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <div className="flex items-center bg-white border border-black h-10 shrink-0">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-full text-black font-bold hover:bg-gray-100">−</button>
            <span className="w-6 text-center text-xs font-bold text-black">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-full text-black font-bold hover:bg-gray-100">+</button>
          </div>

          <form action="/api/checkout_sessions" method="POST" className="shrink-0">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className="h-10 px-4 bg-[#FFF200] hover:bg-black text-black hover:text-white border border-black font-bold text-xs uppercase tracking-wider transition-colors">
              Buy Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}