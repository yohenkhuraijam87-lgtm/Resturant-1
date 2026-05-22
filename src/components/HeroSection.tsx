import React from 'react';
import { motion } from 'motion/react';
import { Utensils, ShoppingBag, Sparkles, ArrowRight, Play, Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenBookTable: () => void;
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function HeroSection({ onOpenBookTable, onAddCustomToast }: HeroSectionProps) {
  
  const handleFeaturedClick = (item: string) => {
    onAddCustomToast(`Highlighted: ${item} (Starting under ₹299!)`, 'gold');
  };

  return (
    <section className="relative min-h-[95vh] lg:h-screen flex items-center justify-center overflow-hidden bg-grid-glow pt-24 pb-12 lg:py-0">
      
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#070708]/85 via-[#070708]/75 to-[#070708] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1600" 
          className="w-full h-full object-cover scale-100 animate-slow-pan"
          alt="Luxury dining atmosphere"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Floating Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-gold-500/10 blur-[120px] rounded-full pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none z-10" />

      {/* Hero Layout Frame */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side Content Column */}
        <div className="lg:col-span-7 text-left space-y-6">
          
          {/* Tagline pill */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 transition-colors pointer-events-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase">
              Luxury Feel. Affordable Price.
            </span>
          </motion.div>

          {/* Premium Title */}
          <div className="space-y-3">
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl sm:text-7xl lg:text-[76px] font-display font-extrabold tracking-tighter leading-[0.95] text-white"
            >
              VELOURA SOCIAL’S <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light tracking-[0.02em]">
                Affordable Luxury
              </span>
            </motion.h1>
          </div>

          {/* Core pitch description */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed font-light"
          >
            Welcome to the ultimate hangout hub for the modern generation. Michelin-star dining feels, handcraft gold plated rings, and aesthetic photography settings. Experience pure premium lifestyles without the premium tax.
          </motion.p>

          {/* Interactive CTA buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <a 
              href="#dining-menu"
              className="px-8 py-4 bg-white text-black font-extrabold font-display text-xs tracking-widest uppercase rounded-2xl text-center transition-all duration-300 hover:bg-gold-500 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.1)]"
            >
              <Utensils size={13} />
              <span>Explore Dining</span>
            </a>
            
            <a 
              href="#luxury-shop"
              className="px-8 py-4 backdrop-blur-md bg-white/5 border border-white/10 hover:border-gold-500/40 text-zinc-200 hover:text-white font-extrabold font-display text-xs tracking-widest uppercase rounded-2xl text-center hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={13} />
              <span>Shop Collection</span>
            </a>

            <button 
              onClick={onOpenBookTable}
              className="px-6 py-4 text-xs font-display font-extrabold tracking-widest uppercase text-gold-400 hover:text-white transition-all flex items-center justify-center gap-1 bg-transparent border border-dashed border-gold-500/30 hover:border-gold-500/90 rounded-2xl hover:scale-105"
            >
              <span>Reserve Table</span>
              <ArrowRight size={12} className="ml-1" />
            </button>
          </motion.div>

          {/* Trust stats badge (Instagram / TikTok proof) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center gap-8 pt-8 border-t border-white/5"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-veloura-dark" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=70" alt="user" />
                <img className="w-8 h-8 rounded-full border-2 border-veloura-dark" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=70" alt="user" />
                <img className="w-8 h-8 rounded-full border-2 border-veloura-dark" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=70" alt="user" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Social approved</p>
                <p className="text-xs font-semibold text-white">40k+ Instagram tags • Mumbai & BLR</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="text-gold-500 flex gap-0.5" aria-hidden="true">
                <Star size={11} fill="currentColor" />
                <Star size={11} fill="currentColor" />
                <Star size={11} fill="currentColor" />
                <Star size={11} fill="currentColor" />
                <Star size={11} fill="currentColor" />
              </div>
              <p className="text-xs font-semibold text-white">4.9/5 Average Rating</p>
            </div>
          </motion.div>

        </div>

        {/* Right Side Column (Floating Cinematic Glass Showcase Card) */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
          
          {/* Decorative halo backlighting */}
          <div className="absolute inset-0 bg-gold-400/20 blur-3xl rounded-full scale-75 animate-pulse duration-500 pointer-events-none" />

          {/* Main Floating Bento Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[370px] glass-panel rounded-3xl p-5 border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] relative space-y-4 hover:border-gold-500/20 transition-all duration-300"
          >
            {/* Visual Header Inside Bento Card */}
            <div className="relative aspect-video rounded-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600" 
                alt="Smash burger signature"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-red-500 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">
                24K GOLD LEAF
              </span>
              
              <button 
                onClick={() => handleFeaturedClick("Gold Leaf Double Smash Burger")}
                className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-sm p-2 rounded-full border border-white/10 hover:bg-gold-500 hover:text-black transition-all"
                title="Quick View Burger Deal"
              >
                <Play size={10} fill="currentColor" className="ml-0.5" />
              </button>
            </div>

            {/* Content Details */}
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display font-extrabold text-white text-md tracking-wide">
                    Double Smash & Gold Dust
                  </h3>
                  <p className="text-[11px] text-zinc-500">Premium smoke wagyu-blend signature</p>
                </div>
                <div className="text-right">
                  <p className="font-display font-extrabold text-[#f59e0b] text-base leading-none">₹299</p>
                  <p className="text-[9px] text-zinc-500 line-through mt-0.5">₹890</p>
                </div>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-white/5 rounded-md text-[9px] font-mono text-zinc-400">Michelin Prep</span>
                <span className="px-2 py-0.5 bg-white/5 rounded-md text-[9px] font-mono text-gold-400">92% Liked on TikTok</span>
              </div>
            </div>

            {/* Ring / Jewellery overlap floating sub-card for lifestyle integration */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 bottom-4 bg-[#141318]/90 p-3.5 rounded-2xl border border-gold-500/25 shadow-2xl flex items-center gap-3.5 max-w-[210px] cursor-pointer hover:border-gold-500 transition-all"
              onClick={() => handleFeaturedClick("Aura Constellation Band")}
            >
              <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#222]">
                <img 
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=120" 
                  alt="Aura gold ring" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0 pr-1">
                <p className="font-mono text-[8px] font-bold text-gold-500 uppercase tracking-widest leading-none">LIMITED SET</p>
                <p className="font-bold text-xs text-white truncate mt-0.5">Aura Gold Ring</p>
                <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">₹899 <span className="text-zinc-500 line-through text-[8px] ml-1">₹2499</span></p>
              </div>
            </motion.div>

          </motion.div>
        </div>

      </div>

      {/* Cinematic Ambient Floating Accent Cards at Screen corners */}
      <div className="absolute bottom-10 left-10 hidden xl:block glass-panel p-3 rounded-2xl border border-white/5 opacity-55 animate-bounce">
        <p className="text-[10px] font-mono text-zinc-500">Live DJ Vibes Daily</p>
        <p className="text-xs font-bold text-white">Carter Road, Bandra</p>
      </div>

    </section>
  );
}
