import { Mail, Phone, MapPin, Facebook } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(135deg, #10375c 0%, #1b4365 60%, #028090 100%)' }} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Logo size={48} />
              <div>
                <p className="text-white font-bold text-base tracking-widest uppercase">MONTAŽA KLIMA</p>
                <p className="text-[#00a896] font-semibold text-sm tracking-widest uppercase">ZENICA</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Profesionalna montaža, servis i prodaja klima uređaja u Zenici i okolini.
              Vaš komfor — naš prioritet.
            </p>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 tracking-wide">Kontaktirajte nas:</h3>
            <div className="flex flex-col gap-4">
              <a
                href="https://www.facebook.com/zdravljeikvaliteta"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-[#00a896] transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/5 group-hover:bg-[#00a896]/20 border border-white/10 flex items-center justify-center transition-colors">
                  <Facebook size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/40">Facebook</p>
                  <p className="text-sm font-medium">Montaza klima-Zenica</p>
                </div>
              </a>

              <a
                href="mailto:montazaklimazenica@gmail.com"
                className="flex items-center gap-3 text-white/70 hover:text-[#00a896] transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/5 group-hover:bg-[#00a896]/20 border border-white/10 flex items-center justify-center transition-colors">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/40">Email</p>
                  <p className="text-sm font-medium">montazaklimazenica@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/38762053335"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-[#00a896] transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/5 group-hover:bg-[#00a896]/20 border border-white/10 flex items-center justify-center transition-colors">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/40">WhatsApp</p>
                  <p className="text-sm font-medium">062 053 335</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-white/70">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/40">Lokacija</p>
                  <p className="text-sm font-medium">Zenica, BiH</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 tracking-wide">Naše usluge:</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                'Prodaja i ugradnja klima',
                'Servis i punjenje freonom',
                'Čišćenje i dezinfekcija',
                'Dijagnostika i popravak',
                'Savjetovanje i ponude',
              ].map((s) => (
                <li key={s} className="flex items-center gap-2 text-white/60 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00a896] flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Montaža Klima-Zenica. Sva prava zadržana.
          </p>
          <p className="text-white/30 text-xs">Zenica, Bosna i Hercegovina</p>
        </div>
      </div>
    </footer>
  );
}
