import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, ShieldCheck, Award, Flame, Users, ArrowRight } from 'lucide-react';

const plumberImage = '/src/assets/images/professional_plumber_1779971755449.png';

interface HeroProps {
  onBookNowClick: () => void;
}

export default function Hero({ onBookNowClick }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="hero-section" className="relative bg-slate-950 text-white pt-10 pb-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-10 left-10 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-10 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Columns - Copywriting & Hero Actions */}
          <motion.div 
            className="lg:col-span-7 flex flex-col space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Trust Banner/Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex self-start items-center gap-2 bg-gradient-to-r from-blue-500/15 to-sky-500/5 border border-blue-500/20 px-3.5 py-1.5 rounded-full"
            >
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-blue-300 font-mono uppercase">
                GUARANTEED RESPONSE UNDER 45 MINUTES
              </span>
            </motion.div>

            {/* Core Value Headline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-white">
                Fast, Reliable <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-teal-200">
                  Plumbing Services
                </span> <br />
                You Can Always Trust.
              </h1>
              <p className="text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
                Clogged lines, freezing showers, or major piping floods? Don't panic. Our radio-dispatched master plumbers provide <span className="font-semibold text-white">flat-rate pricing</span> and honest local service. Available round-the-clock.
              </p>
            </motion.div>

            {/* Powerful Call To Actions */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onBookNowClick}
                className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white font-bold text-base shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-blue-200" />
                Book Online Now
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="tel:18005557842"
                className="px-8 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-white font-bold text-base hover:bg-slate-800/80 hover:border-slate-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-emerald-400 animate-bounce" />
                Call (800) 555-7842
              </a>
            </motion.div>

            {/* Core Trust Drivers */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-3 gap-4 border-t border-slate-900 pt-8"
            >
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Full License & Bond</h4>
                  <p className="text-xs text-slate-400 font-medium">100% Insured Protection</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Upfront Flat-Rates</h4>
                  <p className="text-xs text-slate-400 font-medium">No Surprise Fee Guarantee</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Over 10,000 Homes</h4>
                  <p className="text-xs text-slate-400 font-medium">Top Yelp & Google reviews</p>
                </div>
              </div>
            </motion.div>

            {/* Social Proof Stars */}
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-3 pt-2 text-xs font-medium text-slate-400"
            >
              <div className="flex text-amber-400">
                {'★★★★★'.split('').map((char, index) => (
                  <span key={index} className="text-base">★</span>
                ))}
              </div>
              <span>
                Rated <strong className="text-white text-sm font-bold">4.9/5 stars</strong> based on 1,420+ direct residential reviews
              </span>
            </motion.div>

          </motion.div>

          {/* Right Columns - High Quality Plumber Image Overlay */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 border border-slate-900 group"
            >
              {/* Glassmorphic backdrop frame */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-70" />

              <img
                src={plumberImage}
                alt="Professional friendly plumber on-duty with premium toolkit"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover rounded-3xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] object-center group-hover:scale-[1.02] transition-transform duration-700"
              />

              {/* Float Widget 1: Immediate dispatch tag - Clickable dial action */}
              <motion.a
                href="tel:18005557842"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute top-6 right-6 z-20 backdrop-blur-md bg-slate-950/85 border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-xl hover:bg-slate-900 hover:scale-[1.03] hover:border-white/20 active:scale-[0.98] transition-all cursor-pointer"
                title="Call Plumber Dispatch Immediately"
              >
                <div className="bg-emerald-500 p-2 rounded-xl text-slate-950 animate-pulse">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold font-mono tracking-wider">LIVE Dispatch</p>
                  <p className="text-xs font-bold text-white">Call (800) 555-7842</p>
                </div>
              </motion.a>

              {/* Float Widget 2: Service assurance block */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 z-20 backdrop-blur-md bg-slate-900/80 border border-white/10 p-4 rounded-2xl shadow-xl flex items-center justify-between"
              >
                <div>
                  <p className="text-xs text-slate-300 font-medium">Emergency Plumber On Service</p>
                  <p className="text-base font-bold text-white">Licensed • Bonded • Fully Insured</p>
                </div>
                <div className="bg-blue-600 px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-tight text-white shadow-md">
                  Active 24/7
                </div>
              </motion.div>
            </motion.div>

            {/* Glowing blur effects framing card */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600/10 to-sky-400/10 blur-xl opacity-50 -z-10 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
