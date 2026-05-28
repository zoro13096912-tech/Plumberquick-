import React, { useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { services } from '../data/websiteData';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Dynamic Lucide rendering helper
  const renderIcon = (iconName: string, className: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) return <Icons.Wrench className={className} />;
    return <IconComponent className={className} />;
  };

  return (
    <section id="services-section" className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs text-blue-400 font-extrabold tracking-widest uppercase font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/15">
              WHAT WE DO BEST
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 leading-tight">
              Elite Residential & Commercial <br className="hidden sm:inline" />
              Plumbing Solutions
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-normal mt-4">
              Providing precision diagnostics, flat-rate upfront estimates, and complete cleanup on every single visit. Click any specialty to book instant.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative bg-slate-950/80 rounded-3xl border border-slate-800/80 p-8 sm:p-10 hover:border-blue-500/40 hover:bg-slate-950 transition-all duration-300 shadow-xl group overflow-hidden"
              >
                {/* Highlight Glow Effect on hover */}
                <div 
                  className={`absolute -inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-teal-400 transition-all duration-500 ${
                    isHovered ? 'opacity-100 h-1.5' : 'opacity-0 h-0'
                  }`} 
                />

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between mb-6">
                  {/* Icon Frame */}
                  <div className={`p-4 rounded-2xl transition-all duration-300 ${
                    isHovered 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    {renderIcon(service.iconName, 'w-8 h-8')}
                  </div>

                  {/* Pricing Badge */}
                  <div className="text-left sm:text-right">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">STARTING RATE</p>
                    <p className="text-2xl font-black text-white">{service.startingPrice}</p>
                    <p className="text-xs text-slate-500 font-medium font-mono">flat rate diagnostics</p>
                  </div>
                </div>

                {/* Info block */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features Checklist */}
                <div className="border-t border-slate-900 py-6">
                  <p className="text-xs font-bold text-slate-300 font-mono tracking-wider uppercase mb-3.5">
                    Our Service Includes:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-400">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Icons.Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Popular For Label */}
                <div className="bg-slate-900/50 rounded-xl p-3 mb-6 border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Perfect for:</span>
                  <span className="text-xs font-bold text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded-md font-mono">
                    {service.popularFor}
                  </span>
                </div>

                {/* Call Action Button */}
                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full py-3 px-5 rounded-xl border border-blue-500/30 bg-blue-500/5 hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-500 hover:text-white hover:border-transparent text-blue-400 font-bold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-500/10"
                >
                  Book {service.title}
                  <Icons.ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
