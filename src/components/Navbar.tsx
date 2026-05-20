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
  { label: 'Cesto postavljena pitanja', href: '#faq' },
];

type NavbarProps = {
  onNavigateContact: () => void;
};

export default function Navbar({ onNavigateContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-navy/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" className="flex items-center gap-3">
            <Logo size={44} />
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-sm sm:text-base tracking-widest uppercase">
                MONTAŽA KLIMA
              </span>
              <span className="text-brand-teal-light font-semibold text-xs sm:text-sm tracking-widest uppercase">
                ZENICA
              </span>
            </div>
          </a>

          <div className="hidden xl:flex items-center gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/80 hover:text-brand-teal-light text-sm font-medium transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={onNavigateContact}
              className="ml-1 bg-brand-teal-light hover:bg-brand-teal text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-200 shadow-lg hover:shadow-brand-teal-light/30 hover:scale-105"
            >
              Rezervišite Termin
            </button>
          </div>

          <button
            className="xl:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Zatvori izbornik' : 'Otvori izbornik'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-brand-navy/98 backdrop-blur-md border-t border-white/10 px-4 pb-4 pt-2 max-h-[70vh] overflow-y-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-white/80 hover:text-brand-teal-light py-3 text-sm font-medium border-b border-white/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              onNavigateContact();
              setOpen(false);
            }}
            className="w-full mt-3 bg-brand-teal-light hover:bg-brand-teal text-white font-semibold py-3 rounded-lg text-sm transition-all"
          >
            Rezervišite Termin
          </button>
        </div>
      )}
    </nav>
  );
}
