import React from 'react';
import { Award, Eye, Target, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { TimelineEvent } from '../types';

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2017',
    title: 'Establishment of Studio Udbhava',
    description: 'Paluvadi Mukunda Priya opens the design doors in Bangalore, committing to subtractive, light-flooded architectural forms.',
  },
  {
    year: '2019',
    title: 'The Monograph Showcase',
    description: 'Awarded the "Architectural Horizon" citation for custom stone cladding integration in early private canyon commissions.',
  },
  {
    year: '2021',
    title: 'International Commissions',
    description: 'Expanded operations into Mediterranean cliffside residences, delivering the prototype floating wood structures of Greece.',
  },
  {
    year: '2023',
    title: 'Net-Zero Thermal Milestones',
    description: 'First high-performance ETFE-canopied biophilic atrium approved for construction in central commercial sectors.',
  },
  {
    year: '2025',
    title: 'Biennale Exhibition',
    description: 'Selected to exhibit our "Tactile Cave" study models at the International Architecture Biennale, representing avant-garde spatial stories.',
  },
];

const CORE_VALUES = [
  {
    title: 'Material Honesty',
    desc: 'We never hide structures. Concrete remains concrete, travertine displays its geological age, and cedar is charred to lock in its history.',
    icon: <Compass size={18} className="text-amber-800" />,
  },
  {
    title: 'Choreographed Daylight',
    desc: 'Light is our primary material. We use deep-cut apertures, vertical slits, and reflecting water avenues to structure daily shadows.',
    icon: <Sparkles size={18} className="text-amber-800" />,
  },
  {
    title: 'Geological Permanence',
    desc: 'We build structures that feel heavy, safe, and permanent, anchored directly into the cliffs and soil as if they grew out of bedrock.',
    icon: <Award size={18} className="text-amber-800" />,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
        
        {/* Core philosophy and Founder Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-center">
          
          {/* Left panel: Founder photo or vector abstract */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-amber-500/10 rounded-sm translate-x-4 translate-y-4 -z-10 border border-amber-500/20" />
            <div className="aspect-[3/4] bg-stone-900 border border-stone-800 overflow-hidden relative shadow-2xl rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=85&w=800"
                alt="Paluvadi Mukunda Priya, Founder & Chief Architect"
                className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              />
              {/* Overlay HUD name */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent p-6 text-white text-left">
                <span className="text-[9px] font-mono tracking-widest text-amber-400 uppercase">FOUNDER & PRINCIPAL</span>
                <h3 className="text-xl font-serif mt-1">Paluvadi Mukunda Priya</h3>
                <p className="text-stone-400 text-xs mt-1">Studio Udbhava Chief Architectural Officer</p>
              </div>
            </div>
          </div>

          {/* Right panel: Philosophy narrative */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">THE PHILOSOPHY</span>
              <h2 className="text-3xl md:text-5xl font-serif text-stone-950 tracking-tight leading-tight">
                "Designing Spaces That Inspire."
              </h2>
            </div>
            
            <p className="text-stone-700 text-sm md:text-base leading-relaxed font-light font-sans">
              Founded by Paluvadi Mukunda Priya, Studio Udbhava is an international architectural collective centering space design on geological permanence, material truth, and cinematic shadow. We reject the generic and the pre-fabricated. Our structures step cascading down cliff faces, anchor into rocky soil, and form private sanctuaries from the outer noise.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-stone-950">
                  <Target size={16} className="text-amber-800" />
                  <h4 className="text-xs uppercase font-mono tracking-wider font-semibold">Our Mission</h4>
                </div>
                <p className="text-stone-600 text-xs leading-relaxed">
                  To craft architectural environments that express contextual truth, celebrate rough split textures, and evoke deep psychological peace for occupants.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-stone-950">
                  <Eye size={16} className="text-amber-800" />
                  <h4 className="text-xs uppercase font-mono tracking-wider font-semibold">Our Vision</h4>
                </div>
                <p className="text-stone-600 text-xs leading-relaxed">
                  To establish a timeless architectural footprint that blends classical stone tectonics with modern ecological systems, serving as models of sustainable luxury.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Why Choose Studio Udbhava */}
        <div className="border-t border-stone-200/80 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">THE VALUES</span>
            <h3 className="text-2xl md:text-3xl font-serif text-stone-950">Why Choose Studio Udbhava</h3>
            <p className="text-stone-500 text-xs leading-relaxed">
              We operate outside standard template constraints, ensuring each structure remains unique to its soil geology and solar geometry.
            </p>
          </div>
          
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <div key={idx} className="p-6 bg-white border border-stone-200 rounded-sm space-y-4 flex flex-col justify-between shadow-sm">
                <div className="space-y-3">
                  <div className="p-2.5 bg-stone-50 border border-stone-200/60 rounded-sm w-fit">
                    {val.icon}
                  </div>
                  <h4 className="font-serif text-stone-900 text-base">{val.title}</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chronological Timeline Tracker */}
        <div className="border-t border-stone-200/80 pt-16 space-y-12 text-left">
          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">CHRONOLOGY TRACKER</span>
            <h3 className="text-2xl md:text-3xl font-serif text-stone-950">Milestones of Subtractive Architecture</h3>
          </div>

          <div className="relative border-l border-stone-200/80 pl-6 md:pl-12 ml-4 space-y-12">
            {TIMELINE_EVENTS.map((event, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[31px] md:-left-[55px] top-1 w-4 h-4 rounded-full bg-stone-100 border-2 border-stone-400 group-hover:border-amber-700 group-hover:bg-amber-100 transition-colors duration-300 z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-400 group-hover:bg-amber-700 transition-colors" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Year block */}
                  <div className="md:col-span-2">
                    <span className="text-xl font-serif font-bold text-amber-800 tracking-wide">{event.year}</span>
                  </div>
                  {/* Text block */}
                  <div className="md:col-span-10 space-y-2">
                    <h4 className="font-serif font-semibold text-stone-900 text-base md:text-lg group-hover:text-amber-800 transition-colors">{event.title}</h4>
                    <p className="text-stone-500 text-xs md:text-sm leading-relaxed max-w-2xl font-light">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
