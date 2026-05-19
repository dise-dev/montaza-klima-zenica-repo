import { Zap, Sparkles, Leaf, Shield, ArrowRight } from 'lucide-react';

type CTASectionProps = {
  onNavigateContact: () => void;
};

const points = [
  {
    icon: <Zap size={20} className="text-amber-400" />,
    title: 'BRZA MONTAŽA',
    desc: 'Ne čekajte sedmicama na termin.',
  },
  {
    icon: <Sparkles size={20} className="text-sky-400" />,
    title: 'ČIST RAD',
    desc: 'Vaš prostor ostaje uredan nakon ugradnje.',
  },
  {
    icon: <Leaf size={20} className="text-emerald-400" />,
    title: 'ZDRAV ZRAK',
    desc: 'Dubinska dezinfekcija i čišćenje postojećih klima.',
  },
  {
    icon: <Shield size={20} className="text-[#00a896]" />,
    title: 'SIGURNOST',
    desc: 'Ovlašteni smo servis za vrhunske brendove.',
  },
];

export default function CTASection({ onNavigateContact }: CTASectionProps) {
  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8"
      style={{ background: 'linear-gradient(135deg, #10375c 0%, #1b4365 50%, #028090 100%)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-[#00a896] text-xs font-bold tracking-widest uppercase mb-3">Zašto mi?</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Vaš komfor je naš posao
          </h2>
          <p className="text-white/60 text-base max-w-lg mx-auto">
            Profesionalna usluga od savjetovanja do montaže — sve na jednom mjestu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {points.map((p) => (
            <div
              key={p.title}
              className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                {p.icon}
              </div>
              <div>
                <h3 className="text-white font-bold text-sm tracking-wide">{p.title}</h3>
                <p className="text-white/60 text-sm mt-0.5">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/80 text-lg font-light mb-6 italic">
            "Rezervišite svoj termin odmah!"
          </p>
          <button
            onClick={onNavigateContact}
            className="inline-flex items-center gap-2 bg-[#00a896] hover:bg-[#028090] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-2xl hover:shadow-[#00a896]/40 hover:scale-105"
          >
            Rezervišite Termin
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
