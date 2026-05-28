import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplet, Sparkles, Wrench } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="loading-overlay"
        className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50 overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease: 'easeInOut' } }}
      >
        {/* Animated Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative text-center max-w-sm px-6">
          <motion.div 
            className="flex items-center justify-center gap-2 mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="relative bg-gradient-to-tr from-blue-600 to-sky-400 p-4 rounded-2xl shadow-xl shadow-blue-500/20">
              <Droplet className="w-10 h-10 text-white animate-bounce" />
              <div className="absolute -top-1 -right-1 bg-amber-400 p-1 rounded-full shadow-md">
                <Wrench className="w-4 h-4 text-slate-950 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>
          </motion.div>

          <motion.h1 
            className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            PLUMB<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">QUICK</span>
          </motion.h1>
          
          <motion.p 
            className="text-xs text-blue-300/80 mb-8 font-mono tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            FAST • RELIABLE • PROFESSIONAL
          </motion.p>

          {/* Progress bar container */}
          <div className="w-full bg-slate-900/80 p-1 rounded-full border border-slate-800/80 h-3 mb-3 backdrop-blur-md">
            <motion.div
              id="loading-progress-bar"
              className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-teal-400 rounded-full shadow-lg shadow-blue-500/30"
              style={{ width: `${Math.min(progress, 100)}%` }}
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          <div className="flex justify-between items-center text-xs font-mono text-slate-400 px-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 w-3 text-sky-400 animate-pulse" />
              Loading system...
            </span>
            <span>{Math.min(progress, 100)}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
