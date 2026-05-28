import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import PricingPreview from './components/PricingPreview';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    
    // Smooth scroll down to booking form
    setTimeout(() => {
      const element = document.getElementById('book-now');
      if (element) {
        const offset = 80; // height of sticky navbar
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const offsetPosition = rect.top + scrollTop - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleBookNowScroll = () => {
    // Select default or keep clear and scroll
    const element = document.getElementById('book-now');
    if (element) {
      const offset = 80;
      const rect = element.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const offsetPosition = rect.top + scrollTop - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleClearPreselected = () => {
    setSelectedServiceId(null);
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
          {/* Header & Sticky Navigation */}
          <Navbar onBookNowClick={handleBookNowScroll} />

          {/* Main sections */}
          <main className="flex-grow">
            <Hero onBookNowClick={handleBookNowScroll} />
            <Services onSelectService={handleSelectService} />
            <WhyChooseUs />
            <PricingPreview onSelectService={handleSelectService} />
            <BookingForm 
              preselectedServiceId={selectedServiceId} 
              onClearPreseleted={handleClearPreselected} 
            />
            <Testimonials />
            <ContactSection />
          </main>

          {/* Bottom Branding Footer */}
          <Footer />

          {/* Floating Actions Tracker */}
          <FloatingCTA onBookClick={handleBookNowScroll} />
        </div>
      )}
    </>
  );
}
