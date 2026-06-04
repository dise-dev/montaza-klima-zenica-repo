import { useState } from 'react';
import { Mail, Lock, Phone, User, MessageSquare, X, MapPin, Home } from 'lucide-react';
import { supabase } from '../lib/supabase';

const CITIES = ['Zenica', 'Sarajevo', 'Kakanj', 'Travnik', 'Busovača', 'Visoko'];

type ContactPageProps = {
  preselectedBrand?: string;
  preselectedModel?: string;
  preselectedPrice?: number;
  onClose: () => void;
};

export default function ContactPage({ preselectedBrand, preselectedModel, preselectedPrice, onClose }: ContactPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(CITIES[0]);
  const [serviceCategory, setServiceCategory] = useState('Kupovina i ugradnja nove klime');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const serviceOptions = [
    'Kupovina i ugradnja nove klime',
    'Servis i punjenje',
    'Čišćenje i dezinfekcija',
    'Dijagnostika i kvarovi',
  ];

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isLogin) {
        const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
        if (signInErr) throw signInErr;
      } else {
        const { error: signUpErr } = await supabase.auth.signUp({ email, password });
        if (signUpErr) throw signUpErr;
      }
      setEmail('');
      setPassword('');
    } catch (err) {
      setError((err as Error).message || 'Greška pri autentifikaciji');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !city) {
      setError('Popunite sva obavezna polja.');
      return;
    }

    setError('');
    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();

    const order = {
      user_id: user?.id ?? null,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city,
      service_category: serviceCategory,
      ac_brand: preselectedBrand || null,
      ac_model: preselectedModel || null,
      ac_price: preselectedPrice ?? null,
      message: message.trim(),
    };

    const { error: dbErr } = await supabase.from('orders').insert([order]);
    setSubmitting(false);

    if (dbErr) {
      setError('Greška pri slanju. Pokušajte ponovo.');
      return;
    }

    setSuccess(true);
    setName('');
    setPhone('');
    setAddress('');
    setMessage('');
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 3000);
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-lg transition"
          aria-label="Zatvori"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left: Auth */}
          <div className="p-8 md:border-r border-gray-100 bg-gradient-brand">
            <h2 className="text-2xl font-bold text-white mb-1">Nalog</h2>
            <p className="text-white/60 text-sm mb-6">
              Prijavite se ili kreirajte nalog za bržu komunikaciju
            </p>

            <div className="flex gap-2 mb-6">
              <button
                onClick={() => { setIsLogin(true); setError(''); }}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition ${
                  isLogin
                    ? 'bg-white text-brand-navy'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                }`}
              >
                Prijava
              </button>
              <button
                onClick={() => { setIsLogin(false); setError(''); }}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition ${
                  !isLogin
                    ? 'bg-white text-brand-navy'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                }`}
              >
                Registracija
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-white/70 text-xs font-bold uppercase tracking-wide block mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="email"
                    placeholder="vaš@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:bg-white/15 focus:border-white/40 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 text-xs font-bold uppercase tracking-wide block mb-1.5">
                  Lozinka
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:bg-white/15 focus:border-white/40 transition"
                  />
                </div>
              </div>

              {error && <p className="text-red-300 text-xs">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-white text-brand-navy font-bold py-3 rounded-lg text-sm transition-all hover:shadow-lg disabled:opacity-60 mt-2"
              >
                {submitting ? 'Obrađujem...' : isLogin ? 'Prijavite se' : 'Kreirajte nalog'}
              </button>
            </form>
          </div>

          {/* Right: Order form */}
          <div className="p-8">
            <h2 id="contact-dialog-title" className="text-2xl font-bold text-brand-navy mb-1">Naručite uz montažu</h2>
            <p className="text-gray-500 text-sm mb-6">
              Popunite formu i mi ćemo vas kontaktirati za dogovor termina
            </p>

            {preselectedBrand && (
              <div className="bg-brand-teal-light/10 border border-brand-teal-light/20 rounded-lg px-3 py-2 text-xs text-brand-teal mb-4">
                Odabrani uređaj: <span className="font-bold">{preselectedBrand} {preselectedModel}</span>
                {preselectedPrice != null && (
                  <span className="ml-2 font-bold">{preselectedPrice} KM</span>
                )}
              </div>
            )}

            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <MessageSquare size={32} className="text-emerald-600" />
                </div>
                <p className="text-emerald-600 font-bold text-lg mb-1">Hvala!</p>
                <p className="text-gray-500 text-sm">
                  Vaša narudžba je primljena. Kontaktirat ćemo vas uskoro.
                </p>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="flex flex-col gap-3.5">
                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Ime *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Vaše ime"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Telefon *
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="062 XXX XXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Adresa *
                  </label>
                  <div className="relative">
                    <Home size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Ulica i broj"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Grad *
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full border border-gray-200 text-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition bg-white appearance-none"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Vrsta usluge
                  </label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full border border-gray-200 text-gray-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition bg-white"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
                    Poruka
                  </label>
                  <textarea
                    placeholder="Postavite pitanje o cijenama, montaži ili detaljno opišite problem sa postojećom klimom..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition resize-none"
                  />
                </div>

                {error && <p className="text-red-500 text-xs">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-brand hover:bg-gradient-brand-hover text-white font-bold py-3 rounded-lg text-sm transition-all disabled:opacity-60"
                >
                  {submitting ? 'Šalje se...' : 'Pošalji narudžbu'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
