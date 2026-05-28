import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Clock, Zap } from 'lucide-react';

interface FloatingCTAProps {
  onBookClick: () => void;
}

export default function FloatingCTA({ onBookClick }: FloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-40 flex flex-col sm:flex-row items-center gap-3"
        >
          {/* Dispatch state tag */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-950/95 border border-white/10 px-4 py-2.5 rounded-2xl shadow-xl backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-200">
              Response Guarantee: <span className="text-emerald-400">45 mins</span>
            </span>
          </div>

          <div className="flex gap-2.5">
            {/* Live Chat / WhatsApp Mock */}
            <a
              href="https://wa.me/18005557842"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="bg-teal-500 hover:bg-teal-400 text-white p-3.5 rounded-full shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 hover:scale-110 active:scale-95 transition-all text-center flex items-center justify-center cursor-pointer"
              title="Chat with Plumber on WhatsApp"
            >
              <MessageSquare className="w-5.5 h-5.5" />
            </a>

            {/* Direct Call Button */}
            <a
              href="tel:18005557842"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-3.5 rounded-full shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-bold text-sm cursor-pointer border border-emerald-400/30"
            >
              <Phone className="w-4 h-4 text-slate-950 animate-bounce" />
              <span>Call 24/7</span>
            </a>

            {/* Online Book Action */}
            <button
              onClick={onBookClick}
              className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-5 py-3.5 rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all font-bold text-sm cursor-pointer flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-blue-200 animate-pulse" />
              <span>Book Online</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
