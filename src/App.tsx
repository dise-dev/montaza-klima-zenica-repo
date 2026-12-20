import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import ScrollReveal from './components/ScrollReveal';

const ContactPage = lazy(() => import('./components/ContactPage'));
const AdminLogin = lazy(() => import('./components/AdminLogin'));
const AdminPage = lazy(() => import('./components/AdminPage'));

function LandingPage() {
  const [showContact, setShowContact] = useState(false);
  const [preselectedBrand, setPreselectedBrand] = useState<string>();
  const [preselectedModel, setPreselectedModel] = useState<string>();
  const [preselectedPrice, setPreselectedPrice] = useState<number>();

  useEffect(() => {
    if (showContact) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [showContact]);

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

      {showContact && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}
    </div>
  );
}

function AdminRoute() {
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function check() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email === ADMIN_EMAIL) {
        setIsAdmin(true);
      }
      setChecking(false);
    }
    check();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(session?.user?.email === ADMIN_EMAIL);
      setChecking(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const loader = (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-teal border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (checking) {
    return loader;
  }

  return (
    <Suspense fallback={loader}>
      {isAdmin ? <AdminPage /> : <AdminLogin />}
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
