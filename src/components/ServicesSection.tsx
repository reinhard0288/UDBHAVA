import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Building2, UtensilsCrossed, Compass, Trees, Sparkles, Check, ChevronDown, Award } from 'lucide-react';
import { services } from '../data/services';

const ICON_MAP: Record<string, React.ReactNode> = {
  Home: <Home size={22} />,
  Building2: <Building2 size={22} />,
  UtensilsCrossed: <UtensilsCrossed size={22} />,
  Compass: <Compass size={22} />,
  Trees: <Trees size={22} />,
  Sparkles: <Sparkles size={22} />,
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<string>(services[0].id);

  // Group services list into all the sixteen specified categories as sub-details to show comprehensive coverage
  const allSixteenRequestedServices = [
    { title: 'Residential Architecture', category: 'Architecture', desc: 'Bespoke residential designs representing pure geometric symmetry.' },
    { title: 'Luxury Villas', category: 'Architecture', desc: 'Prestige estates floating seamlessly off hillsides, shorelines, or forests.' },
    { title: 'Commercial Buildings', category: 'Architecture', desc: 'High-rise skyscrapers and flagship corporate developments.' },
    { title: 'Cafe Design', category: 'Hospitality', desc: 'Brutalist or warm organic espresso escapes celebrating coffee culture.' },
    { title: 'Restaurant Design', category: 'Hospitality', desc: 'Sensory fine dining chambers with steam-bent timber acoustic panels.' },
    { title: 'Pub & Lounge Design', category: 'Hospitality', desc: 'Moody subterranean brick lounges, velvet bar booths, and ambient warmth.' },
    { title: 'Retail Design', category: 'Architecture', desc: 'High-end concept flagships showcasing garments as sculptural art.' },
    { title: 'Office Interiors', category: 'Interior', desc: 'Biophilic co-working hubs, floating timber hubs, and dynamic lighting.' },
    { title: 'Hospitality & Hotels', category: 'Hospitality', desc: 'Lakeside or cliffside wellness sanctuaries, spa suites, and reflecting pools.' },
    { title: 'Interior Design', category: 'Interior', desc: 'Tactile wood millwork, shadow-gap stone walls, and curating rare furniture.' },
    { title: 'Landscape Design', category: 'Landscape', desc: 'Cascading slate water avenues, moss beds, and specimen black pines.' },
    { title: 'Renovation & Restoration', category: 'Architecture', desc: 'Restoring historic cellars, structural frames, and heritage landmarks.' },
    { title: '3D Visualization', category: 'Consultation', desc: 'Hyper-realistic material-accurate lighting simulations and video walkthroughs.' },
    { title: 'Construction Consultation', category: 'Consultation', desc: 'Engineering retaining concrete volumes, bedrock stabilization, and support frames.' },
    { title: 'Turnkey Projects & Handovers', category: 'Consultation', desc: 'End-to-end management, procurement of rare stone/textiles, and detail execution.' },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-stone-100 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center space-x-2 text-amber-800 font-mono text-xs uppercase tracking-[0.2em] font-semibold">
            <Award size={14} />
            <span>STUDIO SERVICES & DIVISIONS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-950 font-normal tracking-tight">
            Comprehensive Design Divisions
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed font-light">
            Studio Udbhava manages projects from initial site geology and raw volumetric blueprints to custom furniture curation and turnkey handover.
          </p>
        </div>

        {/* Divisions interactive display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          
          {/* Left panel: Division triggers */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold">DIVISIONS CORES</span>
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`w-full text-left p-6 border rounded-sm transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                  selectedService === service.id
                    ? 'bg-stone-950 text-white border-stone-950 shadow-md'
                    : 'bg-white text-stone-700 border-stone-200/80 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2.5 rounded-sm ${selectedService === service.id ? 'text-amber-400 bg-stone-900' : 'text-stone-500 bg-stone-50'}`}>
                    {ICON_MAP[service.iconName]}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest block text-amber-600 font-semibold">{service.category}</span>
                    <h3 className={`font-serif text-base md:text-lg ${selectedService === service.id ? 'text-white' : 'text-stone-900'}`}>
                      {service.title}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right panel: Active Division details */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-stone-200 shadow-sm flex flex-col justify-between rounded-sm">
            <AnimatePresence mode="wait">
              {services.map((service) => {
                if (service.id !== selectedService) return null;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center space-x-2 text-stone-450 font-mono text-xs uppercase tracking-wider">
                        <span>DIVISION PORTFOLIO PROFILE</span>
                        <span>•</span>
                        <span className="text-amber-800 font-semibold">{service.category}</span>
                      </div>
                      <h4 className="text-2xl md:text-3xl font-serif text-stone-950">{service.title}</h4>
                      <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">{service.description}</p>
                      
                      <div className="space-y-4 pt-4">
                        <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">PRIMARY CAPABILITIES</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {service.details.map((detail, idx) => (
                            <div key={idx} className="flex items-start space-x-3 text-sm text-stone-600 bg-stone-50 p-4 border border-stone-200/50 rounded-sm">
                              <Check size={14} className="text-emerald-600 mt-1 flex-shrink-0" />
                              <span className="font-sans font-light leading-snug">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-stone-150 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <span className="text-xs text-stone-500 font-sans italic">Custom parameters suited to extreme locations.</span>
                      <a href="#contact" className="text-xs uppercase tracking-widest font-mono text-amber-800 font-bold hover:text-stone-950 transition-colors flex items-center space-x-1">
                        <span>Discuss this division</span>
                        <ChevronDown size={14} className="-rotate-90" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

        {/* 16 specified capabilities checklist */}
        <div className="border-t border-stone-200 pt-16 space-y-10">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-stone-400 uppercase font-semibold">FULL CORE DIRECTORY</span>
            <h3 className="text-xl md:text-2xl font-serif text-stone-950">Architectural & Operational Scope</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allSixteenRequestedServices.map((reqServ, index) => (
              <div key={index} className="bg-white border border-stone-200/60 p-6 rounded-sm space-y-3 shadow-sm hover:shadow-md hover:border-stone-300 transition-all">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest bg-stone-100 px-2 py-0.5 border border-stone-200">{reqServ.category}</span>
                  <span className="text-[9px] font-mono text-amber-700 font-semibold tracking-wider">#{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="font-serif text-stone-900 text-base">{reqServ.title}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{reqServ.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
