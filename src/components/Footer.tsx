import React from 'react';
import { Mail, Phone, MapPin, Grid, Heart, Landmark } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800/80 py-16 md:py-20 text-left">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <Landmark size={20} className="text-amber-400" />
              <span className="font-serif tracking-wider text-lg font-bold">STUDIO UDBHAVA</span>
            </div>
            <p className="text-stone-400 text-xs italic leading-relaxed font-light">
              "Designing Spaces That Inspire."
            </p>
            <p className="text-stone-500 text-xs leading-relaxed max-w-sm">
              We operate an international commission register, developing heavy architectural forms, subtractive light wells, and ecological passive luxury sanctuaries.
            </p>
          </div>

          {/* Directory Links */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase font-semibold block">DIRECTORY</span>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-amber-400 transition-colors">Home Canopy</a></li>
              <li><a href="#projects" className="hover:text-amber-400 transition-colors">Commission Blueprints</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Our Divisions</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">The Philosophy</a></li>
            </ul>
          </div>

          {/* Core Workflow links */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase font-semibold block">THE WORKFLOW</span>
            <ul className="space-y-2 text-xs">
              <li><a href="#process" className="hover:text-amber-400 transition-colors">Architectural Journey</a></li>
              <li><a href="#testimonials" className="hover:text-amber-400 transition-colors">Commendations</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Engagement Desk</a></li>
            </ul>
          </div>

          {/* Geographic Coordinates & Contacts */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase font-semibold block">COORDINATES & INQUIRIES</span>
            <ul className="space-y-3 text-xs font-mono">
              <li className="flex items-start space-x-2">
                <MapPin size={13} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="font-sans leading-snug">Monolith Pavilion, 12th Main Road, Indiranagar, Bangalore, 560038</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={13} className="text-amber-400 flex-shrink-0" />
                <span>+91 8029 548 320</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={13} className="text-amber-400 flex-shrink-0" />
                <span>info@studioudbhava.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Legal Bar & Founder tribute */}
        <div className="border-t border-stone-850 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-stone-500">
          <div>
            <span>© {currentYear} Studio Udbhava. All Rights Reserved.</span>
            <span className="mx-2">•</span>
            <a href="#privacy" className="hover:text-stone-300 transition-colors">Privacy Charter</a>
            <span className="mx-2">•</span>
            <a href="#terms" className="hover:text-stone-300 transition-colors">Tectonics Code</a>
          </div>
          
          <div className="flex items-center space-x-1.5 text-stone-400">
            <span>Commissioned by</span>
            <span className="text-amber-400 font-semibold font-serif">Paluvadi Mukunda Priya</span>
            <Heart size={10} className="text-rose-500 animate-pulse fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
