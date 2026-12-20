import { useState, useEffect } from 'react';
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
        <div className="flex items-center justify-between h-[60px] md:h-[68px]">
          <a
            href="#home"
            className="flex items-center h-full overflow-hidden animate-logo-enter"
          >
            <Logo className="h-[84px] md:h-24" />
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
            type="button"
            className="xl:hidden text-brand-navy hover:text-brand-teal-light hover:bg-brand-navy/5 p-2 rounded-lg transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Zatvori izbornik' : 'Otvori izbornik'}
            aria-expanded={open}
          >
            <span className="relative block w-6 h-6" aria-hidden="true">
              <span
                className={`absolute left-0.5 right-0.5 top-1/2 h-0.5 rounded-full bg-current transition-all duration-300 ease-in-out ${
                  open ? '-translate-y-1/2 rotate-45' : '-translate-y-[7px] rotate-0'
                }`}
              />
              <span
                className={`absolute left-0.5 right-0.5 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ease-in-out ${
                  open ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                }`}
              />
              <span
                className={`absolute left-0.5 right-0.5 top-1/2 h-0.5 rounded-full bg-current transition-all duration-300 ease-in-out ${
                  open ? '-translate-y-1/2 -rotate-45' : 'translate-y-[5px] rotate-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`xl:hidden grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out ${
          open
            ? 'grid-rows-[1fr] opacity-100 visible'
            : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
        }`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div className="bg-white/98 backdrop-blur-md border-t border-brand-navy/10 shadow-xl shadow-brand-navy/10 px-4 pb-4 pt-2 max-h-[70vh] overflow-y-auto">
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
        </div>
      </div>

      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-card-bar transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </nav>
  );
}
