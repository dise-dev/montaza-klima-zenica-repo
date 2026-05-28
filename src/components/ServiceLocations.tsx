import { MapPin } from 'lucide-react';

const LOCATIONS = ['Zenica', 'Nemila', 'Kakanj', 'Travnik', 'Busovača', 'i okolina'];

export default function ServiceLocations() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block text-[#00a896] text-xs font-bold tracking-widest uppercase mb-3">Podrucje rada</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10375c] mb-3">
          Gdje vršimo usluge?
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-10">
          Aktivno primamo narudžbe i vršimo montažu u sljedećim lokacijama:
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {LOCATIONS.map((loc) => (
            <div
              key={loc}
              className="flex items-center gap-2 bg-gradient-to-br from-[#10375c] to-[#028090] text-white px-5 py-2.5 rounded-full shadow-md text-sm font-semibold"
            >
              <MapPin size={14} className="text-[#00a896] flex-shrink-0" />
              {loc}
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { value: '200+', label: 'Uspješnih montaža' },
            { value: '6', label: 'Područja djelovanja' },
            { value: '100%', label: 'Zadovoljnih klijenata' },
          ].map((s) => (
            <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <div className="text-3xl font-extrabold text-[#10375c]">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
