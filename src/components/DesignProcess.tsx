import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Pencil, Settings, Hammer, Sparkles, CheckSquare, Layers, Clock } from 'lucide-react';

const PROCESS_STEPS = [
  {
    phase: '01',
    title: 'Geological Discovery',
    duration: '2 - 4 Weeks',
    icon: <Compass size={22} />,
    headline: 'Site Analysis & Solar Geometry Geometry',
    desc: 'Before drawing any lines, we analyze the topography, Canyon slopes, local soil mechanics, wind vectors, and exact solar paths throughout the year. We commit to understanding the physical context completely.',
    deliverables: ['Topographical Site Model', 'Solar Angles Analysis', 'Geotechnical Soil Appraisal', 'Conceptual Mood Board']
  },
  {
    phase: '02',
    title: 'Volumetric Concept',
    duration: '4 - 6 Weeks',
    icon: <Pencil size={22} />,
    headline: 'Carving Geometries & 3D Volumetrics',
    desc: 'We draft the core structural volume as a geological monolith, cutting deep skylight slots, vertical apertures, and water channels. We simulate the light movement across interior materials at different hours.',
    deliverables: ['3D Architectural Walkthroughs', 'Zoning Block Models', 'Initial Circulation Blueprints', 'Structural Volume Proposals']
  },
  {
    phase: '03',
    title: 'Material Detailing',
    duration: '3 - 5 Weeks',
    icon: <Layers size={22} />,
    headline: 'Travertine, Shou Sugi Ban, & Textures',
    desc: 'We select the specific material palette, specifying rough-split stone cladding, basalt pillars, and charred wood panels. We draft detailed mockups of the tactile shadow gaps and seamless floor transitions.',
    deliverables: ['Material Board Specification', 'Tactile Cladding Samples', 'Choreographed Lighting Plans', 'Door and Window Trim details']
  },
  {
    phase: '04',
    title: 'Structural Engineering',
    duration: '5 - 8 Weeks',
    icon: <Settings size={22} />,
    headline: 'Piles, Retaining Volumes, & Permits',
    desc: 'We engineer cascading retaining concrete walls, bedrock micro-piles, post-tensioned floor beams, and hidden ventilation ducts. We secure all municipal compliance, zoning approvals, and safety certificates.',
    deliverables: ['Structural Calculations File', 'Mechanical Ventilation schematics', 'Permits and Clearances', 'Construction Blueprint Dossier']
  },
  {
    phase: '05',
    title: 'Supervised Craftsmanship',
    duration: 'Ongoing',
    icon: <Hammer size={22} />,
    headline: 'On-Site White Concrete & Travertine Casts',
    desc: 'Studio Udbhava supervises the builders on-site. We inspect the casting of self-consolidating white concrete, check the timber mold textures, and direct the hand-assembly of monolithic stone bars.',
    deliverables: ['Bi-Weekly Quality Audits', 'Formwork Texture Inspection', 'Cladding alignment verification', 'Geotechnical stability logs']
  },
  {
    phase: '06',
    title: 'Bespoke Curation',
    duration: '2 - 3 Weeks',
    icon: <Sparkles size={22} />,
    headline: 'Mid-Century Furniture & Key Handover',
    desc: 'We furnish the spaces with selected mid-century icons and custom-carved benches. We verify that the smart glass systems and geothermal loops are running before handing over the keys.',
    deliverables: ['Bespoke Furniture installation', 'Geothermal and Smart Grid tests', 'Final Architectural Photography', 'Handover and Key presentation']
  }
];

export default function DesignProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 md:py-32 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">THE WORKFLOW</span>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-950 font-normal tracking-tight">
              The Architectural Journey
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed font-light">
              From the geological survey of natural rock canyons to the final curation of iconic furniture, discover how Paluvadi Mukunda Priya shepherds your sanctuary into physical reality.
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-stone-500 font-mono text-xs border border-stone-200/80 px-4 py-2 bg-white rounded-sm w-fit flex-shrink-0">
            <Clock size={14} className="text-amber-800" />
            <span>ESTIMATED DELIVERY CYCLE</span>
          </div>
        </div>

        {/* Process Step Selector & Interactive Core */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          
          {/* Timeline steps index */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold mb-2 block">STEPS CORE (01 - 06)</span>
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.phase}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-5 border rounded-sm transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                  activeStep === idx
                    ? 'bg-stone-950 text-white border-stone-950 shadow-md'
                    : 'bg-white text-stone-700 border-stone-200/80 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span className={`font-mono text-xs font-bold ${activeStep === idx ? 'text-amber-400' : 'text-stone-400 group-hover:text-stone-700'}`}>
                    {step.phase}
                  </span>
                  <span className={`font-serif text-base ${activeStep === idx ? 'text-white' : 'text-stone-900'}`}>
                    {step.title}
                  </span>
                </div>
                <span className={`text-[10px] font-mono ${activeStep === idx ? 'text-amber-500' : 'text-stone-400 group-hover:text-stone-600'}`}>
                  {step.duration}
                </span>
              </button>
            ))}
          </div>

          {/* Interactive display card */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-stone-200 shadow-sm flex flex-col justify-between rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none bg-[radial-gradient(#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-amber-800">
                    <div className="p-2 bg-stone-50 border border-stone-200 rounded-sm">
                      {PROCESS_STEPS[activeStep].icon}
                    </div>
                    <span className="text-xs font-mono uppercase tracking-[0.3em] font-semibold">PHASE {PROCESS_STEPS[activeStep].phase}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-stone-500 font-mono text-xs">
                    <Clock size={12} />
                    <span>Duration: {PROCESS_STEPS[activeStep].duration}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-850 uppercase font-semibold block">{PROCESS_STEPS[activeStep].headline}</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">{PROCESS_STEPS[activeStep].title}</h3>
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">{PROCESS_STEPS[activeStep].desc}</p>
                </div>

                <div className="border-t border-stone-150 pt-6 space-y-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">PRIMARY BLUEPRINTS & DELIVERABLES</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROCESS_STEPS[activeStep].deliverables.map((del, i) => (
                      <div key={i} className="flex items-center space-x-2 text-stone-700 text-xs">
                        <CheckSquare size={13} className="text-amber-800 flex-shrink-0" />
                        <span className="font-mono">{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
