import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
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
import ScrollReveal from './components/ScrollReveal';

export default function App() {
  const [showContact, setShowContact] = useState(false);
  const [preselectedBrand, setPreselectedBrand] = useState<string>();

  useEffect(() => {
    if (showContact) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [showContact]);

  const handleReserve = (brand: string) => {
    setPreselectedBrand(brand);
    setShowContact(true);
  };

  const handleNavigateContact = () => {
    setPreselectedBrand(undefined);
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
        <ContactPage
          preselectedBrand={preselectedBrand}
          onClose={() => {
            setShowContact(false);
            setPreselectedBrand(undefined);
          }}
        />
      )}

      <Analytics />
    </div>
  );
}
