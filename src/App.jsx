import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustIndicators from './components/TrustIndicators';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import ProductCatalogue from './components/ProductCatalogue';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import HowToOrder from './components/HowToOrder';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [prefilledEnquiry, setPrefilledEnquiry] = useState(null);

  const scrollToContactWithPrefill = (type, message) => {
    setPrefilledEnquiry({ type, message, timestamp: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (categoryTitle) => {
    const type =
      categoryTitle === 'Prescription Medicines'
        ? 'Prescription Enquiry'
        : categoryTitle === 'OTC Healthcare'
          ? 'Medicine Availability'
          : 'Healthcare Products';
    scrollToContactWithPrefill(
      type,
      `I would like to enquire about product availability in the "${categoryTitle}" category.`
    );
  };

  const handleEnquireProduct = (product) => {
    const type =
      product.category === 'Pain Relief' || product.category === 'Allergy Care'
        ? 'Medicine Availability'
        : 'Healthcare Products';
    scrollToContactWithPrefill(
      type,
      `I would like to enquire about availability for: ${product.name} (${product.category} — ${product.price}).`
    );
  };

  const handleEnquireTerm = (term) => {
    scrollToContactWithPrefill(
      'Medicine Availability',
      `I would like to enquire about the availability of: ${term}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#183329]">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Hero />
        <TrustIndicators />
        <AboutSection />
        <CategoriesSection onSelectCategory={handleSelectCategory} />
        <ProductCatalogue onEnquireProduct={handleEnquireProduct} />
        <ServicesSection />
        <WhyChooseUs />
        <HowToOrder />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          key={prefilledEnquiry?.timestamp || 'default'}
          prefilledEnquiry={prefilledEnquiry}
        />
      </main>
      <Footer />
      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onSelectCategory={handleSelectCategory}
          onEnquireProduct={handleEnquireProduct}
          onEnquireTerm={handleEnquireTerm}
        />
      )}
    </div>
  );
}
