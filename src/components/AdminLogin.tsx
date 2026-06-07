import { useState } from 'react';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { supabase, ADMIN_EMAIL } from '../lib/supabase';
import Logo from './Logo';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setError('Pristup dozvoljen samo administratoru.');
      return;
    }

    setSubmitting(true);
    try {
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInErr) throw signInErr;
    } catch (err) {
      setError((err as Error).message || 'Greška pri prijavi.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(e: React.MouseEvent) {
    e.preventDefault();
    setError('');

    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setError('Registracija dozvoljena samo za admin email.');
      return;
    }
    if (!password) {
      setError('Unesite lozinku.');
      return;
    }

    setSubmitting(true);
    try {
      const { error: signUpErr } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (signUpErr) throw signUpErr;
      setError('');
      alert('Nalog kreiran. Sada se možete prijaviti.');
    } catch (err) {
      setError((err as Error).message || 'Greška pri registraciji.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-brand flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
        <div className="flex flex-col items-center mb-8">
          <Logo size={64} />
          <h1 className="text-2xl font-extrabold text-brand-navy mt-4">Administracija</h1>
          <p className="text-gray-500 text-sm mt-1">Prijavite se za pristup upravljačkoj ploči</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="admin@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-700 text-xs font-bold uppercase tracking-wide block mb-1.5">
              Lozinka
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-brand-teal-light focus:ring-1 focus:ring-brand-teal-light transition"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              <AlertCircle size={14} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-gradient-brand hover:bg-gradient-brand-hover text-white font-bold py-3 rounded-lg text-sm transition-all disabled:opacity-60 mt-2"
          >
            {submitting ? 'Prijavljivanje...' : 'Prijavite se'}
          </button>

          <button
            type="button"
            onClick={handleRegister}
            disabled={submitting}
            className="w-full border border-gray-200 text-gray-600 hover:border-brand-teal-light hover:text-brand-teal font-semibold py-3 rounded-lg text-sm transition-all disabled:opacity-60"
          >
            Registracija
          </button>
        </form>

        <a
          href="/"
          className="block text-center text-gray-400 hover:text-brand-teal text-xs mt-6 transition-colors"
        >
          Nazad na početnu
        </a>
      </div>
    </div>
  );
}
