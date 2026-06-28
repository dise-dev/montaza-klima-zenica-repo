import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const FAQ_ITEMS = [
  {
    q: 'Da li je freon uključen u cijenu?',
    a: 'Da — pri standardnoj ugradnji freon je uključen u cijenu uređaja sa montažom. Za servis i punjenje postojećih uređaja cijena zavisi od stanja instalacije.',
  },
  {
    q: 'Kolika je garancija na uređaj i montažu?',
    a: 'Garancija zavisi od brenda i modela (obično 2–5 godina na uređaj). Rad montaže pokrivamo prema dogovoru — detalje dobijate uz ponudu.',
  },
  {
    q: 'Može li klima grijati zimi po -15°C ili -20°C?',
    a: 'Mnogi inverter modeli u našoj ponudi rade grijanje do -15°C ili -20°C, a pojedini i niže. Na kartici svakog modela navedena je minimalna temperatura grijanja.',
  },
  {
    q: 'Koliko je klima bučna?',
    a: 'Buka zavisi od modela i režima rada. Pri odabiru preporučujemo tiše modele za spavaće sobe — rado savjetujemo na licu mjesta.',
  },
  {
    q: 'Koliko traje montaža?',
    a: 'Standardna montaža jedne jedinice obično traje nekoliko sati u istom danu, ovisno o pristupu i dužini instalacije.',
  },
  {
    q: 'Kako mogu platiti?',
    a: 'Plaćanje dogovaramo prije montaže — gotovina ili dogovoreni način. Za veće projekte moguće su rate po dogovoru.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-anchor bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-10">
            <span className="inline-block text-brand-teal-light text-xs font-bold tracking-widest uppercase mb-3">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3">
              Često postavljena pitanja
            </h2>
            <p className="text-gray-500 text-base max-w-lg mx-auto">
              Kratki odgovori na najčešća pitanja prije nego pošaljete upit.
            </p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={item.q} variant="fade-up" duration={500} delay={idx * 40}>
                <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-gray-50/50">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-brand-navy text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 text-brand-teal transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
