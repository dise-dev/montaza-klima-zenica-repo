import { Image as ImageIcon } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const GALLERY_IMAGES = [
  { src: 'gallery/Azuri-outdoor-unit.jpg', alt: 'Klima Azuri vanjska jedinica' },
  { src: 'gallery/Azuri-indoor-unit.jpg', alt: 'Klima Azuri unutarnja jedinica' },
  { src: 'gallery/Gree-outdoor-unit.jpg', alt: 'Klima Gree vanjska jedinica' },
  { src: 'gallery/Gree-indoor-unit.jpg', alt: 'Klima Gree unutarnja jedinica' },
  { src: 'gallery/Gree-outdoor-unit-kineski.jpg', alt: 'Klima Gree vanjska jedinica kineski' },
  { src: 'gallery/HiSense-indoor-unit.jpg', alt: 'Klima HiSense unutarnja jedinica' },
  { src: 'gallery/TCL-outdoor-unit.jpg', alt: 'Klima TCL vanjska jedinica' },
  { src: 'gallery/Midea-indoor-unit.jpg', alt: 'Klima Midea unutarnja jedinica' },
  { src: 'gallery/Tesla-outdoor-unit.jpg', alt: 'Klima Tesla vanjska jedinica'   },
];

export default function Gallery() {
  return (  
    <section id="galerija" className="section-anchor bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-10">
            <span className="inline-block text-brand-teal-light text-xs font-bold tracking-widest uppercase mb-3">Galerija</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3">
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
            <ScrollReveal key={idx} variant="zoom-in" duration={500} delay={idx * 50} className={idx === 8 ? 'hidden sm:block' : ''}>
              <div
                className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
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
              className="relative rounded-3xl overflow-hidden border-4 border-brand-navy shadow-2xl bg-black"
              style={{ aspectRatio: '9/16' }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-brand-navy rounded-b-2xl z-20" />
              <video
                className="absolute inset-0 w-full h-full object-cover"
                controls
                playsInline
                preload="none"
                poster="/og-image.jpg"
              >
                <source src="/montaza-klima-zenica-video.mp4" type="video/mp4" />
              </video>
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
