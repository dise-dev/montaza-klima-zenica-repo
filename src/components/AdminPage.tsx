import { useState, useEffect } from 'react';
import {
  ArrowLeft, Package, Phone, MapPin, Home, RefreshCw, Check,
  Clock, AlertCircle, LogOut, Star, Award, MessageSquare,
} from 'lucide-react';
import { supabase, ADMIN_EMAIL } from '../lib/supabase';
import type { Order, Review } from '../lib/supabase';

// ─── helpers ────────────────────────────────────────────────────────────────

const STATUS_OPTIONS = ['Na čekanju', 'Kontaktirano', 'Završeno'];

const statusColor: Record<string, string> = {
  'Na čekanju': 'bg-amber-100 text-amber-700 border-amber-200',
  'Kontaktirano': 'bg-blue-100 text-blue-700 border-blue-200',
  'Završeno': 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const statusIcon: Record<string, React.ReactNode> = {
  'Na čekanju': <Clock size={12} />,
  'Kontaktirano': <AlertCircle size={12} />,
  'Završeno': <Check size={12} />,
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}/${d.getFullYear()}`;
}

const MAX_FEATURED = 3;

// ─── main component ─────────────────────────────────────────────────────────

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'reviews'>('orders');

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = '/admin';
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-brand py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <a
              href="/"
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-3 transition-colors"
            >
              <ArrowLeft size={16} />
              Nazad na početnu
            </a>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Administracija</h1>
            <p className="text-white/60 text-sm mt-1">Upravljanje narudžbama i recenzijama</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors"
          >
            <LogOut size={16} />
            Odjavi se
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto mt-5 flex gap-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-bold transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-brand-navy'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            <Package size={15} />
            Narudžbe
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-bold transition-all ${
              activeTab === 'reviews'
                ? 'bg-white text-brand-navy'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            <Star size={15} />
            Recenzije
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'orders' ? <OrdersTab /> : <ReviewsTab />}
      </div>
    </div>
  );
}

// ─── orders tab ─────────────────────────────────────────────────────────────

function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('Sve');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => { loadOrders(); }, []);

  async function loadOrders() {
    setLoading(true);
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setOrders(data);
    setLoading(false);
  }

  async function updateStatus(id: string, newStatus: string) {
    setUpdatingId(id);
    const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', id);
    if (!error) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
    }
    setUpdatingId(null);
  }

  const filtered = filterStatus === 'Sve' ? orders : orders.filter((o) => o.status === filterStatus);
  const stats = {
    total: orders.length,
    cekanje: orders.filter((o) => o.status === 'Na čekanju').length,
    kontaktirano: orders.filter((o) => o.status === 'Kontaktirano').length,
    zavrseno: orders.filter((o) => o.status === 'Završeno').length,
  };

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Ukupno', value: stats.total, color: 'bg-gray-100 text-gray-700 border-gray-200' },
          { label: 'Na čekanju', value: stats.cekanje, color: 'bg-amber-50 text-amber-700 border-amber-200' },
          { label: 'Kontaktirano', value: stats.kontaktirano, color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { label: 'Završeno', value: stats.zavrseno, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border px-4 py-3 ${s.color}`}>
            <p className="text-2xl font-extrabold">{s.value}</p>
            <p className="text-xs font-medium opacity-70">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          {['Sve', ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                filterStatus === s
                  ? 'bg-brand-navy text-white border-brand-navy'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-teal-light'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          onClick={loadOrders}
          disabled={loading}
          className="flex items-center gap-1.5 text-sm text-brand-teal hover:text-brand-teal-light font-semibold transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Osvježi
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <RefreshCw size={32} className="text-brand-teal animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <Package size={48} className="mb-4 opacity-40" />
          <p className="text-lg font-medium">Nema narudžbi</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusColor[order.status] ?? 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {statusIcon[order.status]}
                    {order.status}
                  </span>
                  {order.ac_brand && (
                    <span className="inline-flex items-center gap-1 bg-brand-teal-light/10 text-brand-teal text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      <Package size={10} />
                      {order.ac_brand}
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-400">{formatDate(order.created_at)}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide font-bold">Klijent</p>
                    <p className="text-sm font-semibold text-gray-800">{order.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                    <Phone size={12} className="text-gray-400" />
                    {order.phone}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                    <MapPin size={12} className="text-gray-400" />
                    {order.city}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                    <Home size={12} className="text-gray-400" />
                    {order.address}
                  </div>
                </div>
                <div className="space-y-2">
                  {order.ac_model && (
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide font-bold">Uređaj</p>
                      <p className="text-sm font-semibold text-brand-navy">{order.ac_model}</p>
                      {order.ac_price != null && (
                        <p className="text-xs text-brand-teal font-bold">{order.ac_price} KM</p>
                      )}
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide font-bold">Vrsta usluge</p>
                    <p className="text-xs text-gray-700">{order.service_category}</p>
                  </div>
                  {order.message && (
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide font-bold">Poruka</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{order.message}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-[10px] text-gray-400 uppercase tracking-wide font-bold mb-2">Promijeni status</p>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(order.id, s)}
                      disabled={updatingId === order.id}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        order.status === s
                          ? 'bg-brand-navy text-white border-brand-navy'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-brand-teal-light hover:text-brand-teal-light'
                      } disabled:opacity-50`}
                    >
                      {updatingId === order.id ? '...' : s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ─── reviews tab ─────────────────────────────────────────────────────────────

function ReviewsTab() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  useEffect(() => { loadReviews(); }, []);

  async function loadReviews() {
    setLoading(true);
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setReviews(data);
    setLoading(false);
  }

  async function toggleFeatured(review: Review) {
    const featuredCount = reviews.filter((r) => r.is_featured).length;

    if (!review.is_featured && featuredCount >= MAX_FEATURED) {
      alert(`Možete istaknuti najviše ${MAX_FEATURED} recenzije. Uklonite jednu pa pokušajte ponovo.`);
      return;
    }

    setTogglingId(review.id);
    const { error } = await supabase
      .from('reviews')
      .update({ is_featured: !review.is_featured })
      .eq('id', review.id);
    if (!error) {
      setReviews((prev) =>
        prev.map((r) => (r.id === review.id ? { ...r, is_featured: !r.is_featured } : r))
      );
    }
    setTogglingId(null);
  }

  const featuredCount = reviews.filter((r) => r.is_featured).length;

  return (
    <>
      {/* Info bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border ${
            featuredCount >= MAX_FEATURED
              ? 'bg-amber-50 text-amber-700 border-amber-200'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            <Award size={14} />
            {featuredCount}/{MAX_FEATURED} istaknute
          </div>
          <span className="text-xs text-gray-400">{reviews.length} ukupno</span>
        </div>
        <button
          onClick={loadReviews}
          disabled={loading}
          className="flex items-center gap-1.5 text-sm text-brand-teal hover:text-brand-teal-light font-semibold transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Osvježi
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <RefreshCw size={32} className="text-brand-teal animate-spin" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <MessageSquare size={48} className="mb-4 opacity-40" />
          <p className="text-lg font-medium">Nema recenzija</p>
          <p className="text-sm mt-1">Recenzije će se pojaviti kada ih klijenti pošalju.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={`relative bg-white rounded-xl border shadow-sm p-5 transition-all ${
                review.is_featured ? 'border-brand-teal-light/50 ring-1 ring-brand-teal-light/30' : 'border-gray-100'
              }`}
            >
              {review.is_featured && (
                <span className="absolute top-3 right-3 bg-brand-teal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Istaknuta
                </span>
              )}

              {/* Stars */}
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-4">
                "{review.comment}"
              </p>

              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-xs text-brand-navy">{review.name}</span>
                <span className="text-[10px] text-gray-400">{formatDate(review.created_at)}</span>
              </div>

              <button
                onClick={() => toggleFeatured(review)}
                disabled={togglingId === review.id || (!review.is_featured && featuredCount >= MAX_FEATURED)}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all border ${
                  review.is_featured
                    ? 'bg-brand-teal text-white border-brand-teal hover:bg-brand-navy hover:border-brand-navy'
                    : featuredCount >= MAX_FEATURED
                    ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-brand-teal-light hover:text-brand-teal'
                } disabled:opacity-60`}
              >
                <Award size={12} />
                {togglingId === review.id
                  ? '...'
                  : review.is_featured
                  ? 'Ukloni iz istaknutih'
                  : 'Istakni na početnoj'}
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
