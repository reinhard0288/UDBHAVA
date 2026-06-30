import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenWorkspace: () => void;
}

export default function Header({ activeSection, onNavigate, onOpenWorkspace }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Studio' },
    { id: 'process', label: 'Design Process' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-stone-50/95 backdrop-blur-md shadow-sm border-b border-stone-200/40 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex flex-col items-start text-left group cursor-pointer"
        >
          <span className="text-xl md:text-2xl font-serif tracking-widest text-stone-950 font-semibold uppercase group-hover:text-amber-700 transition-colors duration-300">
            Studio Udbhava
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium font-mono mt-0.5 group-hover:text-stone-800 transition-colors duration-300">
            Mukunda Priya
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm uppercase tracking-wider font-medium cursor-pointer transition-all duration-300 relative py-1 ${
                activeSection === item.id
                  ? 'text-amber-800'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-700"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button & Client Portal Toggle */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onOpenWorkspace}
            className="flex items-center space-x-2 border border-stone-300 text-stone-700 hover:text-stone-950 hover:bg-stone-100/50 px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-300 rounded-sm cursor-pointer"
          >
            <UserCheck size={14} className="text-stone-500" />
            <span>Client Workspace</span>
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="flex items-center space-x-2 bg-stone-950 hover:bg-amber-850 text-white px-5 py-2.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm hover:shadow-lg hover:shadow-stone-950/10 cursor-pointer"
          >
            <Sparkles size={13} className="text-amber-400" />
            <span>Book Consultation</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-stone-800 hover:text-stone-950 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-stone-50 border-b border-stone-200 shadow-xl px-8 py-8 flex flex-col space-y-6 lg:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-base uppercase tracking-wider font-medium py-1 border-b border-stone-200/50 ${
                    activeSection === item.id ? 'text-amber-800 font-bold' : 'text-stone-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col space-y-3 pt-4 border-t border-stone-200/80">
              <button
                onClick={() => {
                  onOpenWorkspace();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center space-x-2 border border-stone-300 text-stone-700 py-3 text-xs uppercase tracking-wider font-bold rounded-sm"
              >
                <UserCheck size={14} className="text-stone-500" />
                <span>Client Workspace</span>
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="flex items-center justify-center space-x-2 bg-stone-950 text-white py-3 text-xs uppercase tracking-wider font-bold rounded-sm"
              >
                <Sparkles size={14} className="text-amber-400" />
                <span>Book Consultation</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
