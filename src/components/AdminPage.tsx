import { useState, useEffect } from 'react';
import { ArrowLeft, Package, Phone, MapPin, Home, RefreshCw, Check, Clock, AlertCircle } from 'lucide-react';
import { supabase, ADMIN_EMAIL } from '../lib/supabase';
import type { Order } from '../lib/supabase';

type AdminPageProps = {
  onBack: () => void;
};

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

export default function AdminPage({ onBack }: AdminPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('Sve');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email === ADMIN_EMAIL) {
        setAuthorized(true);
      } else {
        setAuthorized(false);
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  useEffect(() => {
    if (!authorized) return;
    loadOrders();
  }, [authorized]);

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
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', id);
    if (!error) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    }
    setUpdatingId(null);
  }

  const filtered = filterStatus === 'Sve'
    ? orders
    : orders.filter((o) => o.status === filterStatus);

  const stats = {
    total: orders.length,
    cekanje: orders.filter((o) => o.status === 'Na čekanju').length,
    kontaktirano: orders.filter((o) => o.status === 'Kontaktirano').length,
    zavrseno: orders.filter((o) => o.status === 'Završeno').length,
  };

  if (!authorized && !loading) {
    return (
      <div className="min-h-screen bg-gradient-brand flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <AlertCircle size={48} className="text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Pristup odbijen</h2>
          <p className="text-gray-500 text-sm mb-6">
            Samo ovlašteni administrator može pristupiti ovoj stranici.
            Prijavite se administratorskim nalogom.
          </p>
          <button
            onClick={onBack}
            className="bg-brand-navy text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-all hover:bg-brand-teal"
          >
            Nazad na početnu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-brand py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-4 transition-colors"
          >
            <ArrowLeft size={16} />
            Nazad na početnu
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Administracija narudžbi</h1>
          <p className="text-white/60 text-sm mt-1">Pregled i upravljanje svim pristiglim narudžbama</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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

        {/* Filters + Refresh */}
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

        {/* Orders list */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <RefreshCw size={32} className="text-brand-teal animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Package size={48} className="mb-4 opacity-40" />
            <p className="text-lg font-medium">Nema narudžbi</p>
            <p className="text-sm mt-1">Narudžbe će se pojaviti ovde kada klijenti pošalju zahtjeve.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((order) => {
              const date = new Date(order.created_at).toLocaleDateString('bs-BA', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
              });
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow"
                >
                  {/* Top row: status + date */}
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
                    <span className="text-xs text-gray-400">{date}</span>
                  </div>

                  {/* Customer + Product info */}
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

                  {/* Status actions */}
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
