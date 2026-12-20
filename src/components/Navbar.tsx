import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  { label: 'Početna', href: '#home' },
  { label: 'Ponuda Klima', href: '#ponuda' },
  { label: 'Područje rada', href: '#podrucje' },
  { label: 'Zašto mi?', href: '#zasto-mi' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'Recenzije', href: '#recenzije' },
  { label: 'Često postavljena pitanja', href: '#faq' },
];

type NavbarProps = {
  onNavigateContact: () => void;
};

export default function Navbar({ onNavigateContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-brand-navy/10'
          : 'bg-white border-b border-brand-navy/10 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-[60px] md:h-[68px]' : 'h-[72px] md:h-[84px]'
          }`}
        >
          <a
            href="#home"
            className="flex items-center h-full overflow-hidden animate-logo-enter"
          >
            <Logo
              className={`transition-all duration-300 ${
                scrolled ? 'h-[84px] md:h-24' : 'h-24 md:h-30'
              }`}
            />
          </a>

          <div className="hidden xl:flex items-center gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-brand-navy/85 hover:text-brand-teal-light text-sm font-medium transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={onNavigateContact}
              className="ml-1 bg-brand-teal-light hover:bg-brand-teal text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-200 shadow-md shadow-brand-teal-light/25 hover:shadow-brand-teal-light/40 hover:scale-105"
            >
              Rezervišite Termin
            </button>
          </div>

          <button
            className="xl:hidden text-brand-navy hover:text-brand-teal-light hover:bg-brand-navy/5 p-2 rounded-lg transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Zatvori izbornik' : 'Otvori izbornik'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-white/98 backdrop-blur-md border-t border-brand-navy/10 shadow-xl shadow-brand-navy/10 px-4 pb-4 pt-2 max-h-[70vh] overflow-y-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-brand-navy/85 hover:text-brand-teal-light py-3 text-sm font-medium border-b border-brand-navy/10 last:border-0 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              onNavigateContact();
              setOpen(false);
            }}
            className="w-full mt-3 bg-brand-teal-light hover:bg-brand-teal text-white font-semibold py-3 rounded-lg text-sm transition-all shadow-md shadow-brand-teal-light/25"
          >
            Rezervišite Termin
          </button>
        </div>
      )}

      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-card-bar transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </nav>
  );
}
