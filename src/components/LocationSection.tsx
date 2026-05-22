import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORE_LOCATIONS } from '../data';
import { StoreLocation } from '../types';
import { MapPin, Sparkles, Clock, Compass, Phone, Play, Instagram, Check } from 'lucide-react';

export default function LocationSection() {
  const [activeStudio, setActiveStudio] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [isPlayingVibe, setIsPlayingVibe] = useState(false);

  return (
    <section id="studios-map" className="py-24 bg-gradient-to-b from-[#050505] to-[#0d0d11] relative px-6">
      
      {/* Decorative ambient gold glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-700/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-left space-y-4 mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 transition-colors pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase">
              THE SOCIAL CO-ORDS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">
            Our Instagrammable <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light">Lounge Studios</span>
          </h2>
          <p className="text-zinc-500 text-sm max-w-lg leading-relaxed">
            We don't build standard cafes; we engineer social stages. Every Veloura branch is customized with lighting arrays, mirror reflections, and velvet backdrops.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT COLUMN: Branch Cards Selector (5/12) */}
          <div className="lg:col-span-5 space-y-4">
            {STORE_LOCATIONS.map((loc) => {
              const isActive = activeStudio.id === loc.id;
              return (
                <motion.div
                  key={loc.id}
                  onClick={() => {
                    setActiveStudio(loc);
                    setIsPlayingVibe(false);
                  }}
                  className={`p-6 rounded-3xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    isActive 
                      ? 'bg-gradient-to-r from-veloura-card to-black border-gold-500/40 shadow-xl gold-glow' 
                      : 'bg-white/5 border-white/5 opacity-70 hover:opacity-100 hover:border-white/10 hover:bg-white/[0.08]'
                  }`}
                  whileHover={{ x: 6 }}
                >
                  
                  {/* Glowing background hint for active branch */}
                  {isActive && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/10 to-transparent blur-xl pointer-events-none" />
                  )}

                  <div className="flex items-start gap-4">
                    {/* MapPin Accent Ring */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                      isActive ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/25' : 'bg-white/5 text-zinc-400'
                    }`}>
                      <MapPin size={20} />
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-display font-bold text-lg text-white truncate">{loc.city}</h4>
                        <span className={`text-[9px] font-mono uppercase tracking-widest font-extrabold ${
                          isActive ? 'text-gold-400' : 'text-zinc-500'
                        }`}>
                          {loc.status}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider truncate">
                        {loc.branchName}
                      </p>

                      <p className="text-[11px] text-zinc-500 line-clamp-1 leading-normal">
                        {loc.address}
                      </p>

                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-2.5 pb-0.5 space-y-2 border-t border-white/5 mt-3 text-[11px] text-zinc-400"
                        >
                          <div className="flex items-center gap-1.5 font-mono">
                            <Clock size={11} className="text-gold-500" />
                            <span>{loc.hours}</span>
                          </div>
                          
                          <div className="flex items-start gap-1.5 leading-relaxed">
                            <Sparkles size={11} className="text-gold-500 flex-shrink-0 mt-0.5" />
                            <span><strong className="text-gold-400">Match spot:</strong> {loc.attraction}</span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Interactive styled map & Instagram Vibe Check overlay (7/12) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Visual Screen Box */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.8)] h-full min-h-[420px] flex flex-col justify-between p-6">
              
              {/* Card visual background image or video vibe */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-[#0b0c0f]/90 z-10" />
                
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={isPlayingVibe ? activeStudio.instagramVibeImg : activeStudio.image}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    src={isPlayingVibe ? activeStudio.instagramVibeImg : activeStudio.image} 
                    className="w-full h-full object-cover"
                    alt={activeStudio.branchName}
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
              </div>

              {/* OVERLAY: Interactive styled vector map simulated (absolute top-right corner) */}
              <div className="absolute top-4 right-4 z-20 w-36 h-40 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 p-3 hidden sm:flex flex-col justify-between">
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest text-center block">SOCIAL RADAR</span>
                
                {/* Simulated stylized map nodes */}
                <div className="relative flex-1 bg-white/5 rounded-lg overflow-hidden my-1 border border-white/5">
                  {/* Subtle map outline design */}
                  <div className="absolute inset-2 border border-dashed border-white/5 rounded-full pointer-events-none" />
                  
                  {STORE_LOCATIONS.map((loc) => {
                    const isSelected = activeStudio.id === loc.id;
                    return (
                      <div
                        key={loc.id}
                        className="absolute w-2 h-2 rounded-full cursor-pointer transition-all duration-300"
                        style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%` }}
                        onClick={() => {
                          setActiveStudio(loc);
                          setIsPlayingVibe(false);
                        }}
                        title={loc.city}
                      >
                        <span className={`absolute -inset-1.5 rounded-full ${
                          isSelected ? 'bg-gold-500 animate-ping opacity-75' : 'bg-white/10'
                        }`} />
                        <span className={`absolute inset-0 rounded-full ${
                          isSelected ? 'bg-gold-500' : 'bg-[#fff]/30'
                        }`} />
                      </div>
                    );
                  })}
                </div>
                
                <span className="text-[8px] font-mono text-gold-400 text-center font-bold">{activeStudio.city} Centered</span>
              </div>

              {/* Visual screen layout helper: Top label */}
              <div className="relative z-20">
                <span className="bg-amber-500 text-black text-[9.5px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-lg inline-flex items-center gap-1.5">
                  <Sparkles size={10} /> MUST-VISIT SPOTLIGHT
                </span>
              </div>

              {/* Visual screen layout helper: Bottom label details */}
              <div className="relative z-20 text-left space-y-4 pt-12">
                <div className="space-y-1">
                  <p className="text-zinc-400 font-mono text-[10px] tracking-widest uppercase">{activeStudio.tagline}</p>
                  <h4 className="text-2xl md:text-3xl font-display font-extrabold text-white leading-tight">
                    {activeStudio.branchName.split('The ')[1] || activeStudio.branchName}
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed font-light max-w-md">
                    {activeStudio.attraction}
                  </p>
                </div>

                {/* Vibe toggles */}
                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
                  <button
                    onClick={() => setIsPlayingVibe(!isPlayingVibe)}
                    className="px-5 py-2.5 bg-black/80 hover:bg-gold-500 hover:text-black border border-white/10 rounded-full font-display text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 shadow-2xl"
                  >
                    <span>{isPlayingVibe ? 'View Studio Design' : 'Preview Social Vibe'}</span>
                    <Play size={10} className="fill-current" />
                  </button>

                  <a 
                    href={`https://instagram.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-white/5 border border-white/10 hover:border-gold-500 hover:text-gold-500 text-zinc-400 rounded-full transition-all flex items-center justify-center"
                    title={`Check out ${activeStudio.instagramHandle}`}
                  >
                    <Instagram size={16} />
                  </a>

                  <p className="text-[10px] font-mono text-zinc-500">
                    ID: {activeStudio.instagramHandle}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
