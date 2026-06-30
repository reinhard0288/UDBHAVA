import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, DollarSign, Video, Play, Compass, FileText, CheckCircle, ChevronRight, User, Key, ArrowRight, Download, Calculator, Lock, Eye, Check, AlertCircle } from 'lucide-react';
import { AIConceptResponse } from '../types';

interface ClientWorkspaceProps {
  onClose: () => void;
  prefillProjectName?: string;
}

export default function ClientWorkspace({ onClose, prefillProjectName }: ClientWorkspaceProps) {
  const [activeFeature, setActiveFeature] = useState<'ai-generator' | 'progress-board' | 'booking' | 'estimator' | 'walkthrough' | 'blog'>('ai-generator');
  
  // 1. Client Dashboard Login & Progress Board States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('client@stonehouse.com');
  const [password, setPassword] = useState('password');
  const [loginError, setLoginError] = useState('');

  // 2. AI Concept Generator States
  const [spaceType, setSpaceType] = useState('Luxury Villa');
  const [siteContext, setSiteContext] = useState('Steep Redwood Forest Canyon');
  const [primaryMaterial, setPrimaryMaterial] = useState('Chiseled German Limestone');
  const [aestheticMood, setAestheticMood] = useState('Cozy Brutalist & Atmospheric');
  const [sustainabilityLevel, setSustainabilityLevel] = useState<'standard' | 'high' | 'net-zero'>('net-zero');
  const [isLoadingConcept, setIsLoadingConcept] = useState(false);
  const [conceptResult, setConceptResult] = useState<AIConceptResponse | null>(null);
  const [aiError, setAiError] = useState('');

  // 3. Appointment Booking States
  const [bookName, setBookName] = useState('');
  const [bookEmail, setBookEmail] = useState('');
  const [bookDate, setBookDate] = useState('2026-07-05');
  const [bookTime, setBookTime] = useState('11:00');
  const [bookNotes, setBookNotes] = useState(prefillProjectName ? `Discuss similar design details modeled after ${prefillProjectName}` : '');
  const [isBooked, setIsBooked] = useState(false);

  // 4. Cost Estimator States
  const [estType, setEstType] = useState('residential');
  const [estSize, setEstSize] = useState(5000);
  const [estQuality, setEstQuality] = useState('signature'); // elite, monolith
  const [addons, setAddons] = useState({
    geothermal: true,
    smartGlass: false,
    greenRoof: false,
    reflectingPool: true,
  });

  // 5. Walkthrough States
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // MOCK BLOG DATA
  const BLOG_ARTICLES = [
    { title: 'The Weight of Limestone: Honesty in Slabs', date: 'June 18, 2026', read: '4 min read', desc: 'A field report on sourcing split-face French limestone and managing vertical thermal expansion on canyon cliffs.' },
    { title: 'Choreographing Canyon Shadows', date: 'May 29, 2026', read: '7 min read', desc: 'How vertical 50mm skylight slits create shifting shafts of high-contrast natural light throughout the winter solstice.' },
    { title: 'The Acoustics of Steam-Bent Oak Ribs', date: 'April 14, 2026', read: '5 min read', desc: 'Engineering continuous timber ribbon ceiling baffles to absorb culinary din while maintaining luxurious fluid geometries.' },
  ];

  // Call the server API for AI concept generation
  const handleGenerateConcept = async () => {
    setIsLoadingConcept(true);
    setAiError('');
    setConceptResult(null);

    try {
      const response = await fetch('/api/generate-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          spaceType,
          siteContext,
          primaryMaterial,
          aestheticMood,
          sustainabilityLevel,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate. Ensure server is active.');
      }

      const data = await response.json();
      setConceptResult(data);
    } catch (err: any) {
      setAiError(err.message || 'API connection failed. Falling back to built-in generator.');
    } finally {
      setIsLoadingConcept(false);
    }
  };

  // Mock Login Action
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'client@stonehouse.com' && password === 'password') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid client credentials. Use client@stonehouse.com / password.');
    }
  };

  // Mock Booking Action
  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName || !bookEmail) return;
    setIsBooked(true);
  };

  // Cost Estimation Calculations
  const calculateCosts = () => {
    let baseRate = 180; // per sq ft
    if (estType === 'commercial') baseRate = 220;
    if (estType === 'cafe' || estType === 'restaurant' || estType === 'pub') baseRate = 260;

    let qualityMultiplier = 1;
    if (estQuality === 'signature') qualityMultiplier = 1.35;
    if (estQuality === 'monolith') qualityMultiplier = 1.8;

    let totalEst = estSize * baseRate * qualityMultiplier;

    // Addons
    if (addons.geothermal) totalEst += 45000;
    if (addons.smartGlass) totalEst += 32000;
    if (addons.greenRoof) totalEst += 28000;
    if (addons.reflectingPool) totalEst += 18000;

    const designFee = totalEst * 0.12;
    const engineeringFee = totalEst * 0.05;
    const constructionCost = totalEst * 0.83;

    return {
      total: Math.round(totalEst),
      design: Math.round(designFee),
      engineering: Math.round(engineeringFee),
      construction: Math.round(constructionCost),
      duration: Math.ceil(estSize / 1000) + 8, // Months
    };
  };

  const costResult = calculateCosts();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-md overflow-y-auto flex items-center justify-center p-4 md:p-8"
    >
      <div className="bg-stone-50 w-full max-w-6xl min-h-[80vh] border border-stone-200 text-stone-900 rounded-sm shadow-2xl flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side: Navigation panel of features */}
        <div className="lg:w-72 bg-stone-900 text-stone-100 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800">
          <div className="space-y-8">
            <div>
              <span className="text-[10px] tracking-[0.3em] font-mono text-amber-400 uppercase font-semibold block">FUTURE ARCHITECTURE</span>
              <h2 className="text-xl font-serif text-white mt-1">Udbhava Hub</h2>
              <p className="text-stone-400 text-xs mt-1">Immersive Client Suite</p>
            </div>

            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => setActiveFeature('ai-generator')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'ai-generator' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <Sparkles size={14} />
                <span>AI Concept Lab</span>
              </button>

              <button
                onClick={() => setActiveFeature('progress-board')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'progress-board' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <FileText size={14} />
                <span>Client Progress</span>
              </button>

              <button
                onClick={() => setActiveFeature('booking')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'booking' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <Calendar size={14} />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={() => setActiveFeature('estimator')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'estimator' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <Calculator size={14} />
                <span>Cost Estimator</span>
              </button>

              <button
                onClick={() => setActiveFeature('walkthrough')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'walkthrough' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <Compass size={14} />
                <span>360° Walkthrough</span>
              </button>

              <button
                onClick={() => setActiveFeature('blog')}
                className={`w-full text-left p-3 rounded-sm text-xs font-mono tracking-wider uppercase font-semibold flex items-center space-x-3 cursor-pointer ${
                  activeFeature === 'blog' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:bg-stone-800/50 hover:text-white'
                }`}
              >
                <FileText size={14} />
                <span>Studio Insights</span>
              </button>
            </nav>
          </div>

          <div className="pt-8 border-t border-stone-800 flex justify-between items-center text-xs text-stone-500 font-mono">
            <span>UDB-HUB V1.0</span>
            <button onClick={onClose} className="text-amber-500 hover:text-white transition-colors cursor-pointer">
              Exit Portal
            </button>
          </div>
        </div>

        {/* Right Side: Active feature workspace */}
        <div className="flex-grow p-8 md:p-12 overflow-y-auto max-h-[85vh] lg:max-h-[unset] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            
            {/* 1. AI CONCEPT GENERATOR */}
            {activeFeature === 'ai-generator' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                <div className="space-y-2 border-b border-stone-200 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-800 font-semibold uppercase">ACTIVE EXPERIMENTAL STAGE</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">AI Space Concept Generator</h3>
                  <p className="text-stone-500 text-xs">
                    Input your custom design parameters and watch Studio Udbhava’s fine-tuned Gemini model generate an exquisite, sensory, and technically detailed architectural proposal instantly.
                  </p>
                </div>

                {/* Generator Input Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-100 p-6 border border-stone-200 rounded-sm">
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-stone-550 block font-semibold">SPACE / PROPERTY TYPE</label>
                    <select
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-sm p-3 text-xs tracking-wide font-sans focus:outline-none focus:border-stone-500"
                    >
                      <option>Luxury Villa</option>
                      <option>Brutalist Private Residence</option>
                      <option>Atmospheric Espresso Cafe</option>
                      <option>Fine Dining Glass Restaurant</option>
                      <option>Subterranean Velvet Pub & Lounge</option>
                      <option>High-End Fashion Boutique</option>
                      <option>Biophilic Office Complex</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-stone-550 block font-semibold">SITE CONTEXT / TOPOGRAPHY</label>
                    <select
                      value={siteContext}
                      onChange={(e) => setSiteContext(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-sm p-3 text-xs tracking-wide font-sans focus:outline-none focus:border-stone-500"
                    >
                      <option>Steep Redwood Forest Canyon</option>
                      <option>Rocky Mediterranean Seaside Cliff</option>
                      <option>High-Density Urban Heritage Quarter</option>
                      <option>Quiet Lakeside Heritage Forest</option>
                      <option>Arid Golden Desert Ridge</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-stone-550 block font-semibold">PRIMARY TEXTURAL MATERIAL</label>
                    <select
                      value={primaryMaterial}
                      onChange={(e) => setPrimaryMaterial(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-sm p-3 text-xs tracking-wide font-sans focus:outline-none focus:border-stone-500"
                    >
                      <option>Chiseled German Limestone</option>
                      <option>Charred Cedar Planks (Shou Sugi Ban)</option>
                      <option>Brushed Italian Travertine</option>
                      <option>Rough Volcanic Basalt Rock</option>
                      <option>Self-Consolidating White Concrete</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-stone-550 block font-semibold">INTENDED AESTHETIC MOOD</label>
                    <select
                      value={aestheticMood}
                      onChange={(e) => setAestheticMood(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-sm p-3 text-xs tracking-wide font-sans focus:outline-none focus:border-stone-500"
                    >
                      <option>Cozy Brutalist & Atmospheric</option>
                      <option>High-Contrast Architectural Shadow</option>
                      <option>Ethereal Light-Flooded Celestial</option>
                      <option>Warm Organic Raw Textures</option>
                      <option>Subtractive Swiss Modernist</option>
                    </select>
                  </div>

                  <div className="md:col-span-2 flex justify-between items-center border-t border-stone-200 pt-4 mt-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-mono text-stone-500 uppercase font-semibold">SUSTAINABILITY:</span>
                      <div className="flex space-x-2">
                        {(['standard', 'high', 'net-zero'] as const).map((level) => (
                          <button
                            key={level}
                            onClick={() => setSustainabilityLevel(level)}
                            className={`text-[9px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 border rounded-full transition-colors cursor-pointer ${
                              sustainabilityLevel === level
                                ? 'bg-stone-900 text-white border-stone-900'
                                : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'
                            }`}
                          >
                            {level === 'standard' ? 'Low Carbon' : level === 'high' ? 'High Passive' : 'Net-Zero'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handleGenerateConcept}
                      disabled={isLoadingConcept}
                      className="bg-stone-950 hover:bg-amber-850 text-white px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer disabled:bg-stone-400 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isLoadingConcept ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Choreographing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={13} className="text-amber-400" />
                          <span>Choreograph Concept</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Concept Generation Result panel */}
                <div className="min-h-[150px] flex items-center justify-center border border-dashed border-stone-300 rounded-sm bg-stone-50/50 p-6 relative">
                  {isLoadingConcept && (
                    <div className="text-center space-y-3">
                      <div className="w-8 h-8 border-3 border-amber-800 border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-stone-500 font-mono text-xs uppercase tracking-widest">Querying Studio Udbhava’s AI Model...</p>
                    </div>
                  )}

                  {!isLoadingConcept && !conceptResult && (
                    <div className="text-center space-y-2 text-stone-400">
                      <Compass size={24} className="mx-auto text-stone-300" />
                      <p className="font-mono text-xs uppercase tracking-wider">No concept orchestrated yet</p>
                      <p className="text-[10px] max-w-sm mx-auto leading-relaxed">Select space parameters above and watch the AI render architectural specifications based on Paluvadi Mukunda Priya’s design values.</p>
                    </div>
                  )}

                  {conceptResult && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full space-y-6 text-stone-850"
                    >
                      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-amber-800 uppercase tracking-widest font-bold">ORCHESTRATED PROPOSAL</span>
                          <h4 className="text-2xl font-serif text-stone-950">{conceptResult.conceptName}</h4>
                        </div>
                        <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 font-semibold rounded-full uppercase tracking-wider">STRUCTURE GENERATED</span>
                      </div>

                      <p className="text-stone-700 text-sm md:text-base leading-relaxed italic border-l-2 border-amber-700 pl-4">
                        "{conceptResult.poeticDescription}"
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-xs leading-relaxed">
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-stone-500 block">ARCHITECTURAL PHILOSOPHY</span>
                          <p className="text-stone-600 font-sans">{conceptResult.architecturalPhilosophy}</p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-stone-500 block">SPATIAL & STRUCTURAL LAYOUT</span>
                          <p className="text-stone-600 font-sans">{conceptResult.structuralLayout}</p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-stone-500 block">TACTILE MATERIAL STRATEGY</span>
                          <p className="text-stone-600 font-sans">{conceptResult.materialStrategy}</p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-stone-500 block">CHOREOGRAPHED LIGHTING</span>
                          <p className="text-stone-600 font-sans">{conceptResult.lightingAtmosphere}</p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-stone-500 block">ECOLOGICAL SUSTAINABILITY</span>
                          <p className="text-stone-600 font-sans">{conceptResult.sustainabilityDetails}</p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-mono font-bold uppercase tracking-wider text-amber-900 block">SITE STABILIZATION RESOLUTION</span>
                          <p className="text-stone-600 font-sans">{conceptResult.designChallenges}</p>
                        </div>
                      </div>

                      <div className="border-t border-stone-200 pt-4 flex justify-between items-center text-xs">
                        <span className="text-stone-400 font-mono">MODEL: GEMINI-3.5-FLASH</span>
                        <button
                          onClick={() => {
                            setBookNotes(`Interested in implementing the customized AI proposal: "${conceptResult.conceptName}" featuring ${primaryMaterial} on ${siteContext}.`);
                            setActiveFeature('booking');
                          }}
                          className="text-amber-800 font-mono font-bold uppercase tracking-widest hover:text-stone-950 transition-colors flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Lock this Concept & Schedule Meeting</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 2. CLIENT PROGRESS TIMELINE / BOARD */}
            {activeFeature === 'progress-board' && (
              <motion.div
                key="progress"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                {!isLoggedIn ? (
                  <form onSubmit={handleLogin} className="max-w-md mx-auto bg-white border border-stone-200 p-8 space-y-6 shadow-md rounded-sm">
                    <div className="text-center space-y-2">
                      <Lock size={28} className="text-amber-800 mx-auto" />
                      <h4 className="font-serif text-stone-900 text-lg">Secure Client Access</h4>
                      <p className="text-stone-500 text-xs">Login with your credentials to inspect active blueprints and real-time site development phases.</p>
                    </div>

                    {loginError && (
                      <div className="bg-red-50 text-red-700 text-xs p-3.5 border border-red-250 flex items-center space-x-2 rounded-sm">
                        <AlertCircle size={14} className="flex-shrink-0" />
                        <span>{loginError}</span>
                      </div>
                    )}

                    <div className="space-y-4 text-xs font-mono">
                      <div className="space-y-2">
                        <label className="text-[10px] text-stone-500 block font-semibold uppercase">CLIENT ACCOUNT EMAIL</label>
                        <input
                          type="email"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-300 p-3 outline-none focus:border-stone-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-stone-500 block font-semibold uppercase">ACCESS KEY PASSWORD</label>
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-300 p-3 outline-none focus:border-stone-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-stone-950 hover:bg-amber-850 text-white py-3.5 text-xs font-semibold uppercase tracking-widest rounded-sm cursor-pointer transition-colors"
                    >
                      Authenticate Credentials
                    </button>

                    <p className="text-center text-[10px] text-stone-400 font-mono">
                      Default credentials prefilled for instant testing.
                    </p>
                  </form>
                ) : (
                  <div className="space-y-8">
                    <div className="flex justify-between items-end border-b border-stone-200 pb-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold">CLIENT PROJECT CONTROL</span>
                        <h3 className="text-2xl font-serif text-stone-950">Active Commission: The Stone House</h3>
                      </div>
                      <button
                        onClick={() => setIsLoggedIn(false)}
                        className="text-stone-400 hover:text-stone-900 font-mono text-xs uppercase tracking-wider"
                      >
                        Sign Out
                      </button>
                    </div>

                    {/* Progress meters */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 bg-white border border-stone-200 rounded-sm space-y-4 shadow-sm">
                        <span className="text-[9px] font-mono tracking-widest text-stone-400 uppercase font-semibold block">STAGE 01: EXCAVATION</span>
                        <div className="flex items-center justify-between font-serif">
                          <span className="text-2xl text-stone-900 font-semibold">100% Complete</span>
                          <CheckCircle size={20} className="text-emerald-600" />
                        </div>
                        <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                          <div className="w-full h-full bg-emerald-600" />
                        </div>
                      </div>

                      <div className="p-6 bg-white border border-stone-200 rounded-sm space-y-4 shadow-sm">
                        <span className="text-[9px] font-mono tracking-widest text-stone-400 uppercase font-semibold block">STAGE 02: STRUCTURE</span>
                        <div className="flex items-center justify-between font-serif">
                          <span className="text-2xl text-stone-900 font-semibold">85% Complete</span>
                          <span className="text-xs font-mono text-amber-700 font-semibold uppercase">ACTIVE CASTING</span>
                        </div>
                        <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                          <div className="w-[85%] h-full bg-amber-500" />
                        </div>
                      </div>

                      <div className="p-6 bg-white border border-stone-200 rounded-sm space-y-4 shadow-sm">
                        <span className="text-[9px] font-mono tracking-widest text-stone-400 uppercase font-semibold block">STAGE 03: CLADDING</span>
                        <div className="flex items-center justify-between font-serif">
                          <span className="text-2xl text-stone-900 font-semibold">40% Complete</span>
                          <span className="text-xs font-mono text-stone-400 font-semibold uppercase">PRE-LOADING</span>
                        </div>
                        <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                          <div className="w-[40%] h-full bg-stone-400" />
                        </div>
                      </div>
                    </div>

                    {/* Site Logs and Task List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">SITE SUPERVISION TASKS LOGGER</span>
                        <div className="space-y-2">
                          {[
                            { task: 'Excavated Retaining concrete shafts', done: true },
                            { task: 'Drilled cascading cliff micro-piles', done: true },
                            { task: 'Cast primary white concrete pool formwork', done: true },
                            { task: 'Formwork inspection with Paluvadi Mukunda Priya', done: true },
                            { task: 'Sourcing travertine blocks from Italy', done: false },
                            { task: 'Assembling glass frame perimeter bays', done: false },
                          ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-white border border-stone-200 p-4 rounded-sm text-xs text-stone-700">
                              <span className="font-sans font-light">{item.task}</span>
                              {item.done ? (
                                <span className="text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 font-mono text-[9px] font-bold rounded-sm uppercase tracking-wider">COMPLETED</span>
                              ) : (
                                <span className="text-amber-800 bg-amber-50 border border-amber-100 px-2 py-0.5 font-mono text-[9px] font-bold rounded-sm uppercase tracking-wider">PENDING</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Document Library downloads */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase font-semibold block">ARCHITECTURAL BLUEPRINTS & ESTIMATES</span>
                        <div className="space-y-2">
                          {[
                            { name: 'UDB-STONEHOUSE-BLUEPRINTS.pdf', size: '24.8 MB', date: 'May 14, 2026' },
                            { name: 'CONTRACTORS-GEOLOGY-REPORT.pdf', size: '8.4 MB', date: 'April 02, 2026' },
                            { name: 'TRAVERTINE-CLADDING-SPEC.xlsx', size: '1.2 MB', date: 'June 11, 2026' },
                          ].map((doc, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-stone-100 border border-stone-200/80 p-4 rounded-sm">
                              <div className="text-xs">
                                <span className="font-semibold text-stone-900 block">{doc.name}</span>
                                <span className="text-stone-500 font-mono text-[10px] block mt-0.5">{doc.size} • Uploaded {doc.date}</span>
                              </div>
                              <button className="p-2 border border-stone-300 text-stone-600 hover:text-stone-950 hover:bg-white rounded-sm cursor-pointer transition-colors">
                                <Download size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 3. APPOINTMENT BOOKING */}
            {activeFeature === 'booking' && (
              <motion.div
                key="booking"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                <div className="space-y-2 border-b border-stone-200 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-800 font-semibold uppercase">SCHEDULING DESK</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">Book Design Consultation</h3>
                  <p className="text-stone-500 text-xs">
                    Lock in a dedicated one-on-one video session with founder and principal architect Paluvadi Mukunda Priya to discuss your geological context and conceptual goals.
                  </p>
                </div>

                {isBooked ? (
                  <div className="text-center py-16 bg-emerald-50 border border-emerald-150 rounded-sm max-w-lg mx-auto space-y-4">
                    <CheckCircle size={36} className="text-emerald-700 mx-auto" />
                    <h4 className="font-serif text-emerald-950 text-xl font-semibold">Consultation Slot Locked</h4>
                    <p className="text-emerald-800 text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you. Your consultation on <strong>{bookDate}</strong> at <strong>{bookTime}</strong> has been secured in our diary. We have sent a calendar invitation and meeting links to <strong>{bookEmail}</strong>.
                    </p>
                    <button
                      onClick={() => setIsBooked(false)}
                      className="border border-emerald-300 text-emerald-800 hover:bg-emerald-100 font-mono text-xs uppercase px-5 py-2 font-bold transition-all cursor-pointer"
                    >
                      Reschedule
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-stone-200 p-8 rounded-sm shadow-sm max-w-2xl mx-auto">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">YOUR FULL NAME</label>
                      <input
                        type="text"
                        required
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                        placeholder="e.g., Jonathan Harris"
                        className="w-full bg-stone-50 border border-stone-300 rounded-sm p-3 text-xs focus:outline-none focus:border-stone-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">EMAIL CORRESPONDENCE</label>
                      <input
                        type="email"
                        required
                        value={bookEmail}
                        onChange={(e) => setBookEmail(e.target.value)}
                        placeholder="e.g., jonathan@agency.com"
                        className="w-full bg-stone-50 border border-stone-300 rounded-sm p-3 text-xs focus:outline-none focus:border-stone-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">PREFERRED DATE</label>
                      <input
                        type="date"
                        required
                        value={bookDate}
                        onChange={(e) => setBookDate(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-sm p-3 text-xs focus:outline-none focus:border-stone-500 font-mono"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">PREFERRED TIME SLOT</label>
                      <select
                        value={bookTime}
                        onChange={(e) => setBookTime(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-sm p-3 text-xs focus:outline-none focus:border-stone-500 font-mono"
                      >
                        <option>09:00 AM</option>
                        <option>11:00 AM</option>
                        <option>02:00 PM</option>
                        <option>04:30 PM</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">CONTEXT / DESIGN BRIEF DIRECTIVES</label>
                      <textarea
                        value={bookNotes}
                        onChange={(e) => setBookNotes(e.target.value)}
                        rows={4}
                        placeholder="Specify location, property standards, size and goals..."
                        className="w-full bg-stone-50 border border-stone-300 rounded-sm p-3 text-xs focus:outline-none focus:border-stone-500 font-sans"
                      />
                    </div>

                    <div className="md:col-span-2 pt-4">
                      <button
                        type="submit"
                        className="w-full bg-stone-950 hover:bg-amber-850 text-white py-4 text-xs font-semibold uppercase tracking-widest rounded-sm cursor-pointer transition-colors"
                      >
                        Secure Consultation appointment
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}

            {/* 4. COST ESTIMATOR */}
            {activeFeature === 'estimator' && (
              <motion.div
                key="estimator"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                <div className="space-y-2 border-b border-stone-200 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-800 font-semibold uppercase">ESTIMATION DESK</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">Interactive Cost Estimator</h3>
                  <p className="text-stone-500 text-xs">
                    Calculate dynamic baseline metrics for architectural design services and procurement based on spatial size and material tiers.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Estimator inputs */}
                  <div className="lg:col-span-6 bg-white border border-stone-200 p-6 rounded-sm space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">PROPERTY TYPE</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['residential', 'commercial', 'hospitality'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEstType(type)}
                            className={`py-2 text-[10px] font-mono uppercase tracking-wider font-semibold border rounded-sm cursor-pointer ${
                              estType === type ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-600 hover:border-stone-400'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase font-semibold">
                        <span className="text-stone-500">PROJECT SIZING (SQ FT)</span>
                        <span className="text-amber-800">{estSize.toLocaleString()} sq ft</span>
                      </div>
                      <input
                        type="range"
                        min="1000"
                        max="50000"
                        step="500"
                        value={estSize}
                        onChange={(e) => setEstSize(Number(e.target.value))}
                        className="w-full accent-amber-800 h-1 bg-stone-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">SPECIFICATION LEVEL & MATERIALS TIER</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'elite', label: 'Executive Elite' },
                          { id: 'signature', label: 'Signature luxury' },
                          { id: 'monolith', label: 'Geological Monolith' },
                        ].map((q) => (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setEstQuality(q.id)}
                            className={`py-2 px-1 text-[9px] font-mono uppercase tracking-wider font-semibold border rounded-sm cursor-pointer ${
                              estQuality === q.id ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-600 hover:border-stone-400'
                            }`}
                          >
                            {q.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block font-semibold">INTEGRATED ECO & SYSTEM ADDONS</label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { key: 'geothermal' as const, label: 'Geothermal heating' },
                          { key: 'smartGlass' as const, label: 'Smart glass shading' },
                          { key: 'greenRoof' as const, label: 'Suspended green roof' },
                          { key: 'reflectingPool' as const, label: 'Reflecting pools' },
                        ].map((addon) => (
                          <button
                            key={addon.key}
                            type="button"
                            onClick={() => setAddons({ ...addons, [addon.key]: !addons[addon.key] })}
                            className={`flex items-center space-x-2 p-3 border text-left text-xs rounded-sm cursor-pointer ${
                              addons[addon.key] ? 'bg-amber-50/50 border-amber-300 text-amber-900 font-semibold' : 'bg-stone-50 text-stone-600'
                            }`}
                          >
                            {addons[addon.key] ? <Check size={14} className="text-amber-800" /> : <div className="w-3.5 h-3.5 rounded-sm border border-stone-300 bg-white" />}
                            <span>{addon.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Calculations breakdown output */}
                  <div className="lg:col-span-6 bg-stone-950 text-white p-8 rounded-sm space-y-6 shadow-md relative">
                    <span className="text-[8px] font-mono tracking-[0.3em] text-stone-500 uppercase font-semibold">ESTIMATION FILE REPORT</span>
                    <div className="space-y-1">
                      <span className="text-xs text-stone-400 block font-mono">ESTIMATED TOTAL BUDGET</span>
                      <h4 className="text-4xl font-serif text-white font-bold">${costResult.total.toLocaleString()}</h4>
                      <span className="text-[10px] text-amber-400 font-mono tracking-wide block">Duration Cycle: ~{costResult.duration} Months</span>
                    </div>

                    <div className="border-t border-stone-800 pt-6 space-y-4 text-xs font-mono">
                      <span className="text-[9px] text-stone-500 block uppercase font-semibold tracking-wider">PROJECT BREAKDOWN BUDGETS</span>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Architectural Design Fees (12%)</span>
                        <span className="font-semibold text-white">${costResult.design.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Structural Engineering & Permits (5%)</span>
                        <span className="font-semibold text-white">${costResult.engineering.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Construction & Procurement (83%)</span>
                        <span className="font-semibold text-white">${costResult.construction.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => {
                          setBookNotes(`Requesting consultation for est total budget of $${costResult.total.toLocaleString()} (${estSize} sq ft, ${estType} property specified at ${estQuality} level).`);
                          setActiveFeature('booking');
                        }}
                        className="w-full bg-white text-stone-950 font-bold uppercase tracking-widest text-xs py-3.5 rounded-sm hover:bg-amber-400 transition-colors cursor-pointer"
                      >
                        Lock estimate & Schedule Brief
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 5. 360° WALKTHROUGH PANORAMAS */}
            {activeFeature === 'walkthrough' && (
              <motion.div
                key="walkthrough"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                <div className="space-y-2 border-b border-stone-200 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-800 font-semibold uppercase">TACTILE TRAVERSAL SIMULATION</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">360° Walkthrough Simulator</h3>
                  <p className="text-stone-500 text-xs">
                    Traverse a simulated three-dimensional environment. Hover over the hotspot nodes to inspect structural elements and material grades selected by Paluvadi Mukunda Priya.
                  </p>
                </div>

                <div className="relative w-full h-[400px] bg-stone-900 overflow-hidden flex items-center justify-center rounded-sm border border-stone-800">
                  {/* Grid overlay for 3D feel */}
                  <div className="absolute inset-0 opacity-15 bg-cover bg-center filter grayscale saturate-200" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=85&w=1200)` }} />
                  <div className="absolute inset-0 bg-stone-950/20" />
                  
                  {/* Dynamic Hotspots */}
                  <div className="absolute top-[35%] left-[25%] z-20">
                    <button
                      onClick={() => setActiveHotspot(activeHotspot === 'stone' ? null : 'stone')}
                      className="w-6 h-6 rounded-full bg-amber-500/80 hover:bg-amber-400 border-2 border-white text-white flex items-center justify-center font-mono text-[9px] animate-pulse cursor-pointer shadow-lg"
                    >
                      A
                    </button>
                    <AnimatePresence>
                      {activeHotspot === 'stone' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="absolute bottom-8 left-0 w-56 bg-stone-950/95 border border-stone-800 p-4 text-xs text-white shadow-xl rounded-sm z-30"
                        >
                          <span className="text-[8px] font-mono text-amber-400 uppercase tracking-widest block font-bold">MATERIAL INSIGHT</span>
                          <span className="font-semibold text-white block mt-1">Brushed Italian Travertine</span>
                          <span className="text-stone-400 block mt-1 leading-relaxed">Pororose travertine sourced from Tuscany quarries, sand-sprayed and split for tactile softness.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="absolute top-[60%] left-[65%] z-20">
                    <button
                      onClick={() => setActiveHotspot(activeHotspot === 'timber' ? null : 'timber')}
                      className="w-6 h-6 rounded-full bg-amber-500/80 hover:bg-amber-400 border-2 border-white text-white flex items-center justify-center font-mono text-[9px] animate-pulse cursor-pointer shadow-lg"
                    >
                      B
                    </button>
                    <AnimatePresence>
                      {activeHotspot === 'timber' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="absolute bottom-8 left-0 w-56 bg-stone-950/95 border border-stone-800 p-4 text-xs text-white shadow-xl rounded-sm z-30"
                        >
                          <span className="text-[8px] font-mono text-amber-400 uppercase tracking-widest block font-bold">STRUCTURE DETAIL</span>
                          <span className="font-semibold text-white block mt-1">Charred Oak (Shou Sugi Ban)</span>
                          <span className="text-stone-400 block mt-1 leading-relaxed">Solid core Japanese wood charcoal slats, treated by flame to guarantee natural weather resistance.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="absolute bottom-12 right-12 z-20 bg-stone-950/80 backdrop-blur-md px-4 py-2 text-[9px] font-mono tracking-widest uppercase text-stone-300 border border-stone-800 rounded-sm">
                    Interactive Preview • Click A or B Nodes to Inspect
                  </div>
                </div>
              </motion.div>
            )}

            {/* 6. BLOG / STUDIO INSIGHTS */}
            {activeFeature === 'blog' && (
              <motion.div
                key="blog"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 text-left"
              >
                <div className="space-y-2 border-b border-stone-200 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-800 font-semibold uppercase">ARCHITECTURAL PAPERS</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-950">Studio Insights & Monographs</h3>
                  <p className="text-stone-500 text-xs">
                    Read the design notes, on-site materials research, and spatial theory briefs compiled by principal architect Paluvadi Mukunda Priya.
                  </p>
                </div>

                <div className="space-y-6">
                  {BLOG_ARTICLES.map((art, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 p-6 rounded-sm space-y-3 hover:shadow-md hover:border-stone-300 transition-all">
                      <div className="flex justify-between items-center text-[10px] font-mono text-stone-400">
                        <span>{art.date}</span>
                        <span>{art.read}</span>
                      </div>
                      <h4 className="font-serif text-stone-900 text-lg hover:text-amber-800 transition-colors cursor-pointer">{art.title}</h4>
                      <p className="text-stone-500 text-xs leading-relaxed max-w-3xl">{art.desc}</p>
                      <button className="text-[10px] font-mono tracking-widest uppercase text-amber-800 font-bold hover:text-stone-950 transition-colors pt-2 block cursor-pointer">Read research monograph</button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </motion.div>
  );
}
