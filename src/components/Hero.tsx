import { Wind, Shield, Zap, ChevronDown } from 'lucide-react';

type HeroProps = {
  onNavigateContact: () => void;
};

export default function Hero({ onNavigateContact }: HeroProps) {
  return (
    <section
      id="home"
      className="section-anchor relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background photo */}
      <img
        src="/montaza-klima-zenica-pozadina.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Brand-color overlay — keeps text readable while the photo bleeds through */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/92 via-brand-navy/78 to-brand-teal/60" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-teal-light/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-navy-mid/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-teal/5 blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24 pb-16">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
          <Shield size={14} className="text-brand-teal-light" />
          <span className="text-white/90 text-xs font-medium tracking-wider uppercase">
            Ovlašteni servis — Zenica i okolina
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4">
          KOMPLETNA USLUGA
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-text">KLIMATIZACIJE</span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Pouzdana klima i profesionalna montaža.
          <br />
          <span className="text-white/50 text-base sm:text-lg">Bez čekanja. Bez skrivenih troškova.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onNavigateContact}
            className="w-full sm:w-auto bg-brand-teal-light hover:bg-brand-teal text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-2xl hover:shadow-brand-teal-light/40 hover:scale-105"
          >
            Rezervišite Termin
          </button>
          <a
            href="#ponuda"
            className="w-full sm:w-auto border border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200"
          >
            Pogledajte Ponudu
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
          {[
            { icon: <Zap size={18} />, value: '48h', label: 'Brza montaža' },
            { icon: <Shield size={18} />, value: '5★', label: 'Garancija kvaliteta' },
            { icon: <Wind size={18} />, value: '8', label: 'Brendova u ponudi' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl py-3 px-2"
            >
              <span className="text-brand-teal-light">{stat.icon}</span>
              <span className="text-white font-bold text-lg">{stat.value}</span>
              <span className="text-white/50 text-xs text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#ponuda"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
        aria-label="Idi na ponudu"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
