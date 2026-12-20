import { Wind, Shield, Zap, ChevronDown } from 'lucide-react';

type HeroProps = {
  onNavigateContact: () => void;
};

export default function Hero({ onNavigateContact }: HeroProps) {
  return (
    <section
      id="home"
      className="section-anchor relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0b233d]"
    >
      {/* Base brand gradient so first paint is instant even before image decode */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0a213a] via-brand-navy to-[#0a4b5c]"
        aria-hidden="true"
      />

      {/* Centered responsive og-image.jpg orb with feathered radial mask (no white corners on mobile or desktop) */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative -translate-y-14 sm:-translate-y-10 lg:-translate-y-6 w-[108vw] max-w-[480px] sm:w-[620px] sm:max-w-none md:w-[740px] lg:w-[880px] xl:w-[980px] aspect-square flex items-center justify-center">
          {/* Soft ambient teal glow behind the orb */}
          <div className="absolute inset-[14%] rounded-full bg-brand-teal-light/30 blur-3xl animate-hero-aura" />

          <img
            src="/og-image.jpg"
            alt=""
            width={1024}
            height={1024}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-contain hero-orb-mask animate-hero-orb will-change-transform"
          />
        </div>
      </div>

      {/* Balanced readability scrim so headline & buttons stay razor-sharp over the logo orb */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-brand-navy/30 to-brand-navy/80 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 56% at 50% 45%, rgba(11, 35, 61, 0.44) 0%, rgba(11, 35, 61, 0.14) 56%, rgba(10, 33, 58, 0.56) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-teal-light/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-navy-mid/40 blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24 sm:pt-28 md:pt-32 pb-16">
        <div
          className="inline-flex items-center gap-2 bg-brand-navy/50 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-5 sm:mb-6 animate-hero-item"
          style={{ animationDelay: '180ms' }}
        >
          <Shield size={14} className="text-brand-teal-light" />
          <span className="text-white/95 text-xs font-medium tracking-wider uppercase">
            Ovlašteni servis — Zenica i okolina
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] animate-hero-item"
          style={{ animationDelay: '260ms' }}
        >
          KOMPLETNA USLUGA
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-text">KLIMATIZACIJE</span>
        </h1>

        <p
          className="text-white/90 text-base sm:text-xl md:text-2xl font-light max-w-2xl mx-auto mb-7 sm:mb-10 leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)] animate-hero-item"
          style={{ animationDelay: '340ms' }}
        >
          Pouzdana klima i profesionalna montaža.
          <br />
          <span className="text-white/80 text-sm sm:text-lg font-normal">Bez čekanja. Bez skrivenih troškova.</span>
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-9 sm:mb-14 animate-hero-item"
          style={{ animationDelay: '420ms' }}
        >
          <button
            onClick={onNavigateContact}
            className="w-full sm:w-auto bg-brand-teal-light hover:bg-brand-teal text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-2xl hover:shadow-brand-teal-light/40 hover:scale-105"
          >
            Rezervišite Termin
          </button>
          <a
            href="#ponuda"
            className="w-full sm:w-auto border border-white/35 hover:border-white/65 bg-brand-navy/35 backdrop-blur-sm hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200"
          >
            Pogledajte Ponudu
          </a>
        </div>

        <div
          className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto animate-hero-item"
          style={{ animationDelay: '500ms' }}
        >
          {[
            { icon: <Zap size={18} />, value: '48h', label: 'Brza montaža' },
            { icon: <Shield size={18} />, value: '5★', label: 'Garancija kvaliteta' },
            { icon: <Wind size={18} />, value: '8', label: 'Brendova u ponudi' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 bg-brand-navy/40 backdrop-blur-md border border-white/15 rounded-xl py-3 px-2"
            >
              <span className="text-brand-teal-light">{stat.icon}</span>
              <span className="text-white font-bold text-lg">{stat.value}</span>
              <span className="text-white/70 text-xs text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#ponuda"
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white/90 transition-colors"
        aria-label="Idi na ponudu"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
