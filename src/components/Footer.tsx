import React from 'react';
import { Droplet, ArrowUp, Shield, Wrench, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  const serviceLocations = [
    'Oakville Proper', 'Westside Suburbs', 'Clearview Heights', 'Ford Precinct', 
    'Bronte Village', 'Falgarwood Estates', 'Kerr Village', 'Morrison Luxury Area'
  ];

  return (
    <footer id="website-footer" className="bg-slate-950 text-slate-400 text-xs py-16 px-4 border-t border-slate-900 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Segment: Brand logo and Quick Up Trigger */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-slate-900">
          
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-blue-600 to-sky-400 p-2 rounded-xl text-white shadow-md shadow-blue-500/10">
              <Droplet className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="text-base font-black tracking-tight leading-none text-white flex items-center">
                PLUMB<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">QUICK</span>
              </div>
              <span className="text-[9px] font-bold text-slate-500 tracking-wider uppercase block mt-0.5 font-mono">
                & HEATING INC.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400 hidden sm:inline">Back to topmost top?</span>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white cursor-pointer hover:border-slate-700 transition-all flex items-center justify-center active:scale-95 shadow-md"
              title="Scroll to Top of Screen"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>

        {/* Medium Segment: 4 Columns layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Brand statement */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">PLUMBQUICK INC.</h4>
            <p className="text-slate-400 leading-relaxed font-normal">
              High-converting home service specialists dedicated to 45-minute active emergency response vectors, flat-rate pricing models, and fully accredited master plumbing technicians.
            </p>
            <div className="flex gap-2.5 pt-2">
              <span className="text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/15 font-mono font-bold px-2 py-1 rounded">
                LIC #PL-9482-A
              </span>
              <span className="text-[10px] text-teal-400 bg-teal-500/10 border border-teal-500/15 font-mono font-bold px-2 py-1 rounded">
                BONDED & INSURED
              </span>
            </div>
          </div>

          {/* Column 2: Service category */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">OUR SOLUTIONS</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left">Precision Leak Detection</button></li>
              <li><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left">HD Sewer Line Camera Inspection</button></li>
              <li><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left">Hydro-Jetting Drain Clearing</button></li>
              <li><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left">Tankless Warm Water installs</button></li>
              <li><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left">Emergency Flood Management</button></li>
            </ul>
          </div>

          {/* Column 3: Active Locations */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">NEIGHBORHOODS SERVED</h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px]">
              {serviceLocations.map((loc) => (
                <span key={loc} className="flex items-center gap-1 hover:text-white transition-colors">
                  <span className="h-1 w-1 bg-blue-500 rounded-full"></span>
                  {loc}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Trust Seal credentials */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">INDUSTRY ACCREDITATION</h4>
            <p className="leading-relaxed font-normal text-slate-400">
              We operate strictly under Municipal Sanitary Safety guidelines. Proud members of the Master Plumbers Guild.
            </p>
            <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono">
              <div className="p-3 rounded-lg border border-slate-900 bg-slate-900/50 flex flex-col items-center justify-center gap-1">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300 font-bold">5-STAR</span>
                <span className="text-slate-500 truncate w-full">HomeAdvisor</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-900 bg-slate-900/50 flex flex-col items-center justify-center gap-1">
                <Wrench className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 font-bold">A+ RATED</span>
                <span className="text-slate-500 truncate w-full">Better Business</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Segment: Regulatory notes and copyrights */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-[11px] leading-relaxed select-none">
          <p className="text-center md:text-left">
            © {currentYear} PlumbQuick & Heating Inc. All residential and commercial rights reserved. <br />
            Services provided by licensed local master professionals.
          </p>
          <p className="flex items-center gap-1.5 text-center">
            Designed with <Heart className="w-3.5 h-3.5 text-red-500 animate-pulse" /> for extreme homeowner conversion.
          </p>
        </div>

      </div>
    </footer>
  );
}
