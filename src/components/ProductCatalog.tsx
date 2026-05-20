import { useState } from 'react';
import { BRANDS, PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import { Package } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type ProductCatalogProps = {
  onReserve: (brand: string) => void;
};

export default function ProductCatalog({ onReserve }: ProductCatalogProps) {
  const [activeBrand, setActiveBrand] = useState('SVI BRENDOVI');

  const filtered = activeBrand === 'SVI BRENDOVI'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.brand === activeBrand);

  const noProducts = filtered.length === 0;

  return (
    <section id="ponuda" className="section-anchor bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-10">
            <span className="inline-block text-brand-teal-light text-xs font-bold tracking-widest uppercase mb-3">Naša ponuda</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3">
              Odaberite klima uređaj po želji
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Svaki uređaj dolazi sa kompletnom profesionalnom ugradnjom. Nema skrivenih troškova.
            </p>
          </div>
        </ScrollReveal>

        {/* Brand filter bar */}
        <ScrollReveal variant="fade-in" duration={800} delay={150}>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 border ${activeBrand === brand
                    ? 'bg-brand-navy text-white border-brand-navy shadow-md'
                    : 'bg-white text-brand-navy border-brand-navy/20 hover:border-brand-teal-light hover:text-brand-teal-light'
                  }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Product grid */}
        {noProducts ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Package size={48} className="mb-4 opacity-40" />
            <p className="text-lg font-medium">Ponuda za {activeBrand} dolazi uskoro</p>
            <p className="text-sm mt-1">Kontaktirajte nas za više informacija.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
