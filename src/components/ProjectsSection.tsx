import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Grid, Layers, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data/projects';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'cafe', label: 'Cafes' },
  { id: 'restaurant', label: 'Restaurants' },
  { id: 'pub', label: 'Pubs & Lounges' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'interior', label: 'Interiors' },
  { id: 'landscape', label: 'Landscapes' },
];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 md:py-32 bg-stone-50 border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Section Title & Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center space-x-2 text-amber-800 font-mono text-xs uppercase tracking-[0.2em] font-semibold">
              <Grid size={14} />
              <span>STUDIO UDBHAVA PORTFOLIO</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-stone-950 font-normal tracking-tight">
              Crafting Immersive Environments
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed font-light">
              Explore our award-winning architectural commissions across residential, commercial, hospitality, and landscape design. Every space tells a continuous story of context, materiality, and light.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:max-w-xs flex-shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
            <input
              type="text"
              placeholder="Search by city, type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-200/80 focus:border-stone-400 focus:outline-none rounded-sm pl-11 pr-4 py-3.5 text-xs text-stone-800 tracking-wide font-mono shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-none border-b border-stone-200/60 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`text-xs uppercase tracking-widest font-mono font-semibold py-3 px-5 transition-all duration-300 border-b-2 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-amber-700 text-stone-950 bg-stone-100/50'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              {cat.label}
              <span className="text-[9px] text-stone-400 ml-1.5">
                ({cat.id === 'all' 
                  ? projects.length 
                  : projects.filter((p) => p.category === cat.id).length})
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid with Masonry Feel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group relative flex flex-col justify-between bg-white border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer rounded-sm overflow-hidden"
                onClick={() => onSelectProject(project)}
              >
                {/* Image Container with Zoom & Status HUD */}
                <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                  <img
                    src={project.coverImage}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-md px-3 py-1 border border-stone-800/40 text-[9px] font-mono tracking-widest text-white uppercase rounded-sm">
                    {project.category}
                  </div>
                  {/* Year badge */}
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 border border-stone-200/40 text-[9px] font-mono tracking-widest text-stone-900 uppercase rounded-sm font-semibold">
                    {project.year}
                  </div>
                  
                  {/* Status Indicator Bar */}
                  <div className="absolute bottom-4 left-4 bg-stone-900/90 backdrop-blur-sm px-3 py-1.5 border border-stone-800/50 rounded-sm flex items-center space-x-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Completed' ? 'bg-emerald-400 animate-pulse' : project.status === 'Under Construction' ? 'bg-amber-400' : 'bg-blue-400'}`} />
                    <span className="text-[8px] font-mono uppercase tracking-widest text-stone-200">{project.status}</span>
                  </div>
                </div>

                {/* Info details */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5 text-stone-400 text-xs font-mono">
                      <MapPin size={12} />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif text-stone-950 tracking-tight font-normal group-hover:text-amber-800 transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between border-t border-stone-100 pt-4 text-[11px] font-mono text-stone-500">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-stone-400 uppercase tracking-wider">PROJECT AREA</span>
                      <span className="text-stone-900 font-semibold">{project.area}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-stone-700 group-hover:text-amber-800 transition-colors uppercase font-semibold tracking-wider">
                      <span>Immersive File</span>
                      <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-stone-100 border border-stone-200 rounded-sm space-y-3">
            <p className="text-stone-500 text-sm font-mono uppercase tracking-wider">No matching blueprints found</p>
            <p className="text-stone-400 text-xs">Try selecting a different filter or adjusting your query terms.</p>
          </div>
        )}

      </div>
    </section>
  );
}
