import { useState, useEffect } from 'react';
import { Star, MessageSquare, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Review } from '../lib/supabase';
import ScrollReveal from './ScrollReveal';

const SEED_REVIEWS: Review[] = [
  { id: 's1', name: 'Amir Hadžić', rating: 5, comment: 'Izuzetno profesionalna ekipa! Montaža je obavljena brzo i uredno. Klima radi savršeno, toplo preporučujem!', created_at: '2024-06-10T10:00:00Z' },
  { id: 's2', name: 'Selma Kovačević', rating: 5, comment: 'Odlična usluga po fer cijeni. Momci su stigli na vrijeme, sve objasnili i ostavili prostor čistim. 5 zvjezdica!', created_at: '2024-07-03T14:30:00Z' },
  { id: 's3', name: 'Nedžad Bašić', rating: 5, comment: 'Veoma sam zadovoljan. Tražio sam nekoliko ponuda i ova je bila najpovoljnija uz ugradnju. Klima grije odlično i po -15°C.', created_at: '2024-08-15T09:20:00Z' },
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [name, setName] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadReviews() {
      const { data } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (data && data.length > 0) {
        setReviews([...SEED_REVIEWS, ...data]);
      }
    }
    loadReviews();
  }, []);

  const top5Star = reviews.filter((r) => r.rating === 5).slice(0, 3);
  const rest = reviews.filter((r) => !top5Star.find((t) => t.id === r.id));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setError('Unesite ime i komentar.');
      return;
    }
    setSubmitting(true);
    setError('');
    const newReview = { name: name.trim(), rating, comment: comment.trim() };
    const { data, error: dbErr } = await supabase.from('reviews').insert([newReview]).select().single();
    setSubmitting(false);
    if (dbErr) {
      setError('Greška pri slanju. Pokušajte ponovo.');
      return;
    }
    if (data) setReviews((prev) => [data, ...prev]);
    setName('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="recenzije" className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal variant="fade-up" duration={700}>
          <div className="text-center mb-12">
            <span className="inline-block text-[#00a896] text-xs font-bold tracking-widest uppercase mb-3">Recenzije</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10375c] mb-3">
              Šta kažu naši klijenti?
            </h2>
          </div>
        </ScrollReveal>

        {/* Top 3 pinned */}
        {top5Star.length > 0 && (
          <div className="mb-10">
            <ScrollReveal variant="fade-in" duration={500}>
              <div className="flex items-center gap-2 mb-4">
                <Award size={16} className="text-[#00a896]" />
                <span className="text-xs font-bold text-[#028090] uppercase tracking-widest">Istaknute recenzije</span>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {top5Star.map((r, idx) => (
                <ScrollReveal key={r.id} variant="fade-up" duration={600} delay={idx * 100}>
                  <ReviewCard review={r} featured />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

        {/* Rest */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {rest.map((r, idx) => (
              <ScrollReveal key={r.id} variant="fade-up" duration={600} delay={idx * 100}>
                <ReviewCard review={r} />
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Submit form */}
        <ScrollReveal variant="fade-up" duration={800} delay={200}>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 max-w-xl mx-auto">
            <div className="flex items-center gap-2 mb-5">
              <MessageSquare size={18} className="text-[#00a896]" />
              <h3 className="font-bold text-[#10375c] text-lg">Ostavite recenziju</h3>
            </div>

            {submitted ? (
              <div className="text-center py-6">
                <div className="text-emerald-500 text-4xl mb-2">✓</div>
                <p className="text-emerald-600 font-semibold">Hvala na recenziji!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Vaše ime"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#00a896] focus:ring-1 focus:ring-[#00a896] transition"
                />
                <div>
                  <p className="text-xs text-gray-500 mb-1.5">Ocjena:</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(s)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          size={28}
                          className={`transition-colors ${s <= (hoverRating || rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  placeholder="Vaš komentar..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#00a896] focus:ring-1 focus:ring-[#00a896] transition resize-none"
                />
                {error && <p className="text-red-500 text-xs">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-to-r from-[#10375c] to-[#028090] hover:from-[#028090] hover:to-[#00a896] text-white font-semibold py-3 rounded-xl text-sm transition-all disabled:opacity-60"
                >
                  {submitting ? 'Šalje se...' : 'Pošaljite recenziju'}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ReviewCard({ review, featured }: { review: Review; featured?: boolean }) {
  const date = new Date(review.created_at).toLocaleDateString('bs-BA', { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <div
      className={`rounded-2xl p-5 ${
        featured
          ? 'bg-gradient-to-br from-[#10375c] to-[#028090] text-white shadow-xl border border-white/10'
          : 'bg-white text-gray-800 shadow border border-gray-100'
      }`}
    >
      <div className="flex items-center gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < review.rating ? 'text-amber-400 fill-amber-400' : featured ? 'text-white/20' : 'text-gray-200'}
          />
        ))}
      </div>
      <p className={`text-sm leading-relaxed mb-4 ${featured ? 'text-white/85' : 'text-gray-600'}`}>
        "{review.comment}"
      </p>
      <div className="flex items-center justify-between">
        <span className={`font-bold text-sm ${featured ? 'text-white' : 'text-[#10375c]'}`}>{review.name}</span>
        <span className={`text-xs ${featured ? 'text-white/50' : 'text-gray-400'}`}>{date}</span>
      </div>
    </div>
  );
}
