'use client';

import { useState, useEffect } from 'react';

// === МАССИВ ВАРИАНТОВ САМОКАТОВ (4 цвета по фото) ===
const SCOOTER_VARIANTS = [
  {
    id: 'white',
    badge: '⚪ Biały',
    tag: 'Czysty Styl',
    title: 'FINGER SCOOTER',
    highlight: 'WHITE EDITION',
    activeBorder: 'border-gray-300',
    price: 129.99,
    comparePrice: 159.99,
    desc: 'Najwyższej klasy finger scooter zaprojektowany przez riderów, dla riderów. Posiada łożyska zapewniające ultrapłynne obroty i kontrolę.',
    scienceSub: 'Aluminiowy Podest',
    sensoryText: 'Matowe wykończenie z griptapem o wysokiej przyczepności. Idealnie wyważony do skomplikowanych ewolucji.',
    image: 'https://static.wixstatic.com/media/2504eb_57e5fd204db84c84bf4a6fcc6e006d38~mv2.jpg/v1/fit/w_995,h_1083,q_90,enc_avif,quality_auto/2504eb_57e5fd204db84c84bf4a6fcc6e006d38~mv2.jpg',
  },
  {
    id: 'black',
    badge: '⚫ Czarny',
    tag: 'Klasyczny Park',
    title: 'FINGER SCOOTER',
    highlight: 'BLACK EDITION',
    activeBorder: 'border-black',
    price: 129.99,
    comparePrice: 159.99,
    desc: 'Ciemna, elegancka i gotowa na każdy grind. Czarna edycja to klasyk, który nigdy nie wychodzi z mody na fingerparku.',
    scienceSub: 'Stalowa Kierownica',
    sensoryText: 'Gładka, solidna tekstura. Wytrzymuje najcięższe lądowania i długie grindy.',
    image: 'https://static.wixstatic.com/media/2504eb_337a8c98314c45bb8b2e107f1a21798b~mv2.jpg/v1/fill/w_1200,h_898,q_90,enc_avif,quality_auto/2504eb_337a8c98314c45bb8b2e107f1a21798b~mv2.jpg',
  },
  {
    id: 'orange',
    badge: '🟠 Pomarańczowy',
    tag: 'Neonowy Zawodnik',
    title: 'FINGER SCOOTER',
    highlight: 'ORANGE EDITION',
    activeBorder: 'border-orange-500',
    price: 129.99,
    comparePrice: 159.99,
    desc: 'Wyróżnij się z tłumu. Jasnopomarańczowy podest z kontrastującymi czerwonymi kółkami. Zbudowany z myślą o przyciąganiu uwagi.',
    scienceSub: 'Wzmocniona Główka',
    sensoryText: 'Jaskrawy kolor z czerwonymi akcentami. Idealny do nagrywania klipów.',
    image: 'https://static.wixstatic.com/media/2504eb_7effe330e7dd4b3080cd5f6221304ede~mv2.jpg/v1/fill/w_1200,h_898,q_90,enc_avif,quality_auto/2504eb_7effe330e7dd4b3080cd5f6221304ede~mv2.jpg',
  },
  {
    id: 'blue',
    badge: '🔵 Błękitny',
    tag: 'Letni Vibe',
    title: 'FINGER SCOOTER',
    highlight: 'LIGHT BLUE',
    activeBorder: 'border-blue-400',
    price: 129.99,
    comparePrice: 159.99,
    desc: 'Świeży błękitny kolor idealny na letnie sesje. Zaprojektowany z dbałością o każdy najmniejszy szczegół.',
    scienceSub: 'Precyzyjne Łożyska',
    sensoryText: 'Lekka wizualnie, ale niezwykle mocna konstrukcja. Kółka zapewniają maksymalny flex.',
    image: 'https://static.wixstatic.com/media/2504eb_aec674e181274514b4c86ac9a7409bfe~mv2.jpg/v1/fill/w_1200,h_898,q_90,enc_avif,quality_auto/2504eb_aec674e181274514b4c86ac9a7409bfe~mv2.jpg',
  }
];

export default function TailwhipBMXPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeVariant, setActiveVariant] = useState(SCOOTER_VARIANTS[0]);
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
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500;600;700&display=swap');
        .font-unbounded { font-family: 'Unbounded', sans-serif; }
      `}} />

      <main className="min-h-screen bg-[#F6F6F6] text-black font-unbounded pb-24 lg:pb-0 selection:bg-[#FFF200] selection:text-black overflow-x-hidden w-full">
        
        {/* Pasek ogłoszeń */}
        <div className="bg-black text-white text-center py-2 text-[10px] sm:text-xs font-medium tracking-wider uppercase px-2">
          🔥 DARMOWA DOSTAWA OD 200 ZŁ
        </div>

        {/* Nagłówek */}
        <header className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center border-b border-[#DFDFDF] bg-white lg:bg-transparent">
          <div className="text-xl lg:text-2xl font-bold tracking-widest">TAILWHIP</div>
          <nav className="hidden md:flex gap-8 text-sm font-medium uppercase">
            <a href="#" className="hover:text-gray-600 transition">Sklep</a>
            <a href="#" className="hover:text-gray-600 transition">Dostawa</a>
            <a href="#" className="hover:text-gray-600 transition">Kontakt</a>
          </nav>
          <div className="flex gap-4 text-base sm:text-lg">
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
// 1. HERO SECTION
// ==========================================
function HeroSection({ quantity, setQuantity, variant, setVariant }: any) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <section className="relative pt-4 pb-10 lg:pt-12 lg:pb-20 border-b border-[#DFDFDF] bg-white lg:bg-transparent w-full">
      
      {/* Lightbox */}
      {isImageOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 transition-all" onClick={() => setIsImageOpen(false)}>
          <button className="absolute top-6 right-6 text-white/80 hover:text-white text-4xl font-light transition z-10">×</button>
          <div className="relative max-w-2xl w-full">
            <img src={variant.image} alt={variant.title} className="w-full bg-white shadow-2xl object-contain max-h-[80vh]" />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start relative z-10">
        
        {/* LEWA STRONA (Desktop) */}
        <div className="hidden lg:block lg:col-span-6 relative">
          <div className="sticky top-10">
            <div className="bg-white border border-[#DFDFDF] cursor-pointer group flex items-center justify-center p-4" onClick={() => setIsImageOpen(true)}>
              {/* Изменено на object-contain и добавлена центровка */}
              <img 
                src={variant.image} 
                alt={variant.title} 
                className="w-full h-auto max-h-[600px] object-contain group-hover:opacity-95 transition-opacity duration-300" 
              />
              <div className="absolute bottom-4 right-4 bg-white border border-black p-2 text-xs font-bold shadow-sm">
                🔍 Powiększ
              </div>
            </div>
          </div>
        </div>

        {/* PRAWA STRONA (Mobilka i Desktop) */}
        <div className="lg:col-span-6 flex flex-col w-full min-w-0">
          
          <div className="flex items-center text-[10px] sm:text-sm gap-2 mb-2 lg:mb-4">
            <div className="text-[#fdbc00] tracking-widest text-sm sm:text-lg">★★★★★</div>
            <span className="font-medium text-gray-600">5,784+ opinii</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between items-start mb-3 lg:mb-4 gap-2">
            <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black leading-tight uppercase break-words w-full sm:w-auto">
              {variant.title} <br className="hidden lg:block"/>
              <span className="text-gray-500 text-xs sm:text-sm lg:text-3xl block mt-1">{variant.highlight}</span>
            </h1>
            <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-1 shrink-0 w-full sm:w-auto mt-1 sm:mt-0">
              <div className="text-2xl lg:text-3xl font-bold text-[#FF4000]">{variant.price.toFixed(2)} zł</div>
              <div className="text-xs sm:text-sm lg:text-xl text-[#8A8A8A] line-through">{variant.comparePrice.toFixed(2)} zł</div>
            </div>
          </div>

          {/* Obrazek dla wersji mobilnej - Изменено на object-contain */}
          <div className="block lg:hidden mb-4 cursor-pointer border border-[#DFDFDF] bg-white p-2 w-full flex items-center justify-center" onClick={() => setIsImageOpen(true)}>
             <img src={variant.image} alt={variant.title} className="w-full h-64 sm:h-80 object-contain" />
          </div>

          {/* WYBÓR WARIANTU (4 KOLORY) */}
          <div className="mb-4 lg:mt-6 w-full">
            <span className="hidden lg:block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">1. Wybierz kolor:</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
              {SCOOTER_VARIANTS.map((item) => {
                const isActive = variant.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setVariant(item)}
                    className={`p-2 lg:p-3 text-center transition-all duration-200 border-2 flex flex-col items-center justify-center bg-white ${
                      isActive 
                        ? `${item.activeBorder} shadow-sm bg-gray-50` 
                        : 'border-[#DFDFDF] hover:border-gray-400'
                    }`}
                  >
                    <span className={`text-[10px] sm:text-xs font-bold truncate w-full ${isActive ? 'text-black' : 'text-gray-600'}`}>
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ILOŚĆ I KOSZYK */}
          <div className="mb-6 lg:mt-8 w-full">
            <span className="hidden lg:block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">2. Ilość i zakup:</span>
            
            <div className="flex gap-2 items-stretch w-full">
              {/* Селектор количества */}
              <div className="flex items-center bg-white border-2 border-black h-12 lg:h-14 w-[80px] sm:w-[120px] shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-1/3 h-full text-black font-bold text-base sm:text-xl hover:bg-gray-100 transition"
                >−</button>
                <span className="w-1/3 text-center text-black font-bold text-xs sm:text-base">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-1/3 h-full text-black font-bold text-base sm:text-xl hover:bg-gray-100 transition"
                >+</button>
              </div>

              {/* Кнопка покупки */}
              <form action="/api/checkout_sessions" method="POST" className="flex-1 min-w-0">
                <input type="hidden" name="quantity" value={quantity} />
                <input type="hidden" name="variantId" value={variant.id} />
                <button 
                  type="submit" 
                  className="w-full h-12 lg:h-14 bg-[#FFF200] hover:bg-black text-black hover:text-white border-2 border-black font-bold text-[10px] sm:text-xs lg:text-sm uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-1 sm:gap-2 px-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 shrink-0" viewBox="0 0 20 20" fill="none">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3" />
                    <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M14.608 12.563v5m2.5-2.5h-5" />
                  </svg>
                  <span className="truncate">
                    <span className="sm:hidden">Kup - {(variant.price * quantity).toFixed(0)} zł</span>
                    <span className="hidden sm:inline">Dodaj do koszyka - {(variant.price * quantity).toFixed(2)} zł</span>
                  </span>
                </button>
              </form>
            </div>
            
            <div className="mt-2 text-center text-[10px] lg:text-xs font-medium text-gray-500">
              Wysyłka do 12 dni roboczych
            </div>
          </div>

          <div className="border-t border-[#DFDFDF] pt-5 lg:mt-2 w-full">
            <div className="text-xs lg:text-sm leading-relaxed font-medium mb-4 space-y-1">
              <p>😱 Jedyny w swoim rodzaju</p>
              <p>🔥 Darmowy mini plecak do zamówienia</p>
              <p>🛡️ 30 dni na zwrot pieniędzy</p>
            </div>

            <p className="text-xs lg:text-sm text-gray-700 leading-relaxed mb-6">
              {variant.desc}
            </p>

            <div className="border-y border-[#DFDFDF]">
              <details className="group">
                <summary className="flex justify-between items-center font-bold cursor-pointer list-none py-4 text-sm">
                  <span>Specyfikacja produktu</span>
                  <span className="transition group-open:rotate-180 shrink-0">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 5.5L7 9.5L3 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </summary>
                <div className="text-xs lg:text-sm text-gray-700 pb-5 space-y-3">
                  <p><strong>PRO Finger Scooter V1 — Premium Edition</strong></p>
                  <p>Hulajnoga na palce zaprojektowana dla płynnej kontroli i realistycznych trików. Wyposażona w łożyska i gumowe chwyty.</p>
                  <p><strong>Cechy:</strong><br/>– Aluminiowy deck<br/>– Kółka z łożyskami<br/>– Realistyczny griptape</p>
                  <p><strong>W zestawie:</strong><br/>– Zestaw naklejek<br/>– Mini narzędzie do regulacji</p>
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
// RIDING EXPERIENCE
// ==========================================
function RidingExperience({ variant }: any) {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#DFDFDF] w-full overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold text-[#FF4000] uppercase tracking-widest block mb-2">Poczucie jazdy</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
            Uliczna precyzja w Twoich dłoniach
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-[#F6F6F6] p-5 sm:p-6 border border-[#DFDFDF]">
            <div className="text-2xl sm:text-3xl mb-3">🛹</div>
            <h3 className="text-sm font-bold text-black mb-2">Idealny Balans</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Perfekcyjnie wyważona konstrukcja zapewnia realistyczną mechanikę w powietrzu. Hulajnoga idealnie trzyma się palców podczas tailwhipów.
            </p>
          </div>
          <div className="bg-[#F6F6F6] p-5 sm:p-6 border border-[#DFDFDF]">
            <div className="text-2xl sm:text-3xl mb-3">⚙️</div>
            <h3 className="text-sm font-bold text-black mb-2">Realistyczne Wyczucie</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {variant.sensoryText}
            </p>
          </div>
          <div className="bg-[#F6F6F6] p-5 sm:p-6 border border-[#DFDFDF]">
            <div className="text-2xl sm:text-3xl mb-3">🌬️</div>
            <h3 className="text-sm font-bold text-black mb-2">Płynna Jazda</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Koła premium zapewniają miękkie, satysfakcjonujące toczenie na drewnianych rampach lub Twoim biurku.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// ENGINEERING
// ==========================================
function EngineeringDeepDive({ variant }: any) {
  return (
    <section className="py-12 sm:py-20 bg-[#F6F6F6] border-b border-[#DFDFDF] w-full overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">
              // Specyfikacja techniczna
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black tracking-tight leading-tight mb-4">
              Dlaczego jakość materiałów ma znaczenie?
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Plastikowe zabawki pękają przy pierwszym upadku. Seria PRO wykorzystuje prawdziwe stopy metali, aby wytrzymać najcięższe sesje.
            </p>
            <div className="p-4 bg-white border border-[#DFDFDF] flex gap-4 items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FFF200] flex items-center justify-center text-black font-bold text-sm sm:text-lg shrink-0 border border-black">
                1:10
              </div>
              <p className="text-xs text-gray-800 leading-normal">
                Idealna geometria w skali <span className="font-bold text-black">1:10</span> sprawia, że fizyka z prawdziwego świata działa na Twoje palce.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 sm:p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase inline-block mb-2">Materiał konstrukcyjny</span>
              <h3 className="text-sm sm:text-base font-bold text-black mb-2">
                {variant.scienceSub} ({variant.highlight})
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Konstrukcja zapobiegająca wyginaniu. Dystrybucja masy daje odpowiedni pęd potrzebny do wykonywania podwójnych whipów.
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase inline-block mb-2">Układ jezdny</span>
              <h3 className="text-sm sm:text-base font-bold text-black mb-2">
                Kółka z systemem łożysk
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                W pełni funkcjonalne, miniaturowe łożyska, które gwarantują płynne obroty bez zbędnych oporów.
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white border border-[#DFDFDF]">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase inline-block mb-2">Punkty styku</span>
              <h3 className="text-sm sm:text-base font-bold text-black mb-2">
                Gumowe chwyty (Grips)
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Zero taniego plastiku. Używamy gumy termoplastycznej, aby Twoje palce nie ześlizgiwały się podczas skomplikowanych ewolucji.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ==========================================
// SOCIAL PROOF
// ==========================================
function SocialProof() {
  const reviews = [
    { name: "Kuba M.", text: "Waga tego sprzętu jest niesamowita. Czuję się, jakbym jeździł na prawdziwej hulajnodze. Robię flairy cały dzień.", variant: "⚪ Biały" },
    { name: "Olek K.", text: "Ciemne malowanie wygląda obłędnie. Łożyska są gładkie jak masło prosto z pudełka.", variant: "⚫ Czarny" },
    { name: "Piotrek W.", text: "Nareszcie finger scooter, który nie łamie się, gdy robię grindy na metalowych rurkach. Zdecydowanie polecam.", variant: "🟠 Pomarańczowy" }
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#DFDFDF] w-full overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6 sm:mb-8 text-center">Opinie Riderów</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-[#F6F6F6] p-5 sm:p-6 border border-[#DFDFDF]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs sm:text-sm font-bold text-black">{r.name}</span>
                <span className="text-[9px] sm:text-[10px] text-gray-500 font-bold px-2 py-1 border border-[#DFDFDF] bg-white">{r.variant}</span>
              </div>
              <div className="text-[#fdbc00] text-xs sm:text-sm mb-2 tracking-widest">★★★★★</div>
              <p className="text-xs sm:text-sm text-gray-700 italic">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// PRO TIPS
// ==========================================
function ProTips() {
  return (
    <section className="py-12 sm:py-16 bg-[#F6F6F6] border-b border-[#DFDFDF] w-full overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6 sm:mb-8">Przygotowanie i Jazda</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white p-5 sm:p-6 border border-[#DFDFDF]">
            <h3 className="text-xs sm:text-sm font-bold text-black mb-2">01. Rozpakuj i sprawdź</h3>
            <p className="text-[10px] sm:text-xs text-gray-600">Wyjmij ją z pudełka kolekcjonerskiego i przygotuj na pierwszą jazdę.</p>
          </div>
          <div className="bg-white p-5 sm:p-6 border border-[#DFDFDF]">
            <h3 className="text-xs sm:text-sm font-bold text-[#FF4000] mb-2">02. Mikro-Tuning</h3>
            <p className="text-[10px] sm:text-xs text-gray-600">Użyj dołączonego mini-narzędzia, aby dostosować dokręcenie kółek do własnych preferencji.</p>
          </div>
          <div className="bg-white p-5 sm:p-6 border border-[#DFDFDF]">
            <h3 className="text-xs sm:text-sm font-bold text-black mb-2">03. Uderz na Park</h3>
            <p className="text-[10px] sm:text-xs text-gray-600">Zacznij od bunny hopów i przejdź do tailwhipów. Oznacz nas na TikToku, aby zostać udostępnionym!</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// FINAL CLOSE
// ==========================================
function FinalCloseSection({ quantity, setQuantity, variant }: any) {
  return (
    <section className="relative py-16 sm:py-20 bg-white w-full overflow-hidden">
      <div className="mx-auto max-w-lg px-4 text-center relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-6 uppercase">Gotowy do jazdy?</h2>
        
        <div className="bg-[#F6F6F6] p-5 sm:p-6 border-2 border-black">
          <div className="flex items-center justify-between bg-white p-3 border border-[#DFDFDF] mb-6">
            <span className="text-xs sm:text-sm font-bold text-black">Ilość:</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 sm:w-10 sm:h-10 border border-black bg-[#F6F6F6] text-black font-bold hover:bg-black hover:text-white transition">−</button>
              <span className="text-sm sm:text-base font-bold text-black w-6 sm:w-8 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 sm:w-10 sm:h-10 border border-black bg-[#F6F6F6] text-black font-bold hover:bg-black hover:text-white transition">+</button>
            </div>
          </div>

          <form action="/api/checkout_sessions" method="POST">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className="w-full py-3 sm:py-4 bg-[#FFF200] hover:bg-black text-black hover:text-white border-2 border-black font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors duration-300">
              Kup teraz - {(variant.price * quantity).toFixed(2)} zł
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// STICKY CTA
// ==========================================
function StickyCTA({ quantity, setQuantity, variant, isVisible }: any) {
  return (
    <div 
      className={`fixed bottom-0 inset-x-0 z-50 bg-white border-t-2 border-black px-2 sm:px-4 py-2 sm:py-3 transition-transform duration-300 transform shadow-[0_-4px_10px_rgba(0,0,0,0.05)] w-full ${
        isVisible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-2 sm:gap-4">
        {/* Левая часть: Картинка и цена */}
        <div className="flex items-center gap-2 shrink-0 max-w-[45%]">
          {/* Изменено на object-contain */}
          <img src={variant.image} alt="" className="w-10 h-10 object-contain border border-[#DFDFDF] hidden xs:block bg-white" />
          <div className="min-w-0">
            <span className="text-[10px] sm:text-xs font-bold text-black block uppercase truncate">{variant.badge}</span>
            <span className="text-[10px] text-gray-500 block font-bold">{(variant.price * quantity).toFixed(2)} zł</span>
          </div>
        </div>

        {/* Правая часть: Селектор и кнопка */}
        <div className="flex items-center gap-1 sm:gap-2 flex-1 justify-end min-w-0">
          <div className="flex items-center bg-white border border-black h-8 sm:h-10 shrink-0">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-6 sm:w-8 h-full text-black font-bold hover:bg-gray-100 text-sm sm:text-base">−</button>
            <span className="w-4 sm:w-6 text-center text-[10px] sm:text-xs font-bold text-black">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="w-6 sm:w-8 h-full text-black font-bold hover:bg-gray-100 text-sm sm:text-base">+</button>
          </div>

          <form action="/api/checkout_sessions" method="POST" className="shrink-0">
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="variantId" value={variant.id} />
            <button type="submit" className="h-8 sm:h-10 px-2 sm:px-4 bg-[#FFF200] hover:bg-black text-black hover:text-white border border-black font-bold text-[9px] sm:text-xs uppercase tracking-wider transition-colors whitespace-nowrap">
              <span className="hidden sm:inline">Kup Teraz</span>
              <span className="sm:hidden">Kup</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}