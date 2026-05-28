import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { testimonials } from '../data/websiteData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const colors = [
    'from-blue-500 to-sky-400',
    'from-emerald-500 to-teal-400',
    'from-purple-500 to-indigo-400',
    'from-amber-500 to-orange-400',
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials-section" className="bg-slate-950 py-24 sm:py-32 relative overflow-hidden text-white border-t border-slate-900">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-blue-400 font-extrabold tracking-widest uppercase font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/15">
            VERIFIED RESIDENTIAL REVIEWS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 leading-tight">
            Hear From Our Homeowners
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 font-normal">
            Real families, real emergencies, real five-star outcomes. Read real stories about why Oakville trusts PlumbQuick.
          </p>
        </div>

        {/* Carousel Window */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 text-slate-800/40 pointer-events-none">
            <Quote className="w-16 h-16 transform -scale-y-100" />
          </div>

          <div className="min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {testimonials.map((t, idx) => {
                if (idx !== activeIndex) return null;
                const avatarBgColor = colors[idx % colors.length];
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: 25, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -25, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="w-full bg-slate-900 border border-slate-850 p-8 sm:p-12 rounded-3xl shadow-xl shadow-slate-950/40 flex flex-col justify-between relative"
                  >
                    <div>
                      {/* Rating details banner */}
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex text-amber-400 gap-1">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-500 shrink-0" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 font-mono font-bold tracking-tight">
                          {t.date}
                        </span>
                      </div>

                      {/* Content block */}
                      <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-normal mb-8 italic">
                        "{t.text}"
                      </p>
                    </div>

                    {/* Author block details */}
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-900">
                      {/* Interactive Initials Avatar */}
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${avatarBgColor} flex items-center justify-center font-extrabold text-sm text-slate-950 uppercase shadow-md shrink-0`}>
                        {t.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base flex items-center gap-1.5">
                          {t.name}
                          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Customer
                          </span>
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{t.location}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Carousel Slide Nav buttons */}
          <div className="flex justify-between items-center mt-8 px-2">
            {/* Pagination indicator dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                    idx === activeIndex ? 'w-6 bg-blue-500' : 'w-2 bg-slate-800 hover:bg-slate-700'
                  }`}
                  title={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Previous & Next Control triggers */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="p-3 border border-slate-850 hover:border-slate-805 bg-slate-900 text-slate-400 hover:text-white rounded-xl cursor-pointer transition-colors active:scale-95"
                title="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 border border-slate-850 hover:border-slate-805 bg-slate-900 text-slate-400 hover:text-white rounded-xl cursor-pointer transition-colors active:scale-95"
                title="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Global Google Rating summary badge */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 border-t border-slate-900 pt-10 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="text-4xl font-extrabold text-white">4.9</span>
            <div>
              <div className="flex text-amber-400">
                {'★★★★★'.split('').map((char, index) => (
                  <span key={index} className="text-sm">★</span>
                ))}
              </div>
              <p className="text-xs text-slate-500 font-mono font-bold uppercase tracking-wider">AVERAGE RESIDENTIAL SCORE</p>
            </div>
          </div>
          <div className="text-slate-500 hidden sm:block">|</div>
          <p className="text-slate-400 text-xs sm:text-sm">
            Supported by 1,420+ real Google, Yelp, and Angies List 5-star submissions in our active service county.
          </p>
        </div>

      </div>
    </section>
  );
}
