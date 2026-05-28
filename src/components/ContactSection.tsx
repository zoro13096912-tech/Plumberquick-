import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Mail, Clock, MessageSquare, ExternalLink, HelpCircle } from 'lucide-react';
import { faqs } from '../data/websiteData';

export default function ContactSection() {
  // Frequently Asked Questions accordion logic
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section id="contact-section" className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden text-white border-t border-slate-900">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start mb-24">
          
          {/* Left Column: Contact and booking options */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className="text-xs text-blue-400 font-extrabold tracking-widest uppercase font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/15">
                DIRECT CHANNELS
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 leading-tight">
                Get In Touch With <br />
                Our Dispatch
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mt-3 font-normal leading-relaxed">
                Have questions about pricing packages, major sewer projects, or scheduling? Click to dial directly, starting a text conversation with our radio center.
              </p>
            </div>

            {/* Quick action grid info */}
            <div className="space-y-6">
              
              {/* Emergency dial row */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0 border border-emerald-500/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">EMERGENCY HOTLINE (24/7)</p>
                  <a href="tel:18005557842" className="text-xl font-bold text-emerald-400 hover:underline flex items-center gap-1 mt-0.5 select-all">
                    1-800-555-QUICK
                  </a>
                  <p className="text-xs text-slate-500 mt-1">Average wait time under 30 seconds</p>
                </div>
              </div>

              {/* WhatsApp Row */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 shrink-0 border border-teal-500/20">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">WHATSAPP MESSAGE PLATFORM</p>
                  <a 
                    href="https://wa.me/18005557842" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    referrerPolicy="no-referrer"
                    className="text-lg font-bold text-teal-400 hover:underline flex items-center gap-1.5 mt-0.5 cursor-pointer"
                  >
                    Click to Chat Live
                    <ExternalLink className="w-4 h-4 shrink-0 text-teal-400" />
                  </a>
                  <p className="text-xs text-slate-500 mt-1">Chat live with off-duty technicians</p>
                </div>
              </div>

              {/* Office Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-500 tracking-wider font-mono uppercase block">MAIN WAREHOUSE</span>
                  <p className="text-xs text-slate-200 flex items-start gap-1">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span>816 Pipeline Way, Block B, Oakville</span>
                  </p>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-500 tracking-wider font-mono uppercase block">SERVICE EMAIL</span>
                  <p className="text-xs text-slate-200 flex items-start gap-1">
                    <Mail className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <a href="mailto:dispatch@plumbquickinc.com" className="hover:text-blue-400 transition-colors select-all">
                      dispatch@plumbquickinc.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Working hours */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  Office Staff Support:
                </span>
                <span className="font-bold text-slate-200 font-mono text-[11px]">8:00 AM - 7:00 PM (Emergency Dispatch: 24/7)</span>
              </div>

            </div>
          </div>

          {/* Right Column: Google Maps Location Map */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-slate-950 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-4.5 px-1">
                <div>
                  <h4 className="text-sm font-bold text-white">Central Operations & Service coverage map</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Dispatched out of Oakville Main Station</p>
                </div>
                <span className="text-[9px] font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 font-mono tracking-wider px-2 py-1 rounded">
                  25 MILE SERVICE COUNTY
                </span>
              </div>

              {/* Map Holder */}
              <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-900 bg-slate-900 relative">
                <iframe
                  title="PlumbQuick Headquarters Oakville Service Area Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!1s0x882b5c0000000000%3A0x6bfbc7b43c6809c!2sOakville%2C+ON%2C+Canada!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="grayscale invert opacity-80"
                />
              </div>
            </motion.div>
          </div>

        </div>

        {/* FAQs Section */}
        <div className="border-t border-slate-900 pt-16">
          <div className="max-w-3xl mx-auto space-y-4">
            <h3 className="text-xl sm:text-3xl font-extrabold text-white text-center mb-8">
              Frequently Asked Questions
            </h3>

            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-slate-950 border border-slate-800/80 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-4.5 px-6 flex justify-between items-center text-left cursor-pointer hover:bg-slate-900/40 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-white flex items-center gap-2.5">
                      <HelpCircle className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                      {faq.q}
                    </span>
                    <span className="text-slate-500 text-lg font-bold shrink-0 ml-4 font-mono">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0 border-t border-slate-900/60 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
