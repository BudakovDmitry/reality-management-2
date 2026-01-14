import React from 'react';
import {Target, Shield, Zap, RefreshCw, CheckSquare, Calendar, Clock, } from 'lucide-react';
import { Container, Button, SectionLabel, ArchitecturalBorder, GridCross, Link } from './DesignSystem';

const scrollToPricing = () => {
  const pricingSection = document.getElementById('pricing');
  if (pricingSection) {
    pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// --- HERO SECTION ---
export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center border-b border-neutral-800 overflow-hidden pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.07] grid-bg pointer-events-none" />
      
      <Container className="relative z-10">
        <div className="mb-8 inline-flex items-center gap-3 border border-neutral-800 bg-neutral-950/80 backdrop-blur-sm px-3 py-1.5">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="font-mono text-xs text-neutral-400 tracking-wider">
            17-18 СІЧНЯ — 12:00
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white mb-6 leading-[0.9]">
          УПРАВЛІННЯ<br />
          <span className="text-neutral-500">РЕАЛЬНІСТЮ.</span>
        </h1>
        
        <div className="flex flex-col md:flex-row md:items-end gap-8 border-l border-neutral-800 pl-6 md:pl-8 ml-1">
          <div className="max-w-xl">
            <h2 className="text-xl text-white mb-4 font-mono">ЧАСТИНА 2. СИСТЕМА</h2>
            <p className="text-neutral-400 text-lg leading-relaxed">
              Онлайн-тренінг. Продовження глибокої роботи зі станом, енергією та мисленням. 
              Цього разу — ми переводимо внутрішні зміни в дії та результати.
            </p>
          </div>
          <div className="md:ml-auto">
             <Button onClick={scrollToPricing}>Зареєструватися</Button>
          </div>
        </div>
      </Container>
      
      {/* Decorative footer of the hero */}
      <div className="absolute bottom-0 w-full border-t border-neutral-800">
        <Container>
          <div className="flex justify-between py-4 text-xs font-mono text-neutral-600 uppercase">
            <span>System v2.0</span>
            <span>Architecture of Reality</span>
          </div>
        </Container>
      </div>
    </section>
  );
};

// --- CONCEPT SECTION ---
export const Concept: React.FC = () => {
  return (
    <section className="py-24 border-b border-neutral-800 bg-neutral-950">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <SectionLabel text="Концепція" />
            <h3 className="text-2xl md:text-3xl text-white mb-6 font-light">
              Від усвідомлення <span className="text-neutral-500">до архітектури.</span>
            </h3>
            <p className="text-neutral-400 leading-relaxed mb-6">
              Якщо перша частина була про усвідомлення і перезавантаження, то друга — про управління реальністю через систему. 
              Це не мотивація і не теорія. Це робота з тим, як саме ви створюєте свою реальність щодня.
            </p>
          </div>

          <ArchitecturalBorder className="p-8 md:p-10">
            <GridCross className="-top-1.5 -left-1.5" />
            <GridCross className="-bottom-1.5 -right-1.5" />
            
            <blockquote className="relative">
              <span className="font-mono text-6xl text-neutral-800 absolute -top-8 -left-4">"</span>
              <p className="text-xl md:text-2xl text-white font-medium leading-snug relative z-10">
                «Реальність не змінюється від бажань. Вона змінюється від рішень, системи та дій.»
              </p>
            </blockquote>
          </ArchitecturalBorder>
        </div>
      </Container>
    </section>
  );
};

// --- KEY BLOCKS SECTION (Grid) ---
export const KeyBlocks: React.FC = () => {
  const blocks = [
    {
      id: "01",
      icon: <Target className="w-5 h-5 text-neutral-300" />,
      title: "Механіка цілей",
      text: "Чіткість замість розмитих бажань. Навчимося формулювати цілі так, щоб вони починали реалізовуватись, а не висіли в повітрі."
    },
    {
      id: "02",
      icon: <Shield className="w-5 h-5 text-neutral-300" />,
      title: "Дисципліна",
      text: "Дисципліна — це не контроль і не жорсткість. Це вміння бути в опорі та тримати напрям."
    },
    {
      id: "03",
      icon: <Zap className="w-5 h-5 text-neutral-300" />,
      title: "Буфферікація як зона росту",
      text: "Як створювати події для росту і розвитку. Технологія свідомого управління подіями."
    },
    {
      id: "04",
      icon: <RefreshCw className="w-5 h-5 text-neutral-300" />,
      title: "Розбори і корекція",
      text: "Розбори — це не оцінка. Це дзеркало. Що реально працює у вашій системі? Де ви зливаєте енергію? Що потребує корекції просто зараз?"
    }
  ];

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative">
      <Container>
        <SectionLabel text="Програма" />
        
        {/* Strict Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-neutral-800 border border-neutral-800">
          {blocks.map((block) => (
            <div key={block.id} className="bg-neutral-950 p-8 md:p-12 hover:bg-[#0f0f0f] transition-colors duration-300 group">
              <div className="flex justify-between items-start mb-6">
                <span className="font-mono text-neutral-600 text-sm group-hover:text-white transition-colors">
                  {block.id}
                </span>
                <div className="p-2 border border-neutral-800 rounded-sm group-hover:border-white transition-colors">
                  {block.icon}
                </div>
              </div>
              <h4 className="text-xl text-white font-medium mb-3">{block.title}</h4>
              <p className="text-neutral-400 text-sm leading-relaxed">{block.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

// --- AUDIENCE SECTION ---
export const Audience: React.FC = () => {
  const items = [
    "Вже відчуває зміни після першої частини",
    "Хоче перестати жити хаотично",
    "Готовий брати відповідальність за свою реальність",
    "Хоче результат, а не ілюзію руху"
  ];

  return (
    <section className="py-24 border-b border-neutral-800">
      <Container>
        <div className="max-w-2xl mx-auto">
           <div className="text-center mb-12">
             <h3 className="text-2xl md:text-3xl text-white font-light">Для кого ця частина?</h3>
           </div>
           
           <div className="space-y-4">
             {items.map((item, idx) => (
               <div key={idx} className="flex items-center gap-4 p-4 border border-neutral-800 bg-neutral-925/30 hover:border-neutral-600 transition-colors">
                 <div className="flex-shrink-0 text-white">
                   <CheckSquare className="w-5 h-5" />
                 </div>
                 <span className="text-neutral-300">{item}</span>
               </div>
             ))}
           </div>
        </div>
      </Container>
    </section>
  );
};

// --- PRICING & FOOTER ---
export const FooterPricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-black relative overflow-hidden scroll-mt-28">
      {/* Visual noise/grain overlay could go here */}
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-medium text-white leading-tight">
              Твоя реальність — це продовження твоїх рішень.
            </h2>
            <p className="text-neutral-400 text-lg">
              У другій частині ми навчимось керувати ними усвідомлено.
            </p>
            
            <div className="hidden lg:block pt-8">
               <div className="font-mono text-xs text-neutral-600 space-y-2">
                  <p>STATUS: OPEN</p>
                  <p>SECURE CONNECTION</p>
                  <p className="text-white">ID: PART_02_SYSTEM</p>
               </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
            <ArchitecturalBorder className="p-8 md:p-12 bg-neutral-950 relative z-10">
              <div className="flex items-center gap-2 mb-8 border-b border-neutral-800 pb-4">
                <Clock className="w-4 h-4 text-white animate-pulse" />
                <span className="font-mono text-xs text-white uppercase">Пропозиція обмежена</span>
              </div>

              <div className="space-y-2 mb-8">
                <div className="flex items-end gap-4">
                   <span className="text-6xl md:text-7xl font-mono text-white tracking-tighter">444</span>
                   <span className="text-xl text-white mb-2">грн</span>
                </div>
                <p className="text-sm font-mono text-green-500 uppercase tracking-wider">
                  [ Перші 48 годин ]
                </p>
              </div>

              <div className="flex items-center gap-4 mb-10 opacity-50">
                <span className="text-3xl font-mono text-neutral-500 line-through decoration-1">666</span>
                <span className="text-sm font-mono text-neutral-500 uppercase">[ Після ]</span>
              </div>
              <Link link='https://secure.wayforpay.com/button/b3faea92ddaf9' fullWidth className="h-16 text-lg">Взяти участь</Link>
            </ArchitecturalBorder>
          </div>
        </div>
      </Container>
    </section>
  );
};
