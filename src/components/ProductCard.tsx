import { Wifi, Thermometer, Shield, Zap, Star } from 'lucide-react';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onReserve: (brand: string) => void;
};

const energyColor: Record<string, string> = {
  'A+++': 'bg-emerald-500',
  'A++': 'bg-green-500',
  'A+': 'bg-lime-500',
};

export default function ProductCard({ product, onReserve }: ProductCardProps) {
  return (
    <div className="relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#10375c] to-[#00a896]" />

      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 right-4 bg-[#00a896] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
          {product.badge}
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* Brand & energy label */}
        <div className="flex items-start justify-between mb-1">
          <span className="text-[10px] font-bold tracking-widest text-[#028090] uppercase">{product.brand}</span>
          <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${energyColor[product.energy] ?? 'bg-gray-400'}`}>
            {product.energy}
          </span>
        </div>

        {/* Model name */}
        <h3 className="text-gray-900 font-bold text-base mb-3 leading-tight">{product.model}</h3>

        {/* Specs */}
        <div className="flex flex-col gap-1.5 mb-4">
          <div className="flex items-center gap-2 text-gray-600 text-xs">
            <Thermometer size={13} className="text-[#028090] flex-shrink-0" />
            <span>Grijanje do {product.spec.split(',')[0]}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-xs">
            <Zap size={13} className="text-[#028090] flex-shrink-0" />
            <span>{product.spec.split(', ').slice(1).join(', ')}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-xs">
            <Wifi size={13} className="text-[#028090] flex-shrink-0" />
            <span>WiFi upravljanje</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-xs">
            <Shield size={13} className="text-[#028090] flex-shrink-0" />
            <span>Garancija: {product.warranty}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 pt-3 mb-3 mt-auto">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">Cijena sa ugradnjom</p>
              <p className="text-2xl font-extrabold text-[#10375c]">{product.price} <span className="text-base font-semibold">KM</span></p>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
          </div>
        </div>

        {/* Inclusion note */}
        <p className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 rounded-lg px-2.5 py-1.5 mb-3 text-center">
          Bez dodatnih troškova – u cijenu je uključena i ugradnja!
        </p>

        {/* CTA */}
        <button
          onClick={() => onReserve(product.brand)}
          className="w-full bg-gradient-to-r from-[#10375c] to-[#028090] hover:from-[#028090] hover:to-[#00a896] text-white font-semibold py-2.5 rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg group-hover:scale-[1.02]"
        >
          Rezervišite uz Montažu
        </button>
      </div>
    </div>
  );
}
