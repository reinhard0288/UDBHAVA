import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Play, Compass, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onNavigateToProjects: () => void;
  onOpenConsultation: () => void;
}

const HERO_SCENES = [
  {
    title: 'Luxury Residence',
    name: 'The Stone House',
    location: 'Beverly Hills, California',
    desc: 'A monolithic private residence carved from local travertine and French limestone.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1600',
    details: '12,500 sq ft • Completed 2025'
  },
  {
    title: 'Modern Villa',
    name: 'The Olive Villa',
    location: 'Peloponnese, Greece',
    desc: 'A minimalist pavilion floating above ancient olive terraces and Aegean horizons.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=85&w=1600',
    details: '6,200 sq ft • Completed 2024'
  },
  {
    title: 'Cafe',
    name: 'Monolith Cafe',
    location: 'Bangalore, India',
    desc: 'A brutalist espresso escape of raw concrete, sandblasted stone, and copper wells.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1600',
    details: '2,800 sq ft • Completed 2025'
  },
  {
    title: 'Restaurant',
    name: 'Aura Fine Dining',
    location: 'Mumbai, India',
    desc: 'Multi-sensory culinary chambers wrapped in steam-bent oak ribbons and warm fires.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1600',
    details: '5,500 sq ft • In Design 2026'
  },
  {
    title: 'Pub & Lounge',
    name: 'The Velvet Lounge',
    location: 'London, UK',
    desc: 'A moody subterranean brick vault bar layered in emerald velvets and Nero marble.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=85&w=1600',
    details: '4,200 sq ft • Completed 2024'
  },
  {
    title: 'Office',
    name: 'The Atrium Hub',
    location: 'Hyderabad, India',
    desc: 'Biophilic daylight-flooded professional clusters connected by suspended bamboo bridges.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=85&w=1600',
    details: '24,000 sq ft • Completed 2025'
  },
  {
    title: 'Retail Store',
    name: 'Obsidian Boutique',
    location: 'New York City, NY',
    desc: 'An architectural shadow flagship with chiseled basalt columns and matte contrasts.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=85&w=1600',
    details: '3,400 sq ft • Completed 2025'
  },
  {
    title: 'Hotel',
    name: 'Lumina Sanctuary',
    location: 'Udaipur, India',
    desc: 'Geothermal clifftop wellness suites opening to tranquil golden reflecting waters.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=85&w=1600',
    details: '45,000 sq ft • Under Construction'
  },
  {
    title: 'Commercial Building',
    name: 'The Helix Tower',
    location: 'Frankfurt, Germany',
    desc: 'A spiraling wind-aerated skyscraper wrapped in smart electrochromic shielding.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=85&w=1600',
    details: '180,000 sq ft • In Design 2026'
  },
  {
    title: 'Landscape Design',
    name: 'Zen Oasis Gardens',
    location: 'Kyoto, Japan',
    desc: 'Sculpted specimen black pine islands and cascading slate-walled pond channels.',
    image: 'https://images.unsplash.com/photo-1558904541-efa8c1a68fc6?auto=format&fit=crop&q=85&w=1600',
    details: '18,500 sq ft • Completed 2024'
  }
];

export default function Hero({ onNavigateToProjects, onOpenConsultation }: HeroProps) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 9000);
    return () => clearInterval(timer);
  }, [current]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev + 1) % HERO_SCENES.length);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  };

  const selectScene = (index: number) => {
    if (isAnimating || index === current) return;
    setIsAnimating(true);
    setCurrent(index);
  };

  return (
    <section id="home" className="relative w-full h-screen bg-stone-950 overflow-hidden">
      {/* Cinematic Background Images with Zoom & Pan */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait" onExitComplete={() => setIsAnimating(false)}>
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Subtle Ken Burns Pan Action */}
            <motion.div
              initial={{ scale: 1.05, x: -10, y: -5 }}
              animate={{ scale: 1.13, x: 10, y: 5 }}
              transition={{ duration: 10, ease: 'linear' }}
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_SCENES[current].image})` }}
            />
            {/* Elegant vignette and material-like stone/concrete grading */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/50" />
            <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-stone-950 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Content Area */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          
          {/* Architectural Story Block */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            {/* Scene HUD Detail */}
            <div className="flex items-center space-x-3 text-amber-400 font-mono text-[11px] uppercase tracking-[0.3em]">
              <Compass size={14} className="animate-spin-slow" />
              <span>{HERO_SCENES[current].title}</span>
              <span className="text-stone-500">•</span>
              <span className="text-stone-300">{HERO_SCENES[current].details}</span>
            </div>

            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={current}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -60, opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl md:text-6xl xl:text-7xl font-serif tracking-tight text-white font-normal leading-[1.1]"
                >
                  {HERO_SCENES[current].name}
                </motion.h1>
              </AnimatePresence>
            </div>

            <div className="overflow-hidden max-w-xl">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-stone-300 text-sm md:text-base leading-relaxed tracking-wide font-light"
                >
                  {HERO_SCENES[current].desc}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-4"
            >
              <button
                onClick={onNavigateToProjects}
                className="flex items-center justify-center space-x-3 bg-amber-800 hover:bg-amber-700 text-white px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm hover:shadow-xl hover:shadow-amber-950/20 cursor-pointer"
              >
                <span>Explore Portfolio</span>
                <ArrowRight size={14} />
              </button>
              <button
                onClick={onOpenConsultation}
                className="flex items-center justify-center space-x-3 border border-stone-200/30 hover:border-white text-white hover:bg-white/10 px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer"
              >
                <span>Book Consultation</span>
              </button>
            </motion.div>
          </div>

          {/* Interactive Environment selector */}
          <div className="lg:col-span-5 flex flex-col justify-end space-y-4">
            <div className="border-t border-stone-700/50 pt-4 hidden sm:block">
              <div className="text-[10px] text-stone-500 font-mono uppercase tracking-[0.2em] mb-4">
                CHOREOGRAPHED SCENES (01 - 10)
              </div>
              <div className="grid grid-cols-5 gap-2">
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectScene(idx)}
                    className="flex flex-col items-start space-y-2 group text-left cursor-pointer focus:outline-none"
                  >
                    <div className="relative w-full h-[3px] bg-stone-800 rounded-full overflow-hidden">
                      {current === idx && (
                        <motion.div
                          layoutId="activeBar"
                          className="absolute inset-0 bg-amber-500"
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 9, ease: 'linear' }}
                        />
                      )}
                      {current > idx && <div className="absolute inset-0 bg-stone-500" />}
                    </div>
                    <span
                      className={`text-[9px] font-mono tracking-wider truncate w-full ${
                        current === idx
                          ? 'text-amber-400 font-semibold'
                          : 'text-stone-500 group-hover:text-stone-300 transition-colors'
                      }`}
                    >
                      {scene.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Handles */}
            <div className="flex items-center justify-between sm:justify-end space-x-4 pt-4 sm:pt-0">
              <div className="flex items-center space-x-2 text-stone-400 font-mono text-xs">
                <span className="text-white font-semibold">{String(current + 1).padStart(2, '0')}</span>
                <span className="text-stone-600">/</span>
                <span>{String(HERO_SCENES.length).padStart(2, '0')}</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handlePrev}
                  className="p-3 border border-stone-800 text-stone-400 hover:text-white hover:bg-stone-900 rounded-sm cursor-pointer transition-all duration-300"
                  aria-label="Previous environment"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 border border-stone-800 text-stone-400 hover:text-white hover:bg-stone-900 rounded-sm cursor-pointer transition-all duration-300"
                  aria-label="Next environment"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Elegant floating badge introducing founder */}
      <div className="absolute top-28 right-6 md:right-12 z-20 hidden md:flex items-center space-x-3 bg-stone-900/60 backdrop-blur-md px-4 py-2 border border-stone-800 text-[10px] uppercase tracking-[0.2em] text-stone-300 rounded-sm font-mono">
        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
        <span>Founder: P. Mukunda Priya</span>
      </div>

      {/* Decorative vertical coordinates overlay */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col space-y-12 items-center text-stone-600 font-mono text-[9px] tracking-[0.4em] uppercase rotate-90">
        <span>Designing Spaces That Inspire</span>
      </div>
    </section>
  );
}
