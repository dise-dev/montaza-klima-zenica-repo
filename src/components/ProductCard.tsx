import { ChevronDown } from 'lucide-react';
import type { Product } from '../data/products';
import { productDisplayName, productImageSrc } from '../data/products';

type ProductCardProps = {
  product: Product;
  onReserve: (brand: string, model: string, price: number) => void;
  detailsOpen: boolean;
  onDetailsOpenChange: () => void;
  /** Kad su svi detalji zatvoreni — kartice u redu imaju istu visinu (grid stretch). */
  equalRowHeight: boolean;
};

const energyColor: Record<string, string> = {
  'A+++': 'bg-emerald-500',
  'A++': 'bg-green-500',
  'A+': 'bg-lime-500',
};

export default function ProductCard({
  product,
  onReserve,
  detailsOpen,
  onDetailsOpenChange,
  equalRowHeight,
}: ProductCardProps) {
  const displayName = productDisplayName(product);

  return (
    <div
      className={`relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group ${equalRowHeight ? 'h-full' : ''}`}
    >
      <div className="h-1 w-full bg-gradient-card-bar" />

      {product.badge && (
        <div className="absolute top-4 right-4 z-10 bg-brand-teal-light text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
          {product.badge}
        </div>
      )}

      <div className="relative aspect-[4/3] bg-gray-50">
        <img
          src={productImageSrc(product.image)}
          alt={`${product.brand} ${displayName}`}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <span className="text-[10px] font-bold tracking-widest text-brand-teal uppercase">{product.brand}</span>
          <span
            className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${energyColor[product.energy] ?? 'bg-gray-400'}`}
          >
            {product.energy}
          </span>
        </div>

        <h3 className="text-gray-900 font-bold text-base mb-2 leading-tight min-h-[2.5rem]">{displayName}</h3>
        <ul
          className={`text-xs font-bold text-gray-800 mb-4 space-y-1 list-disc pl-4 leading-snug ${equalRowHeight ? 'flex-1' : ''}`}
        >
          <li>
            Grijanje do {product.heatingMinC}°C (ljeti hladi do +{product.coolingMaxC}°C, zimi grije do {product.heatingMinC}°C)
          </li>
          <li>Zagrijava prostor do {product.areaSqm} m²</li>
          <li>
            {product.outdoorHeaterLabel ??
              (product.outdoorHeater ? 'Posjeduje vanjski grijač' : 'Ne posjeduje vanjski grijač')}
          </li>
        </ul>

        <div className="mt-auto flex flex-col">
          <div className="border-t border-gray-100 pt-3 mb-3">
            <p className="text-[10px] text-gray-400 uppercase tracking-wide">Cijena sa ugradnjom</p>
            <p className="text-2xl font-extrabold text-brand-navy">
              {product.price} <span className="text-base font-semibold">KM</span>
            </p>
          </div>

          <p className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 rounded-lg px-2.5 py-1.5 mb-3 text-center">
            Bez dodatnih troškova – u cijenu je uključena i ugradnja!
          </p>

          <button
            type="button"
            onClick={onDetailsOpenChange}
            aria-expanded={detailsOpen}
            className="w-full flex items-center justify-center gap-1.5 border border-brand-navy/15 text-brand-navy font-semibold py-2.5 rounded-xl text-sm transition-all duration-200 hover:bg-gray-50 mb-2"
          >
            {detailsOpen ? 'Sakrij detalje' : 'Prikaži detalje'}
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${detailsOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {detailsOpen && (
            <div className="mb-3 text-xs text-gray-600 leading-relaxed space-y-3 max-h-56 overflow-y-auto pr-1">
              {product.details.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => onReserve(product.brand, displayName, product.price)}
            className="w-full bg-gradient-brand hover:bg-gradient-brand-hover text-white font-semibold py-2.5 rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg group-hover:scale-[1.02]"
          >
            Naruči uz montažu
          </button>
        </div>
      </div>
    </div>
  );
}
