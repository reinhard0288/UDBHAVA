import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Instagram, MapPin, Send, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ConsultationFormProps {
  prefillProjectName?: string;
}

export default function ConsultationForm({ prefillProjectName }: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Luxury Villa');
  const [area, setArea] = useState('5000');
  const [budget, setBudget] = useState('$500K - $1M');
  const [message, setMessage] = useState(prefillProjectName ? `I would love to book a design consultation modeled after the core aesthetics and floor plans of ${prefillProjectName}.` : '');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{ bookingId: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessData(null);

    try {
      const response = await fetch('/api/book-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, projectType, area, budget, message }),
      });

      if (!response.ok) {
        throw new Error('Failed to book consultation. Please try again.');
      }

      const data = await response.json();
      setSuccessData({
        bookingId: data.bookingId,
        message: data.message,
      });

      // Clear form
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-stone-900 text-stone-100 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="text-left space-y-4 max-w-xl">
          <span className="text-[10px] font-mono tracking-[0.2em] text-amber-400 uppercase font-semibold block">ENGAGEMENT DIRECTORY</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-normal tracking-tight">
            Book a Consultation
          </h2>
          <p className="text-stone-400 text-xs md:text-sm leading-relaxed font-light font-sans">
            Ready to frame your next sanctuary? Connect with Studio Udbhava to schedule a detailed design brief, geological survey, or structural appraisal.
          </p>
        </div>

        {/* Combined Columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-start">
          
          {/* Left Column: Coordinates & Information */}
          <div className="lg:col-span-5 space-y-10 text-left">
            
            {/* Direct Channels */}
            <div className="space-y-6">
              <span className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase font-semibold block border-b border-stone-800 pb-3">DIRECT CHANNELS</span>
              
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-stone-850 border border-stone-800 text-amber-400 rounded-sm">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-stone-500 block">Telephone Line</span>
                  <a href="tel:+918029548320" className="text-white hover:text-amber-400 font-sans tracking-wide font-medium text-sm transition-colors">+91 8029 548 320</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-stone-850 border border-stone-800 text-amber-400 rounded-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-stone-500 block">Digital Correspondence</span>
                  <a href="mailto:info@studioudbhava.com" className="text-white hover:text-amber-400 font-sans tracking-wide font-medium text-sm transition-colors">info@studioudbhava.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-stone-850 border border-stone-800 text-emerald-400 rounded-sm">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-stone-500 block">WhatsApp Secure</span>
                  <a href="https://wa.me/918029548320" target="_blank" rel="noopener noreferrer" className="text-white hover:text-emerald-400 font-sans tracking-wide font-medium text-sm transition-colors">Chat on WhatsApp</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-stone-850 border border-stone-800 text-pink-400 rounded-sm">
                  <Instagram size={18} />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-stone-500 block">Social Portfolio</span>
                  <a href="https://instagram.com/studioudbhava" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-400 font-sans tracking-wide font-medium text-sm transition-colors">@studioudbhava</a>
                </div>
              </div>
            </div>

            {/* Google Maps Satellite Blueprint Placeholder */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase font-semibold block border-b border-stone-800 pb-3">STUDIO GEOLOCATION</span>
              <div className="relative w-full h-[220px] bg-stone-850 rounded-sm overflow-hidden border border-stone-800 flex flex-col justify-between p-6">
                {/* Visual grid lines representing satellite navigation maps */}
                <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
                <div className="absolute inset-0 bg-cover bg-center opacity-10 filter grayscale saturate-200" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800)` }} />
                
                <div className="relative z-10 space-y-1 flex-grow">
                  <div className="flex items-center space-x-1.5 text-amber-400 font-mono text-[9px] uppercase tracking-widest font-bold">
                    <MapPin size={10} />
                    <span>Coordinates Logged</span>
                  </div>
                  <h4 className="text-white font-serif text-sm">Central Studio Suite</h4>
                  <p className="text-stone-400 text-xs font-light max-w-xs leading-relaxed mt-1">
                    Level 4, Monolith Pavilion, 12th Main Road, Indiranagar, Bangalore, 560038, India
                  </p>
                </div>

                <div className="relative z-10 pt-4 flex items-center justify-between text-[10px] font-mono text-stone-500 border-t border-stone-800">
                  <span>LAT: 12.9716° N</span>
                  <span>LNG: 77.5946° E</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: React Booking Form */}
          <div className="lg:col-span-7 bg-stone-850 border border-stone-800 p-8 md:p-12 rounded-sm shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:12px_12px]" />
            
            {successData ? (
              <div className="text-center py-12 space-y-6">
                <CheckCircle size={44} className="text-emerald-500 mx-auto animate-bounce" />
                <h3 className="font-serif text-white text-2xl">Consultation Brief Logged</h3>
                <p className="text-stone-350 text-sm max-w-md mx-auto leading-relaxed">
                  Your design brief has been safely queued into Studio Udbhava's reservation diary. Your ticket identification is <strong>{successData.bookingId}</strong>. Paluvadi Mukunda Priya or our lead coordinator will contact you at your email address within 24 hours.
                </p>
                <button
                  onClick={() => setSuccessData(null)}
                  className="border border-stone-600 hover:border-white text-stone-350 hover:text-white px-6 py-2.5 text-xs font-semibold uppercase tracking-widest font-mono cursor-pointer transition-colors"
                >
                  Book another space
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="border-b border-stone-800 pb-4">
                  <span className="text-[9px] font-mono tracking-widest text-amber-400 uppercase font-semibold">FORM PORTAL</span>
                  <h3 className="text-xl font-serif text-white mt-1">Design Brief Parameters</h3>
                </div>

                {errorMsg && (
                  <div className="bg-red-950/40 text-red-400 text-xs p-4 border border-red-900/50 flex items-center space-x-2 rounded-sm">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs text-stone-300">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Jonathan Harris"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Email Correspondence *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., jonathan@agency.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Secure Phone / Cell</label>
                    <input
                      type="tel"
                      placeholder="e.g., +91 99002 99002"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Project Sizing (SQ FT)</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    >
                      <option value="2000">Under 3,000 sq ft</option>
                      <option value="5000">3,000 - 8,000 sq ft</option>
                      <option value="15000">8,000 - 20,000 sq ft</option>
                      <option value="45000">Over 20,000 sq ft</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Project/Space Type</label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    >
                      <option>Luxury Villa</option>
                      <option>Brutalist Residence</option>
                      <option>Espresso Cafe Design</option>
                      <option>Fine Dining Restaurant</option>
                      <option>Moody Subterranean Lounge</option>
                      <option>Biophilic Office Complex</option>
                      <option>Zen Landscape Garden</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider block font-semibold text-stone-400">Target Budget Tier</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white focus:border-stone-600 outline-none rounded-sm transition-all"
                    >
                      <option>$150K - $350K</option>
                      <option>$350K - $850K</option>
                      <option>$850K - $2M</option>
                      <option>Over $2M (Monolithic tier)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-mono uppercase tracking-wider block font-semibold text-stone-400">Contextual Brief Directive & Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your site geology, material aspirations, or reference project details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 p-3.5 text-white text-xs font-sans focus:border-stone-600 outline-none rounded-sm transition-all"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white hover:bg-amber-400 text-stone-950 font-bold uppercase tracking-widest text-xs py-4 rounded-sm transition-all duration-300 disabled:bg-stone-650 disabled:text-stone-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                        <span>Logging brief parameters...</span>
                      </>
                    ) : (
                      <>
                        <Send size={12} />
                        <span>Submit Design Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
