import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Clock, ShieldAlert, Award, TrendingUp, HandCoins, UserCheck, Flame, PhoneCall, Users } from 'lucide-react';

// Reusable animated count-up component with viewport triggers and smooth outQuad easing
function CountingNumber({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing outQuad
      const easedProgress = progress * (2 - progress);
      const currentCount = Math.floor(easedProgress * value);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, value, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}</span>;
}

export default function WhyChooseUs() {
  const cards = [
    {
      id: '247',
      title: '24/7 On-Call Support',
      desc: 'Plumbing crises don’t respect office hours. We maintain radio dispatchers on duty Christmas night, New Year’s Day, and 3:00 AM on Sundays.',
      sub: 'Emergency hotline is perpetually active.',
      gradient: 'from-blue-600 to-sky-500',
      icon: Clock,
      stats: '45-Min Guarantee'
    },
    {
      id: 'certified',
      title: 'Certified Plumbing Masters',
      desc: 'No subcontractors or amateurs. Every tech is drug-tested, background-inspected, and holds mandatory active state license credentials.',
      sub: 'Continuing weekly safety training.',
      gradient: 'from-emerald-600 to-teal-500',
      icon: UserCheck,
      stats: '100% Background Checked'
    },
    {
      id: 'speed',
      title: 'Fast GPS-Guided Dispatch',
      desc: 'Our entire fleet is connected to central AI dispatch. We route the nearest service vehicle with the appropriate tools directly to your street.',
      sub: 'Saves time, saves money.',
      gradient: 'from-amber-500 to-orange-500',
      icon: Flame,
      stats: 'Real-Time Fleet Tracking'
    },
    {
      id: 'pricing',
      title: 'Honest, Upfront Quotes',
      desc: 'Hate hidden hourly markups? So do we. We provide a guaranteed, flat-rate written quote under our Service Assurance Contract before work starts.',
      sub: 'What we quote is what you pay.',
      gradient: 'from-pink-600 to-rose-500',
      icon: HandCoins,
      stats: 'Flat-Rate & Upfront'
    }
  ];

  return (
    <section id="why-us-section" className="bg-slate-950 py-24 sm:py-32 relative overflow-hidden text-white border-t border-slate-900">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 lg:mb-20">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs text-sky-400 font-extrabold tracking-widest uppercase font-mono bg-sky-500/10 px-4 py-1.5 rounded-full border border-sky-500/15">
              THE PLUMBQUICK ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 leading-tight">
              We Set the Gold Standard <br className="hidden sm:inline" />
              for Homeowner Service
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
              Unlike traditional plumbers who arrive late with empty vans and mystery hourly rates, we represent a modern, SaaS-quality home maintenance experience. We prioritize speed, price transparency, and absolute customer comfort.
            </p>
          </div>
        </div>

        {/* Animated Highlight Metrics Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 bg-slate-900/40 border border-slate-800/60 p-6 sm:p-8 rounded-3xl"
        >
          <div className="text-center sm:text-left space-y-2 p-2">
            <p className="text-[10px] text-sky-400 font-bold tracking-widest font-mono uppercase">ACTIVE TRUST</p>
            <div className="text-3xl sm:text-4xl font-extrabold text-white flex items-center justify-center sm:justify-start gap-1">
              <span>Over</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">
                <CountingNumber value={10000} />
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Local residential homes serviced and verified secure</p>
          </div>

          <div className="text-center sm:text-left space-y-2 p-2 border-t sm:border-t-0 sm:border-l border-slate-800/80 sm:pl-8">
            <p className="text-[10px] text-emerald-400 font-bold tracking-widest font-mono uppercase">GUARANTEED RESPONSE</p>
            <div className="text-3xl sm:text-4xl font-extrabold text-white flex items-center justify-center sm:justify-start gap-1">
              <span>Under</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">45</span>
              <span className="text-slate-400">Mins</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Average dispatch county arrival rate metrics</p>
          </div>

          <div className="text-center sm:text-left space-y-2 p-2 border-t sm:border-t-0 sm:border-l border-slate-800/80 sm:pl-8">
            <p className="text-[10px] text-amber-400 font-bold tracking-widest font-mono uppercase">DIRECT FEEDBACK</p>
            <div className="text-3xl sm:text-4xl font-extrabold text-white flex items-center justify-center sm:justify-start gap-1.5 font-sans">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">4.9 / 5.0</span>
              <span className="text-amber-400 text-2xl">★</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Based on 1,420+ 5-star Google & Yelp customer reviews</p>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, _idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: _idx * 0.1 }}
                className="relative bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl overflow-hidden hover:border-slate-700/60 transition-all duration-300 group"
              >
                {/* Background ambient glowing ring */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.gradient} opacity-[0.03] blur-xl rounded-full group-hover:scale-150 transition-transform duration-700`} />

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
                  {/* Icon Box */}
                  <div className={`p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-white shrink-0 shadow-md flex items-center justify-center self-start`}>
                    <Icon className="w-7 h-7 text-sky-400" />
                  </div>

                  {/* Trust highlight tag */}
                  <span className="inline-block self-start text-[10px] font-bold text-slate-400 font-mono tracking-widest bg-slate-900 border border-slate-800/80 px-3.5 py-1.5 rounded-xl uppercase">
                    {card.stats}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  {card.desc}
                </p>

                <div className="border-t border-slate-900/80 pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium italic">{card.sub}</span>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Verified Guarantee
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Emergency Alert Mini Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 border border-blue-500/15 p-6 sm:p-10 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Animated pulsing elements inside alert banner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full" />
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 shrink-0 border border-blue-500/20">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">Need an immediate emergency response right now?</h4>
              <p className="text-sm text-slate-400">Our live dispatch crew never goes to voicemail. Speak to a human immediately.</p>
            </div>
          </div>

          <a
            href="tel:18005557842"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl cursor-pointer hover:scale-105 active:scale-95 transition-all text-center shrink-0 shadow-lg shadow-emerald-500/10 shrink-0 flex items-center gap-2"
          >
            Call Dispatch: (800) 555-7842
          </a>
        </motion.div>
      </div>
    </section>
  );
}
