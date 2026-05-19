import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import ServiceLocations from './components/ServiceLocations';
import CTASection from './components/CTASection';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import ScrollReveal from './components/ScrollReveal';

export default function App() {
  const [showContact, setShowContact] = useState(false);
  const [preselectedBrand, setPreselectedBrand] = useState<string>();

  const handleReserve = (brand: string) => {
    setPreselectedBrand(brand);
    setShowContact(true);
  };

  const handleNavigateContact = () => {
    setPreselectedBrand(undefined);
    setShowContact(true);
  };

  if (showContact) {
    return (
      <ContactPage
        preselectedBrand={preselectedBrand}
        onClose={() => {
          setShowContact(false);
          setPreselectedBrand(undefined);
        }}
      />
    );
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
        <Reviews />
      </ScrollReveal>
      
      <ScrollReveal variant="fade-up" duration={800}>
        <Gallery />
      </ScrollReveal>
      
      <Footer />
    </div>
  );
}
