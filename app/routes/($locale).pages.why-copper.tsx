import {Link} from 'react-router';
import {useState} from 'react';

export default function WhyCopper() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-6">
          Why Copper?
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          For thousands of years, copper has been humanity's trusted companion — from ancient Ayurvedic practices to modern kitchens. Here's why we believe in copper.
        </p>
      </section>

      {/* Floating Benefits Orbit */}
      <section className="py-20 px-4 overflow-hidden bg-gray-50">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          {/* Header */}
          <p className="text-xs uppercase tracking-widest text-copper font-medium mb-3 border border-copper/30 px-3 py-1 rounded-full">Benefits</p>
          <h2 className="text-2xl sm:text-4xl font-serif text-gray-900 mb-3 text-center">
            Why Copper Is Nature's<br />Best Kept Secret
          </h2>

          {/* Interactive Benefit Display */}
          <BenefitsOrbit />

          <p className="text-gray-500 text-sm max-w-md mx-auto text-center mt-6">
            Tap any icon to explore the ancient and modern benefits of pure copper — trusted for over 5,000 years.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          <BenefitCard
            icon="🦠"
            title="Naturally Antimicrobial"
            description="Copper surfaces eliminate 99.9% of bacteria within hours. It's one of the few metals registered by the EPA as antimicrobial. Water stored in copper vessels is naturally purified."
          />
          <BenefitCard
            icon="🔥"
            title="Superior Heat Conductivity"
            description="Copper conducts heat 20x better than stainless steel. This means faster, more even cooking with precise temperature control — why professional chefs prefer copper cookware."
          />
          <BenefitCard
            icon="💪"
            title="Health Benefits"
            description="Drinking water from copper vessels aids digestion, boosts immunity, and supports joint health. Copper is an essential trace mineral our bodies need daily."
          />
          <BenefitCard
            icon="♻️"
            title="100% Recyclable"
            description="Copper is infinitely recyclable without losing any quality. Choosing copper means choosing sustainability — every piece can be remade without waste."
          />
          <BenefitCard
            icon="⏳"
            title="Lasts Generations"
            description="Unlike plastic or coated metals, pure copper develops a beautiful patina over time and never degrades. Your copper piece today could be an heirloom tomorrow."
          />
          <BenefitCard
            icon="✨"
            title="Timeless Beauty"
            description="The warm, rich glow of copper elevates any space. Each hand-hammered piece is unique, with character that only improves with age."
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-copper py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-white">5000+</p>
            <p className="text-white/70 text-sm mt-1">Years of Use</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-white">99.7%</p>
            <p className="text-white/70 text-sm mt-1">Pure Copper</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-white">20x</p>
            <p className="text-white/70 text-sm mt-1">Better Conductivity</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-white">100%</p>
            <p className="text-white/70 text-sm mt-1">Recyclable</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-4">
          Ready to make the switch?
        </h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
          Explore our collection of handcrafted copper products and bring timeless quality into your home.
        </p>
        <Link
          to="/collections"
          className="inline-block bg-copper text-white px-8 py-3 rounded-lg font-medium hover:bg-copper-dark transition-colors"
        >
          Shop Now
        </Link>
      </section>
    </div>
  );
}

function BenefitCard({icon, title, description}: {icon: string; title: string; description: string}) {
  return (
    <div className="flex gap-4">
      <span className="text-3xl flex-shrink-0">{icon}</span>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

const BENEFITS = [
  {icon: '🦠', title: 'Antimicrobial', description: 'Kills 99.9% of bacteria naturally within hours'},
  {icon: '🔥', title: 'Heat Conductor', description: 'Conducts heat 20x better than stainless steel'},
  {icon: '💪', title: 'Boosts Immunity', description: 'Essential trace mineral that strengthens your immune system'},
  {icon: '♻️', title: 'Recyclable', description: '100% recyclable without any loss in quality'},
  {icon: '⏳', title: 'Lasts Forever', description: 'Develops patina over time, never degrades'},
  {icon: '✨', title: 'Beautiful', description: 'Warm, rich glow that elevates any space'},
  {icon: '💧', title: 'Purifies Water', description: 'Naturally purifies water stored for 8+ hours'},
  {icon: '🌿', title: 'Eco-Friendly', description: 'Sustainable material with zero environmental waste'},
];

function BenefitsOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = BENEFITS[activeIndex];

  const sideItems = BENEFITS.filter((_, i) => i !== activeIndex);
  const leftSide = sideItems.slice(0, 3);
  const rightSide = sideItems.slice(3, 6);

  // Y positions for the arc curve (in px from top of container)
  const leftY = [140, 80, 40];
  const rightY = [40, 80, 140];

  return (
    <div style={{position: 'relative', width: '100%', height: '320px', marginTop: '3rem'}}>
      {/* Left icons */}
      {leftSide.map((item, i) => {
        const originalIndex = BENEFITS.indexOf(item);
        return (
          <button
            key={originalIndex}
            onClick={() => setActiveIndex(originalIndex)}
            style={{
              position: 'absolute',
              left: `${8 + i * 12}%`,
              top: `${leftY[i]}px`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.3s ease',
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: '1.5px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}>
              {item.icon}
            </div>
            <span style={{fontSize: '10px', color: '#9ca3af', fontWeight: 500}}>{item.title}</span>
          </button>
        );
      })}

      {/* Center Oval */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
      }}>
        <div style={{
          padding: '24px 40px',
          borderRadius: '40px',
          backgroundColor: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          border: '1px solid #f3f4f6',
          textAlign: 'center',
          minWidth: '260px',
          transition: 'all 0.4s ease',
        }}>
          <span style={{fontSize: '36px', display: 'block', marginBottom: '8px'}}>{active.icon}</span>
          <p style={{fontWeight: 600, color: '#111827', fontSize: '16px', margin: 0}}>{active.title}</p>
          <p style={{color: '#6b7280', fontSize: '13px', marginTop: '6px', maxWidth: '200px', marginLeft: 'auto', marginRight: 'auto'}}>{active.description}</p>
        </div>
      </div>

      {/* Right icons */}
      {rightSide.map((item, i) => {
        const originalIndex = BENEFITS.indexOf(item);
        return (
          <button
            key={originalIndex}
            onClick={() => setActiveIndex(originalIndex)}
            style={{
              position: 'absolute',
              right: `${8 + (2 - i) * 12}%`,
              top: `${rightY[i]}px`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.3s ease',
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: '1.5px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}>
              {item.icon}
            </div>
            <span style={{fontSize: '10px', color: '#9ca3af', fontWeight: 500}}>{item.title}</span>
          </button>
        );
      })}
    </div>
  );
}
