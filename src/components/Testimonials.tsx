import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, MessageSquare, ChevronLeft, ChevronRight, User } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Studio Udbhava transformed our steep hillside site into a physical monument. The travertine volumes rise out of the cliff as if carved by nature, and the internal light wells create a changing choreography of light every hour.",
    author: "Jonathan Harris",
    title: "Art Collector & Owner",
    project: "The Stone House, California",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "Our fine dining restaurant is wrapped in steam-bent oak. Not only did Priya deliver an iconic aesthetic that guests photograph continuously, but she solved complex sound reflection challenges using hidden acoustic panels behind the plaster.",
    author: "Karan Singhania",
    title: "Founder, Aura Culinary Group",
    project: "Aura Fine Dining, Mumbai",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "The writer's pavilion Priya designed is a study in quietness. By raising the floor platform half a meter off the soil, she preserved the root networks of our century-old olive grove while capturing the infinite Grecian horizon.",
    author: "Helene Vardalos",
    title: "International Novelist",
    project: "The Olive Villa, Greece",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-stone-100 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Header Title */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-center space-x-2 text-amber-800 font-mono text-xs uppercase tracking-[0.2em] font-semibold">
            <MessageSquare size={14} />
            <span>CLIENT TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-950 font-normal tracking-tight">
            Client Commendations
          </h2>
          <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-light">
            Read what private art collectors, culinary directors, and hospitality founders say about Studio Udbhava’s craftsmanship and attention to structural details.
          </p>
        </div>

        {/* Testimonials Core Carousels */}
        <div className="max-w-4xl mx-auto bg-white border border-stone-200/80 p-8 md:p-16 rounded-sm shadow-sm relative flex flex-col justify-between min-h-[350px]">
          <div className="absolute top-8 left-8 text-amber-100/40 pointer-events-none">
            <Quote size={80} className="stroke-1" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 relative z-10"
            >
              {/* Star Rating */}
              <div className="flex space-x-1 text-amber-500">
                {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" stroke="none" />
                ))}
              </div>

              {/* Quote block */}
              <p className="text-stone-850 text-base md:text-xl font-serif leading-relaxed italic">
                "{TESTIMONIALS[current].quote}"
              </p>

              {/* Author HUD details */}
              <div className="flex items-center space-x-4 pt-4 border-t border-stone-100">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-stone-200/80 bg-stone-50 flex-shrink-0">
                  <img
                    src={TESTIMONIALS[current].avatar}
                    alt={TESTIMONIALS[current].author}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-stone-950 font-semibold text-sm md:text-base">{TESTIMONIALS[current].author}</h4>
                  <p className="text-stone-500 text-xs mt-0.5">{TESTIMONIALS[current].title} • <span className="font-mono text-amber-800 font-semibold">{TESTIMONIALS[current].project}</span></p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Controls Panel */}
          <div className="flex justify-end space-x-2 pt-8 border-t border-stone-50 mt-8 relative z-10">
            <button
              onClick={prev}
              className="p-3 border border-stone-200 text-stone-500 hover:text-stone-950 hover:bg-stone-50 rounded-sm cursor-pointer transition-colors"
              aria-label="Previous commendation"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              className="p-3 border border-stone-200 text-stone-500 hover:text-stone-950 hover:bg-stone-50 rounded-sm cursor-pointer transition-colors"
              aria-label="Next commendation"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
