import { Wind, Shield, Zap, ChevronDown } from 'lucide-react';

type HeroProps = {
  onNavigateContact: () => void;
};

export default function Hero({ onNavigateContact }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #10375c 0%, #1b4365 40%, #028090 80%, #00a896 100%)' }}
    >
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#00a896]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#1b4365]/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#028090]/5 blur-3xl" />
        {/* Grid lines */}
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
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
          <Shield size={14} className="text-[#00a896]" />
          <span className="text-white/90 text-xs font-medium tracking-wider uppercase">
            Ovlašteni servis — Zenica i okolina
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4">
          KOMPLETNA USLUGA
          <br />
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #00a896, #4dd9c5)' }}>
            KLIMATIZACIJE
          </span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Pouzdana klima i profesionalna montaža.
          <br />
          <span className="text-white/50 text-base sm:text-lg">Bez čekanja. Bez skrivenih troškova.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onNavigateContact}
            className="w-full sm:w-auto bg-[#00a896] hover:bg-[#028090] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-2xl hover:shadow-[#00a896]/40 hover:scale-105"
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

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
          {[
            { icon: <Zap size={18} />, value: '48h', label: 'Brza montaža' },
            { icon: <Shield size={18} />, value: '5★', label: 'Garancija kvaliteta' },
            { icon: <Wind size={18} />, value: '8+', label: 'Brendova u ponudi' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl py-3 px-2"
            >
              <span className="text-[#00a896]">{stat.icon}</span>
              <span className="text-white font-bold text-lg">{stat.value}</span>
              <span className="text-white/50 text-xs text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#ponuda"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
