import React from 'react';
import { motion } from 'motion/react';
import { Check, Flame, HelpCircle, ArrowRight } from 'lucide-react';
import { pricingPackages } from '../data/websiteData';

interface PricingPreviewProps {
  onSelectService: (serviceId: string) => void;
}

export default function PricingPreview({ onSelectService }: PricingPreviewProps) {
  return (
    <section id="pricing-section" className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden text-white border-t border-slate-900">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs text-blue-400 font-extrabold tracking-widest uppercase font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/15">
            COST-TRANSPARENCY ASSURANCES
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 leading-tight">
            Transparent Upfront Service Rates
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal mt-3">
            Say goodbye to hourly billing surprises. We quote all repairs flat-rate before touching a single valve. Review our standard package structures.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-slate-950/85 rounded-3xl p-8 border hover:bg-slate-950 transition-all duration-300 flex flex-col justify-between group overflow-hidden ${
                pkg.isPopular 
                  ? 'border-blue-500 shadow-2xl shadow-blue-500/10 scale-100 lg:scale-[1.03] lg:-translate-y-1' 
                  : 'border-slate-800'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-500 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest font-mono text-white shadow-lg shadow-blue-500/30 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-white animate-pulse" />
                  Most Requested Option
                </div>
              )}

              {/* Title, rate */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-2">{pkg.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">{pkg.description}</p>
                </div>

                <div className="py-4 border-y border-slate-900 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none mb-1">{pkg.price}</span>
                  <span className="text-xs text-slate-500 font-medium font-mono lowercase block">
                    {pkg.billing}
                  </span>
                </div>

                {/* Features list */}
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-mono tracking-widest block mb-4 font-bold">What is Covered:</p>
                  <ul className="space-y-3.5 text-slate-300 text-sm">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className="rounded-full bg-blue-500/10 p-0.5 shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                        <span className="text-slate-300 font-normal leading-tight text-xs sm:text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Call to action button */}
              <div className="pt-8 mt-8 border-t border-slate-900">
                <button
                  onClick={() => onSelectService(pkg.id)}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    pkg.isPopular
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 group-hover:scale-[1.02]'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  Book Appointment Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Warning Label */}
        <div className="mt-16 bg-slate-950/40 border border-slate-900 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 text-xs max-w-3xl mx-auto">
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <p className="text-slate-400 text-center sm:text-left leading-normal">
            <strong>Diagnostic Fee Waived Upon Work Authorization:</strong> When our technician arrives, they perform diagnostic checks and supply a final flat-rate bid. If you authorize the repairs immediately, the diagnostic trip fee listed above is completely waived!
          </p>
        </div>

      </div>
    </section>
  );
}
