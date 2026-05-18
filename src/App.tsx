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
    <div className="bg-white">
      <Navbar onNavigateContact={handleNavigateContact} />
      <Hero onNavigateContact={handleNavigateContact} />
      <ProductCatalog onReserve={handleReserve} />
      <ServiceLocations />
      <CTASection onNavigateContact={handleNavigateContact} />
      <Reviews />
      <Gallery />
      <Footer />
    </div>
  );
}
