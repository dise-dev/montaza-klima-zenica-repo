import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { supabase, ADMIN_EMAIL } from './lib/supabase';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import ServiceLocations from './components/ServiceLocations';
import CTASection from './components/CTASection';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import AdminPage from './components/AdminPage';
import ScrollReveal from './components/ScrollReveal';

type View = 'landing' | 'admin';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [showContact, setShowContact] = useState(false);
  const [preselectedBrand, setPreselectedBrand] = useState<string>();
  const [preselectedModel, setPreselectedModel] = useState<string>();
  const [preselectedPrice, setPreselectedPrice] = useState<number>();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (showContact) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [showContact]);

  useEffect(() => {
    async function checkAdmin() {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAdmin(session?.user?.email === ADMIN_EMAIL);
    }
    checkAdmin();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      checkAdmin();
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleReserve = (brand: string, model: string, price: number) => {
    setPreselectedBrand(brand);
    setPreselectedModel(model);
    setPreselectedPrice(price);
    setShowContact(true);
  };

  const handleNavigateContact = () => {
    setPreselectedBrand(undefined);
    setPreselectedModel(undefined);
    setPreselectedPrice(undefined);
    setShowContact(true);
  };

  if (view === 'admin') {
    return <AdminPage onBack={() => setView('landing')} />;
  }

  return (
    <div className="bg-white overflow-x-hidden">
      <Navbar onNavigateContact={handleNavigateContact} />
      <Hero onNavigateContact={handleNavigateContact} />

      <ScrollReveal variant="fade-up" duration={800}>
        <ProductCatalog onReserve={handleReserve} />
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={800}>
        <ServiceLocations />
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={800}>
        <CTASection onNavigateContact={handleNavigateContact} />
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={800}>
        <Gallery />
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={800}>
        <Reviews />
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={800}>
        <FAQ />
      </ScrollReveal>

      <Footer />

      {/* Admin floating button - only visible when logged in as admin */}
      {isAdmin && (
        <button
          onClick={() => setView('admin')}
          className="fixed bottom-6 right-6 z-40 bg-brand-navy hover:bg-brand-teal text-white font-bold px-5 py-3 rounded-xl text-sm shadow-2xl hover:shadow-brand-teal-light/40 transition-all hover:scale-105"
        >
          Administracija
        </button>
      )}

      {showContact && (
        <ContactPage
          preselectedBrand={preselectedBrand}
          preselectedModel={preselectedModel}
          preselectedPrice={preselectedPrice}
          onClose={() => {
            setShowContact(false);
            setPreselectedBrand(undefined);
            setPreselectedModel(undefined);
            setPreselectedPrice(undefined);
          }}
        />
      )}

      <Analytics />
    </div>
  );
}
