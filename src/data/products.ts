export type Product = {
  id: number;
  brand: string;
  model: string;
<<<<<<< HEAD
  heatingMinC: number;
  kw: number;
  areaSqm: number;
  wifi: boolean;
=======
  spec: string;
>>>>>>> 334f1d59a1d54a1f18f14a429fb0f51ffe8c334f
  price: number;
  warranty: string;
  energy: string;
  badge?: string;
};

export const BRANDS = ['SVI BRENDOVI', 'GREE', 'HISENSE', 'AZURI', 'TCL', 'TESLA', 'MITSUBISHI', 'VIVAX'];

export const PRODUCTS: Product[] = [
<<<<<<< HEAD
  { id: 1, brand: 'TESLA', model: 'Inverter', heatingMinC: -20, kw: 12, areaSqm: 30, wifi: true, price: 980, warranty: '2 Godine', energy: 'A+++' },
  { id: 2, brand: 'TESLA', model: 'Inverter Eco', heatingMinC: -15, kw: 12, areaSqm: 30, wifi: true, price: 940, warranty: '2 Godine', energy: 'A++' },
  { id: 3, brand: 'AZURI', model: 'Inverter Naturalux', heatingMinC: -25, kw: 18, areaSqm: 50, wifi: true, price: 1850, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 4, brand: 'AZURI', model: 'Inverter Naturalux', heatingMinC: -22, kw: 12, areaSqm: 35, wifi: true, price: 1300, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 5, brand: 'AZURI', model: 'Inverter Supra', heatingMinC: -22, kw: 12, areaSqm: 35, wifi: true, price: 1400, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 6, brand: 'HISENSE', model: 'Inverter Expert Smart', heatingMinC: -20, kw: 12, areaSqm: 35, wifi: true, price: 1150, warranty: '5 Godina', energy: 'A+++' },
  { id: 7, brand: 'TCL', model: 'Inverter', heatingMinC: -20, kw: 12, areaSqm: 35, wifi: true, price: 970, warranty: '5 Godina', energy: 'A+++' },
  { id: 8, brand: 'TCL', model: 'Inverter', heatingMinC: -20, kw: 18, areaSqm: 50, wifi: true, price: 1350, warranty: '5 Godina', energy: 'A+++' },
  { id: 9, brand: 'GREE', model: 'Inverter Cosmo Regular', heatingMinC: -25, kw: 12, areaSqm: 35, wifi: true, price: 1500, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 10, brand: 'GREE', model: 'Inverter Cosmo Economical', heatingMinC: -15, kw: 18, areaSqm: 50, wifi: true, price: 1950, warranty: '3 Godine', energy: 'A+++' },
=======
  { id: 1, brand: 'TESLA', model: 'Inverter', spec: '-20°C, 12ka (do 30 m²), WiFi', price: 980, warranty: '2 Godine', energy: 'A+++' },
  { id: 2, brand: 'TESLA', model: 'Inverter Eco', spec: '-15°C, 12ka (do 30 m²), WiFi', price: 940, warranty: '2 Godine', energy: 'A++' },
  { id: 3, brand: 'AZURI', model: 'Inverter Naturalux', spec: '-25°C, 18ka (do 50 m²), WiFi', price: 1850, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 4, brand: 'AZURI', model: 'Inverter Naturalux', spec: '-22°C, 12ka (do 35 m²), WiFi', price: 1300, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 5, brand: 'AZURI', model: 'Inverter Supra', spec: '-22°C, 12ka (do 35 m²), WiFi', price: 1400, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 6, brand: 'HISENSE', model: 'Inverter Expert Smart', spec: '-20°C, 12ka (do 35 m²), WiFi', price: 1150, warranty: '5 Godina', energy: 'A+++' },
  { id: 7, brand: 'TCL', model: 'Inverter', spec: '-20°C, 12ka (do 35 m²), WiFi', price: 970, warranty: '5 Godina', energy: 'A+++' },
  { id: 8, brand: 'TCL', model: 'Inverter', spec: '-20°C, 18ka (do 50 m²), WiFi', price: 1350, warranty: '5 Godina', energy: 'A+++' },
  { id: 9, brand: 'GREE', model: 'Inverter Cosmo Regular', spec: '-25°C, 12ka (do 35 m²), WiFi', price: 1500, warranty: '3 Godine', energy: 'A+++', badge: 'Vanjski grijač' },
  { id: 10, brand: 'GREE', model: 'Inverter Cosmo Economical', spec: '-15°C, 18ka (do 50 m²), WiFi', price: 1950, warranty: '3 Godine', energy: 'A+++' },
>>>>>>> 334f1d59a1d54a1f18f14a429fb0f51ffe8c334f
];
