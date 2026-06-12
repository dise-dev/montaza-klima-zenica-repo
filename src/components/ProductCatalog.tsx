import { useEffect, useState } from 'react';
import { BRANDS, MOBILE_BRANDS, PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import { Package } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type ProductCatalogProps = {
  onReserve: (brand: string, model: string, price: number) => void;
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export default function ProductCatalog({ onReserve }: ProductCatalogProps) {
  const isDesktop = useIsDesktop();
  const [activeBrand, setActiveBrand] = useState<string>('SVI BRENDOVI');
  const [mobileBrand, setMobileBrand] = useState<string | null>(null);

  const filtered = isDesktop
    ? activeBrand === 'SVI BRENDOVI'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.brand === activeBrand)
    : mobileBrand
      ? PRODUCTS.filter((p) => p.brand === mobileBrand)
      : [];

  const showProductGrid = isDesktop || mobileBrand !== null;
  const noProducts = showProductGrid && filtered.length === 0;

  const handleMobileBrand = (brand: string) => {
    setMobileBrand((prev) => (prev === brand ? null : brand));
  };

  const handleDesktopBrand = (brand: string) => {
    setActiveBrand(brand);
  };

  return (
    <section id="ponuda" className="section-anchor bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-10">
            <span className="inline-block text-brand-teal-light text-xs font-bold tracking-widest uppercase mb-3">
              Naša ponuda
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3">
              Odaberite klima uređaj po želji
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Svaki uređaj dolazi sa kompletnom profesionalnom ugradnjom. Nema skrivenih troškova.
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop: full brand filter including “all brands” */}
        <ScrollReveal variant="fade-in" duration={800} delay={150}>
          <div className="hidden md:flex flex-wrap justify-center gap-2 mb-8">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => handleDesktopBrand(brand)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 border ${
                  activeBrand === brand
                    ? 'bg-brand-navy text-white border-brand-navy shadow-md'
                    : 'bg-white text-brand-navy border-brand-navy/20 hover:border-brand-teal-light hover:text-brand-teal-light'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Mobile: brand pickers only; products appear after selection */}
        <ScrollReveal variant="fade-in" duration={800} delay={150}>
          <div className="md:hidden mb-6">
            <p className="text-center text-sm text-gray-500 mb-4">Odaberite brend da vidite ponudu</p>
            <div className="flex flex-col gap-2 max-w-xs mx-auto">
              {MOBILE_BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleMobileBrand(brand)}
                  className={`w-full px-5 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase transition-all duration-200 border ${
                    mobileBrand === brand
                      ? 'bg-brand-navy text-white border-brand-navy shadow-md'
                      : 'bg-white text-brand-navy border-brand-navy/20 hover:border-brand-teal-light'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {!showProductGrid && (
          <p className="md:hidden text-center text-gray-400 text-sm py-8">
            Kliknite na brend iznad da pregledate klima uređaje.
          </p>
        )}

        {showProductGrid && noProducts && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Package size={48} className="mb-4 opacity-40" />
            <p className="text-lg font-medium">
              Ponuda za {isDesktop ? activeBrand : mobileBrand} dolazi uskoro
            </p>
            <p className="text-sm mt-1">Kontaktirajte nas za više informacija.</p>
          </div>
        )}

        {showProductGrid && !noProducts && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-start">
            {filtered.map((product, idx) => (
              <ScrollReveal key={product.id} variant="fade-up" duration={600} delay={idx * 50}>
                <ProductCard product={product} onReserve={onReserve} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
