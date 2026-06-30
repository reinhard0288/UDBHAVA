import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetail from './components/ProjectDetail';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import DesignProcess from './components/DesignProcess';
import Testimonials from './components/Testimonials';
import ConsultationForm from './components/ConsultationForm';
import ClientWorkspace from './components/ClientWorkspace';
import Footer from './components/Footer';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isHubOpen, setIsHubOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show/hide "Back to Top" HUD node
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set up intersection observer to dynamically highlight the active section in navigation
  useEffect(() => {
    const sections = ['home', 'projects', 'services', 'about', 'process', 'testimonials', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the active viewing band
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  return (
    <div id="app" className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-900 selection:text-white overflow-x-hidden antialiased">
      
      {/* 1. Header Navigation */}
      <Header 
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenWorkspace={() => setIsHubOpen(true)}
      />

      {/* 2. Hero Cinematic Stage */}
      <Hero 
        onNavigateToProjects={() => handleNavigate('projects')}
        onOpenConsultation={() => handleNavigate('contact')}
      />

      {/* 3. Projects Portfolio Grid Section */}
      <ProjectsSection 
        onSelectProject={(project) => {
          setSelectedProject(project);
        }} 
      />

      {/* 4. Services Divisions Section */}
      <ServicesSection />

      {/* 5. About & Philosophy Section */}
      <AboutSection />

      {/* 6. Dynamic Design Process Section */}
      <DesignProcess />

      {/* 7. Client Testimonials Section */}
      <Testimonials />

      {/* 8. Combined Contact & Consultation Booking Form */}
      <ConsultationForm prefillProjectName={selectedProject?.name} />

      {/* 9. Comprehensive Footer */}
      <Footer />

      {/* INTERACTIVE COMPONENT: Immersive fullscreen Project Details view */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => {
              setSelectedProject(null);
            }} 
            onBookSimilar={(projectName) => {
              setSelectedProject(null);
              // Focus on the design form
              setTimeout(() => {
                handleNavigate('contact');
              }, 100);
            }}
          />
        )}
      </AnimatePresence>

      {/* INTERACTIVE COMPONENT: Client Portal & AI Concept Hub overlay */}
      <AnimatePresence>
        {isHubOpen && (
          <ClientWorkspace 
            onClose={() => setIsHubOpen(false)} 
            prefillProjectName={selectedProject?.name}
          />
        )}
      </AnimatePresence>

      {/* Back to Top HUD indicator */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 bg-stone-950 text-white p-3.5 border border-stone-800 rounded-sm cursor-pointer shadow-xl hover:bg-amber-850 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
