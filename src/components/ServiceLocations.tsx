import { MapPin } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LOCATIONS = ['Zenica', 'Nemila', 'Kakanj', 'Travnik', 'Busovača', 'i okolina'];

export default function ServiceLocations() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <ScrollReveal variant="fade-up" duration={700}>
          <span className="inline-block text-[#00a896] text-xs font-bold tracking-widest uppercase mb-3">Podrucje rada</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10375c] mb-3">
            Gdje vršimo usluge?
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-10">
            Aktivno primamo narudžbe i vršimo montažu u sljedećim lokacijama:
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-3">
          {LOCATIONS.map((loc, idx) => (
            <ScrollReveal key={loc} variant="zoom-in" duration={500} delay={idx * 50}>
              <div
                className="flex items-center gap-2 bg-gradient-to-br from-[#10375c] to-[#028090] text-white px-5 py-2.5 rounded-full shadow-md text-sm font-semibold"
              >
                <MapPin size={14} className="text-[#00a896] flex-shrink-0" />
                {loc}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { value: '200+', label: 'Uspješnih montaža' },
            { value: '6', label: 'Područja djelovanja' },
            { value: '100%', label: 'Zadovoljnih klijenata' },
          ].map((s, idx) => (
            <ScrollReveal key={s.label} variant="fade-up" duration={600} delay={200 + idx * 100}>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow duration-300">
                <div className="text-3xl font-extrabold text-[#10375c]">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

