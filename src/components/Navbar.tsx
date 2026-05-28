import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, Droplet, Clock, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onBookNowClick: () => void;
}

export default function Navbar({ onBookNowClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const rect = element.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const offsetPosition = rect.top + scrollTop - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { name: 'Services', target: 'services-section' },
    { name: 'Why Us', target: 'why-us-section' },
    { name: 'Pricing', target: 'pricing-section' },
    { name: 'Real Reviews', target: 'testimonials-section' },
    { name: 'Contact', target: 'contact-section' },
  ];

  return (
    <>
      {/* Top Banner with emergency info */}
      <div className="bg-slate-950 text-white text-xs border-b border-slate-900 py-2.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-sans">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-blue-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              24/7 Emergency Dispatch Center Active
            </span>
            <span className="text-slate-400 font-normal">Average Response Time: <strong className="text-white font-semibold">Under 45 Mins</strong></span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span>Serving Oakville, Westside, & Suburbs</span>
            <span className="text-slate-600">|</span>
            <a href="tel:18005557842" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors font-semibold">
              <Phone className="w-3.5 h-3.5" />
              1-800-555-QUICK
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        id="main-navbar"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'mx-auto max-w-5xl md:top-4 md:rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-xl shadow-blue-950/10' 
            : 'bg-slate-950/40 backdrop-blur-sm border-b border-white/5'
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative overflow-hidden bg-gradient-to-tr from-blue-600 to-sky-400 p-2 rounded-xl text-white shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform duration-200">
              <Droplet className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight leading-none text-white flex items-center">
                PLUMB<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">QUICK</span>
              </div>
              <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase block mt-0.5 font-mono">
                & HEATING INC.
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.target)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors py-1 cursor-pointer relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Call-to-actions */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:18005557842" 
              className="flex flex-col text-right hover:opacity-90 transition-opacity"
            >
              <span className="text-[10px] text-slate-400 font-semibold font-mono tracking-wider">HAVE EMERGENCIES?</span>
              <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                (800) 555-7842
              </span>
            </a>
            <button
              onClick={onBookNowClick}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-1.5"
            >
              Book Repair Online
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger & Emergency Call Button */}
          <div className="flex md:hidden items-center gap-3">
            <a 
              href="tel:18005557842"
              className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl cursor-pointer"
              title="Call Plumber Immediately"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white border border-slate-800 bg-slate-900/50 rounded-xl cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-white/5 bg-slate-950 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800/80 p-3 rounded-xl mb-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping"></div>
                  <span className="text-xs text-slate-300 font-medium">Plumbers active nearby. Dispatch is online.</span>
                </div>

                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.target)}
                    className="text-left py-2 px-3 hover:bg-white/5 rounded-xl text-base font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                ))}

                <div className="border-t border-white/5 my-4 pt-4 space-y-4">
                  <a 
                    href="tel:18005557842" 
                    className="flex items-center justify-center gap-3 w-full py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold hover:bg-emerald-500/25 transition-all text-center"
                  >
                    <Phone className="w-5 h-5 text-emerald-400 animate-bounce" />
                    Call Emergency: (800) 555-7842
                  </a>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onBookNowClick();
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-center shadow-lg hover:shadow-blue-500/30 cursor-pointer"
                  >
                    Book Appointment Online
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
