import React, { useState, useEffect } from 'react';
import { X, Play, MapPin, Calendar, Compass, Layers, Minimize2, ChevronRight, Check, ArrowRight, Video, FileText, Hammer, Lightbulb, Armchair } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { projects } from '../data/projects';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onBookSimilar: (projectName: string) => void;
}

export default function ProjectDetail({ project, onClose, onBookSimilar }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState<'completed' | 'renders' | 'construction'>('completed');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Esc key closes overlay or modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedImage) setSelectedImage(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, onClose]);

  // Prevent scroll when detail is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const getGalleryImages = () => {
    if (activeTab === 'completed') return project.completedImages;
    if (activeTab === 'renders') return project.renders;
    return project.constructionImages;
  };

  const similarProjects = projects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-md overflow-y-auto"
    >
      <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col relative">
        
        {/* Fixed Header bar inside detail */}
        <div className="sticky top-0 z-50 w-full bg-stone-50/90 backdrop-blur-md border-b border-stone-200/50 py-4 px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-xs uppercase font-mono tracking-[0.2em] text-stone-500">Project Profile</span>
            <span className="text-stone-300">/</span>
            <span className="text-xs uppercase font-mono tracking-[0.2em] font-semibold text-amber-800">{project.name}</span>
          </div>
          <button
            onClick={onClose}
            className="flex items-center space-x-2 text-stone-600 hover:text-stone-950 px-3 py-1.5 border border-stone-200 hover:border-stone-400 rounded-sm text-xs font-mono tracking-widest uppercase cursor-pointer transition-all duration-300"
          >
            <X size={14} />
            <span>Close (ESC)</span>
          </button>
        </div>

        {/* Cinematic Hero */}
        <div className="relative w-full h-[65vh] bg-stone-950 overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${project.coverImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/30" />
          </div>

          <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-6 md:px-12 pb-12 flex flex-col justify-end text-white">
            <div className="flex items-center space-x-2 text-amber-400 font-mono text-[11px] uppercase tracking-[0.2em] mb-3">
              <MapPin size={12} />
              <span>{project.location}</span>
              <span className="text-stone-500">•</span>
              <Calendar size={12} />
              <span>{project.year}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight leading-tight max-w-4xl">{project.name}</h1>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full flex-grow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
            
            {/* Left Column: Story, Concept, Details */}
            <div className="lg:col-span-8 space-y-16">
              
              {/* Overview & Story */}
              <div className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-serif text-stone-950">Overview & The Narrative</h2>
                <p className="text-stone-700 text-base md:text-lg leading-relaxed font-light font-sans">{project.overview}</p>
                <div className="border-l border-amber-700 pl-6 space-y-3">
                  <h3 className="text-xs uppercase font-mono tracking-[0.2em] text-amber-900 font-semibold">THE STORY BEHIND</h3>
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">{project.story}</p>
                </div>
              </div>

              {/* Design Concept */}
              <div className="bg-stone-100 p-8 md:p-12 border border-stone-200/50 space-y-6 rounded-sm">
                <div className="flex items-center space-x-3 text-amber-800">
                  <Compass size={20} className="text-amber-700" />
                  <span className="text-xs uppercase font-mono tracking-[0.3em] font-semibold">Architectural Concept</span>
                </div>
                <h3 className="text-xl md:text-2xl font-serif text-stone-950">{project.concept}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-3">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-stone-500 block">THE OBSTACLE</span>
                    <p className="text-stone-600 text-sm leading-relaxed">{project.challenges}</p>
                  </div>
                  <div className="space-y-3 border-t md:border-t-0 md:border-l border-stone-200 pt-4 md:pt-0 md:pl-8">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-850 block">THE SOLUTION</span>
                    <p className="text-stone-600 text-sm leading-relaxed">{project.solutions}</p>
                  </div>
                </div>
              </div>

              {/* Client Requirements Checklist */}
              <div className="space-y-6">
                <h3 className="text-xs uppercase font-mono tracking-[0.2em] text-stone-500 font-semibold">CLIENT DIRECTIVES</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-stone-700 bg-stone-100/50 p-4 border border-stone-200/40 rounded-sm">
                      <div className="p-1 bg-amber-50 rounded-full mt-0.5 border border-amber-200/60">
                        <Check size={12} className="text-amber-800" />
                      </div>
                      <span className="text-sm font-sans leading-normal">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials and Specifications */}
              <div className="space-y-8">
                <h3 className="text-2xl font-serif text-stone-950">Materials & Custom Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Material Cards */}
                  {project.materials.map((mat, idx) => (
                    <div key={idx} className="p-6 bg-white border border-stone-200 rounded-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                      <div>
                        <div className="flex items-center space-x-2 text-stone-400 mb-4">
                          <Layers size={16} />
                          <span className="text-[10px] uppercase font-mono tracking-wider">{mat.type}</span>
                        </div>
                        <h4 className="text-stone-900 font-medium text-base mb-2">{mat.name}</h4>
                        <p className="text-stone-500 text-xs leading-relaxed">{mat.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Lighting and Furniture dropdown details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="bg-stone-100/40 border border-stone-200 p-6 rounded-sm space-y-4">
                    <div className="flex items-center space-x-2 text-amber-800">
                      <Lightbulb size={18} />
                      <h4 className="text-xs uppercase font-mono tracking-wider font-semibold">Choreographed Lighting</h4>
                    </div>
                    <div className="space-y-4">
                      {project.lighting.map((light, idx) => (
                        <div key={idx} className="text-xs font-sans">
                          <span className="font-semibold text-stone-850 block">{light.type}</span>
                          <span className="text-stone-500 block mt-0.5">Atmosphere: {light.effect} • Spec: {light.spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-stone-100/40 border border-stone-200 p-6 rounded-sm space-y-4">
                    <div className="flex items-center space-x-2 text-stone-800">
                      <Armchair size={18} />
                      <h4 className="text-xs uppercase font-mono tracking-wider font-semibold">Furniture and Objects</h4>
                    </div>
                    <div className="space-y-4">
                      {project.furniture.map((furn, idx) => (
                        <div key={idx} className="text-xs font-sans">
                          <span className="font-semibold text-stone-850 block">{furn.piece}</span>
                          <span className="text-stone-500 block mt-0.5">Designer: {furn.designer} • {furn.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floor Plan blue print container */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-stone-600">
                  <FileText size={18} />
                  <h3 className="text-xs uppercase font-mono tracking-[0.2em] font-semibold">SPATIAL SCHEMATICS & FLOOR PLAN</h3>
                </div>
                <div className="relative w-full h-[350px] bg-stone-900 overflow-hidden flex items-center justify-center rounded-sm border border-stone-800 cursor-zoom-in group" onClick={() => setSelectedImage(project.floorPlanImage)}>
                  <div className="absolute inset-0 opacity-20 bg-cover bg-center filter grayscale contrast-125" style={{ backgroundImage: `url(${project.coverImage})` }} />
                  {/* Grid lines to resemble architectural drawing boards */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
                  <div className="relative z-10 p-6 flex flex-col items-center text-center max-w-sm space-y-4">
                    <span className="text-amber-400 font-mono text-[10px] tracking-[0.3em] uppercase">BLUEPRINT LAYOUT MOCK</span>
                    <h4 className="text-white font-serif text-lg">Detailed Spatial Zoning Schematic</h4>
                    <p className="text-stone-400 text-xs">A comprehensive structural drawing outlining circulation vectors and custom furniture arrangements.</p>
                    <span className="text-amber-500 text-xs font-mono font-bold tracking-widest uppercase border border-amber-500/30 px-3 py-1 bg-stone-950/80 group-hover:bg-amber-800 group-hover:text-white transition-all duration-300">Click to Inspect blueprint</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Key Details, Dynamic galleries, CTAs */}
            <div className="lg:col-span-4 space-y-12">
              
              {/* Project Specifications HUD */}
              <div className="border border-stone-200/80 p-8 space-y-6 bg-white shadow-sm rounded-sm">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-stone-500 font-semibold border-b border-stone-200 pb-3">STRUCTURAL SPECS</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500">Location</span>
                    <span className="font-semibold text-stone-900">{project.location}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500">Category</span>
                    <span className="font-semibold uppercase text-stone-900 font-mono text-xs text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-100">{project.category}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500">Year</span>
                    <span className="font-semibold text-stone-900">{project.year}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500">Project Area</span>
                    <span className="font-semibold text-stone-900">{project.area}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500">Project Status</span>
                    <span className="font-semibold text-stone-950 flex items-center space-x-1.5">
                      <span className={`w-2 h-2 rounded-full ${project.status === 'Completed' ? 'bg-emerald-500' : project.status === 'Under Construction' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                      <span>{project.status}</span>
                    </span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-4 space-y-3">
                  <button
                    onClick={() => onBookSimilar(project.name)}
                    className="w-full bg-stone-950 hover:bg-amber-850 text-white py-4 px-6 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm hover:shadow-lg cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Book Similar Design</span>
                    <ArrowRight size={14} />
                  </button>
                  <p className="text-center text-[10px] text-stone-500 font-mono tracking-wide">
                    Request a bespoke architectural design consultation modeled after {project.name}.
                  </p>
                </div>
              </div>

              {/* Dynamic Interactive Gallery tabbed container */}
              <div className="space-y-6">
                <div className="flex border-b border-stone-200">
                  <button
                    onClick={() => setActiveTab('completed')}
                    className={`flex-1 text-center py-3 text-xs uppercase tracking-widest font-semibold font-mono border-b-2 transition-all ${
                      activeTab === 'completed' ? 'border-amber-700 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    Completed
                  </button>
                  <button
                    onClick={() => setActiveTab('renders')}
                    className={`flex-1 text-center py-3 text-xs uppercase tracking-widest font-semibold font-mono border-b-2 transition-all ${
                      activeTab === 'renders' ? 'border-amber-700 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    3D Renders
                  </button>
                  <button
                    onClick={() => setActiveTab('construction')}
                    className={`flex-1 text-center py-3 text-xs uppercase tracking-widest font-semibold font-mono border-b-2 transition-all ${
                      activeTab === 'construction' ? 'border-amber-700 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    Construction
                  </button>
                </div>

                {/* Masonry-like dynamic photo cards */}
                <div className="grid grid-cols-2 gap-3">
                  {getGalleryImages().map((imgUrl, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedImage(imgUrl)}
                      className="relative h-28 md:h-36 bg-stone-100 overflow-hidden cursor-pointer group rounded-sm border border-stone-200/40"
                    >
                      <img
                        src={imgUrl}
                        alt={`${project.name} gallery ${index}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-[10px] text-white uppercase tracking-widest font-mono">View Photo</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Video Walkthrough Interactive Panel */}
              <div className="bg-stone-900 p-6 border border-stone-800 space-y-4 rounded-sm text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(${project.coverImage})` }} />
                <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full animate-pulse">
                    <Video size={20} />
                  </div>
                  <h4 className="text-white font-serif text-base">Video Walkthrough</h4>
                  <p className="text-stone-400 text-xs max-w-xs">Experience a cinematic drone flight path and space traversal of {project.name}.</p>
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="flex items-center space-x-2 bg-white text-stone-950 font-semibold uppercase tracking-widest text-[10px] px-5 py-2.5 rounded-sm hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    <Play size={10} fill="currentColor" />
                    <span>Watch Simulation</span>
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Similar Projects Section */}
          {similarProjects.length > 0 && (
            <div className="border-t border-stone-200/80 mt-20 pt-16 space-y-8">
              <h3 className="text-xl md:text-2xl font-serif text-stone-950">Similar Designs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {similarProjects.map((similar) => (
                  <div
                    key={similar.id}
                    className="group bg-white border border-stone-200/80 p-4 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 hover:shadow-md transition-shadow cursor-pointer rounded-sm"
                    onClick={() => {
                      // Navigate to similar project
                      setSelectedImage(null);
                      setIsVideoPlaying(false);
                      // Instantly set the detail scroll back to top
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      onBookSimilar(similar.name); // Simple interactive shortcut or navigate
                    }}
                  >
                    <div className="w-full md:w-36 h-24 bg-stone-100 rounded-sm overflow-hidden flex-shrink-0">
                      <img
                        src={similar.coverImage}
                        alt={similar.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-grow space-y-2">
                      <span className="text-[9px] uppercase font-mono tracking-widest text-amber-800">{similar.category}</span>
                      <h4 className="font-serif text-stone-900 group-hover:text-amber-800 transition-colors text-base">{similar.name}</h4>
                      <p className="text-stone-500 text-xs line-clamp-1">{similar.location}</p>
                    </div>
                    <ChevronRight size={18} className="text-stone-400 group-hover:text-stone-950 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Big Footer details */}
        <div className="bg-stone-950 py-12 border-t border-stone-900">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-stone-500 text-xs">
            <span>Studio Udbhava Portfolio © 2026. All rights Reserved.</span>
            <span className="mt-4 md:mt-0 uppercase tracking-widest font-mono text-[10px]">Mukunda Priya</span>
          </div>
        </div>

      </div>

      {/* Lightbox for large-scale image inspecting */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white hover:text-amber-400 p-2 cursor-pointer"
            >
              <Minimize2 size={24} />
            </button>
            <img
              src={selectedImage}
              alt="Inspected architectural document"
              className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl border border-stone-800"
            />
            <p className="text-stone-500 font-mono text-xs mt-4 uppercase tracking-[0.2em]">Press ESC or Click anywhere to close</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Simulation Modal */}
      <AnimatePresence>
        {isVideoPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
          >
            <div className="bg-stone-900 w-full max-w-4xl aspect-video rounded-sm border border-stone-800 overflow-hidden relative shadow-2xl">
              <button
                onClick={() => setIsVideoPlaying(false)}
                className="absolute top-4 right-4 z-20 text-white/80 hover:text-white bg-black/40 hover:bg-black/80 p-2 rounded-full cursor-pointer"
              >
                <X size={18} />
              </button>
              
              {/* Fallback elegant video render using native frame or beautifully simulated traversal */}
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1&playlist=dQw4w9WgXcQ"
                title="Cinematic Space walkthrough"
                className="w-full h-full border-none pointer-events-none opacity-40 scale-105"
              />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/60 text-center text-white">
                <div className="max-w-md space-y-4">
                  <span className="text-[10px] text-amber-400 font-mono tracking-[0.4em] uppercase">CINEMATIC WALKTHROUGH SIMULATION</span>
                  <h3 className="text-2xl font-serif">Spatial Traversal Flight</h3>
                  <p className="text-stone-350 text-xs">This high-fidelity 3D path walks through the grand atrium, natural slate terraces, and cantilevered pavilions of {project.name}, reflecting the real physical model designed by Studio Udbhava.</p>
                  <button
                    onClick={() => setIsVideoPlaying(false)}
                    className="border border-stone-600 hover:border-white px-5 py-2 text-xs uppercase tracking-widest font-mono"
                  >
                    Back to Portfolio
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
