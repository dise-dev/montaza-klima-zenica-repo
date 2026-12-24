import { useEffect, useRef, useState } from 'react';
import {
  BRAND_OPTIONS,
  PRODUCTS,
  brandLogoSrc,
  type CatalogBrand,
} from '../data/products';
import ProductCard from './ProductCard';
import { ArrowUp, Check, ChevronRight, Package } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type ProductCatalogProps = {
  onReserve: (brand: string, model: string, price: number) => void;
};

export default function ProductCatalog({ onReserve }: ProductCatalogProps) {
  const [selectedBrand, setSelectedBrand] = useState<CatalogBrand | null>(null);
  const brandListRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const filtered = selectedBrand
    ? PRODUCTS.filter((p) => p.brand === selectedBrand)
    : [];

  const showProductGrid = selectedBrand !== null;
  const noProducts = showProductGrid && filtered.length === 0;

  const selectedOption = selectedBrand
    ? BRAND_OPTIONS.find((option) => option.brand === selectedBrand)
    : null;

  const [expandedProductId, setExpandedProductId] = useState<number | null>(null);
  const equalRowHeight = expandedProductId === null;

  useEffect(() => {
    if (selectedBrand && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedBrand]);

  useEffect(() => {
    setExpandedProductId(null);
  }, [selectedBrand]);

  const handleSelectBrand = (brand: CatalogBrand) => {
    setSelectedBrand((prev) => (prev === brand ? null : brand));
  };

  const handleBackToBrands = () => {
    setSelectedBrand(null);
    brandListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

        {/* Responsive brand logo pickers (1 col on mobile, 2 cols on tablet, 4x2 grid on desktop) */}
        <ScrollReveal variant="fade-in" duration={800} delay={150}>
          <div ref={brandListRef} className="mb-8 scroll-mt-24">
            <p className="text-center text-sm font-medium text-gray-600 mb-5">
              Odaberite brend da vidite ponudu
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 lg:gap-4 max-w-xs sm:max-w-2xl lg:max-w-6xl mx-auto">
              {BRAND_OPTIONS.map((option) => {
                const isSelected = selectedBrand === option.brand;
                return (
                  <button
                    key={option.brand}
                    type="button"
                    onClick={() => handleSelectBrand(option.brand)}
                    aria-pressed={isSelected}
                    aria-label={option.label}
                    className={`group relative w-full flex items-center justify-center px-5 py-3.5 lg:py-5 rounded-xl bg-white transition-all duration-200 border ${
                      isSelected
                        ? 'border-brand-teal-light ring-2 ring-brand-teal-light/30 shadow-md'
                        : 'border-brand-navy/15 shadow-sm hover:border-brand-teal-light/60 hover:shadow-md lg:hover:-translate-y-0.5'
                    }`}
                  >
                    <img
                      src={brandLogoSrc(option.logo)}
                      alt={option.label}
                      width={240}
                      height={64}
                      className="h-10 w-[150px] lg:w-[136px] xl:h-11 xl:w-[156px] object-contain select-none transition-transform duration-200 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span
                      className={`absolute right-4 lg:right-3 xl:right-4 flex items-center justify-center w-6 h-6 rounded-full transition-colors ${
                        isSelected
                          ? 'bg-brand-teal-light text-white'
                          : 'text-gray-400 group-hover:text-brand-teal-light'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected ? <Check size={14} /> : <ChevronRight size={16} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {!showProductGrid && (
          <p className="text-center text-gray-400 text-sm py-4">
            Kliknite na brend iznad da pregledate klima uređaje.
          </p>
        )}

        {showProductGrid && (
          <div ref={resultsRef} className="scroll-mt-24 pt-2">
            {selectedOption && (
              <div className="flex items-center justify-between gap-3 mb-6 pb-3.5 border-b border-gray-200">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Odabrani brend
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-brand-navy">
                    {selectedOption.label}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleBackToBrands}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-brand-navy bg-white border border-brand-navy/20 hover:border-brand-teal-light hover:text-brand-teal-light transition-colors"
                >
                  <ArrowUp size={14} />
                  Promijeni brend
                </button>
              </div>
            )}

            {noProducts ? (
              <div className="flex flex-col items-center justify-center py-16 text-gray-400 text-center">
                <Package size={48} className="mb-4 opacity-40" />
                <p className="text-lg font-medium">
                  Ponuda za {selectedOption?.label ?? selectedBrand} dolazi uskoro
                </p>
                <p className="text-sm mt-1">Kontaktirajte nas za više informacija.</p>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 ${equalRowHeight ? 'items-stretch' : 'items-start'}`}
              >
                {filtered.map((product, idx) => (
                  <ScrollReveal
                    key={product.id}
                    variant="fade-up"
                    duration={600}
                    delay={idx * 50}
                    className={equalRowHeight ? 'h-full' : undefined}
                  >
                    <ProductCard
                      product={product}
                      onReserve={onReserve}
                      detailsOpen={expandedProductId === product.id}
                      onDetailsOpenChange={() =>
                        setExpandedProductId((id) => (id === product.id ? null : product.id))
                      }
                      equalRowHeight={equalRowHeight}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
