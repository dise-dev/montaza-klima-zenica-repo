import { Play, Image as ImageIcon } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const GALLERY_IMAGES = [
  { src: 'https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Montaža klima uređaja' },
  { src: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Unutarnja jedinica' },
  { src: 'https://images.pexels.com/photos/4489750/pexels-photo-4489750.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Vanjska jedinica' },
  { src: 'https://images.pexels.com/photos/7218530/pexels-photo-7218530.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Servisiranje klime' },
  { src: 'https://images.pexels.com/photos/6863179/pexels-photo-6863179.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Čišćenje klima uređaja' },
  { src: 'https://images.pexels.com/photos/4489751/pexels-photo-4489751.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Profesionalna ugradnja' },
  { src: 'https://images.pexels.com/photos/7218008/pexels-photo-7218008.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Stambena ugradnja' },
  { src: 'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Poslovni prostor' },
  { src: 'https://images.pexels.com/photos/7218535/pexels-photo-7218535.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Detalji montaže' },
];

export default function Gallery() {
  return (
    <section id="galerija" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-10">
            <span className="inline-block text-[#00a896] text-xs font-bold tracking-widest uppercase mb-3">Galerija</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10375c] mb-3">
              Uvjerite se u kvalitet naših usluga
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Uspješne montaže naših klijenata — profesionalan rad, uredna izvedba.
            </p>
          </div>
        </ScrollReveal>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {GALLERY_IMAGES.map((img, idx) => (
            <ScrollReveal key={idx} variant="zoom-in" duration={500} delay={idx * 50}>
              <div
                className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10375c]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <div className="flex items-center gap-1.5">
                    <ImageIcon size={12} className="text-white" />
                    <span className="text-white text-xs font-medium">{img.alt}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Video showcase */}
        <ScrollReveal variant="zoom-in" duration={800} delay={100}>
          <div className="max-w-sm mx-auto">
            <div
              className="relative rounded-3xl overflow-hidden border-4 border-[#10375c] shadow-2xl"
              style={{ aspectRatio: '9/16', background: 'linear-gradient(135deg, #10375c, #028090)' }}
            >
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#10375c] rounded-b-2xl z-20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                  <Play size={28} className="text-white ml-1" />
                </div>
                <p className="text-white font-bold text-sm mb-2 leading-tight">
                  Pogledajte naš rad na terenu
                </p>
                <p className="text-white/60 text-xs leading-relaxed">
                  Video prikaz montaže klima uređaja
                </p>
                <div className="mt-4 flex gap-1 justify-center">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`rounded-full bg-white ${i === 0 ? 'w-4 h-1.5' : 'w-1.5 h-1.5'} opacity-${i === 0 ? '100' : '40'}`} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-center text-gray-400 text-xs mt-3 font-medium">
              Video prikaz — snimljeno na terenu
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
