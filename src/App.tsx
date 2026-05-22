import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FoodSection from './components/FoodSection';
import ShopSection from './components/ShopSection';
import LocationSection from './components/LocationSection';
import OffersSection from './components/OffersSection';
import ReviewsSection from './components/ReviewsSection';
import Toast, { ToastItem } from './components/Toast';
import { AccessoryItem } from './types';
import { Instagram, MapPin, Phone, Mail, ArrowUpCircle, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Wishlist Storage state
  const [wishlist, setWishlist] = useState<AccessoryItem[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [openReserveDirectly, setOpenReserveDirectly] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Initialize wishlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('veloura_wishlist');
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Storage access rejected:", e);
    }
  }, []);

  // Sync wishlist to localStorage
  const syncWishlist = (newList: AccessoryItem[]) => {
    setWishlist(newList);
    try {
      localStorage.setItem('veloura_wishlist', JSON.stringify(newList));
    } catch (e) {
      console.warn("Could not save to local storage:", e);
    }
  };

  const handleAddToWishlist = (item: AccessoryItem) => {
    if (!wishlist.some(i => i.id === item.id)) {
      const updated = [...wishlist, item];
      syncWishlist(updated);
    }
  };

  const handleRemoveFromWishlist = (item: AccessoryItem) => {
    const updated = wishlist.filter(i => i.id !== item.id);
    syncWishlist(updated);
  };

  // Toast notifier helper
  const addCustomToast = (message: string, type: 'gold' | 'success' | 'alert') => {
    const newToast: ToastItem = {
      id: `toast-${Date.now()}-${Math.random()}`,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);

    // Auto close individual toast after 4.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const handleCloseToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Header reservation overlay triggers
  const handleTriggerReserveDrawer = () => {
    setOpenReserveDirectly(true);
    // Auto reset trigger so header can listen to next trigger
    setTimeout(() => {
      setOpenReserveDirectly(false);
    }, 1500);
  };

  // Footer subscriber submit handler
  const handleEmailSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerEmail || !footerEmail.includes('@')) {
      addCustomToast("Please type a valid email to unlock priority invitations!", "alert");
      return;
    }
    setIsSubscribed(true);
    addCustomToast("Welcome to Veloura Elite Club! Invite details sent.", "success");
    setFooterEmail('');
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#050505] text-zinc-100 min-h-screen relative font-sans selection:bg-amber-500/30 selection:text-white">
      
      {/* Background radial atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-50px] right-[-50px] w-[300px] h-[300px] bg-orange-600/10 rounded-full blur-[100px]" />
        
        {/* Central Vertical Grid Line decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      </div>

      {/* STICKY GLASSMORPHIC GENERAL NAVBAR HEADER */}
      <Header 
        wishlist={wishlist}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onOpenReservationDirectly={openReserveDirectly}
        onAddCustomToast={addCustomToast}
      />

      {/* CORE HERO SEGMENT */}
      <main className="relative z-10">
        <HeroSection 
          onOpenBookTable={handleTriggerReserveDrawer}
          onAddCustomToast={addCustomToast}
        />

        {/* DINING RESTAURANT PORTION */}
        <FoodSection 
          onAddCustomToast={addCustomToast}
        />

        {/* EXQUISITE JEWELRY COLLECTION SHOWCASE */}
        <ShopSection 
          wishlist={wishlist}
          onAddToWishlist={handleAddToWishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onAddCustomToast={addCustomToast}
        />

        {/* COZY CLUB LOCATIONS RADAR */}
        <LocationSection />

        {/* TICKETS & SEASONAL DISCOUNT VOUCHERS */}
        <OffersSection 
          onAddCustomToast={addCustomToast}
        />

        {/* TESTIMONIAL FLOWS & FORM WRAPPER */}
        <ReviewsSection 
          onAddCustomToast={addCustomToast}
        />
      </main>

      {/* --- ELITE LOUNGE FOOTER --- */}
      <footer className="bg-black border-t border-white/10 relative z-20 text-left">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            
            {/* Box 1 - Brand Identity info */}
            <div className="md:col-span-4 space-y-5">
              <a href="#" className="flex flex-col items-start gap-1">
                <span className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white">
                  VELOURA<span className="text-shimmer-gold font-serif font-light text-xl md:text-2xl tracking-[0.2em] ml-1">SOCIAL</span>
                </span>
                <span className="text-[9px] font-mono tracking-[0.35em] text-gold-500">
                  ESTD. 2026 • THE LUXURY PARADOX
                </span>
              </a>

              <p className="text-xs text-zinc-500 leading-relaxed font-light">
                Challenging mainstream lifestyle pricing. We pack gold leaf smash burgers, premium crafted silver jewelry, custom concrete scented candles, and sea panoramic studios into student-friendly, budget-inclusive menus.
              </p>

              {/* Instagram tag links */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-gold-500 hover:border-gold-500/40 transition-all"
                  title="Follow Veloura Social on Instagram"
                >
                  <Instagram size={16} />
                </a>
                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">JOIN OVER THE WEB</p>
                  <p className="text-xs font-bold text-white">@veloura.social</p>
                </div>
              </div>
            </div>

            {/* Box 2 - Quick navigation map */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="text-[10px] font-mono text-gold-500 uppercase font-black tracking-widest">Studios Portal</h5>
              <div className="space-y-3.5 text-xs text-zinc-400">
                <div className="flex items-start gap-2.5">
                  <MapPin size={14} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white truncate block">Mumbai Glasshouse</span>
                    <span className="text-zinc-600 block mt-0.5">Carter Road, Bandra West</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin size={14} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white truncate block">Bengaluru Patio</span>
                    <span className="text-zinc-600 block mt-0.5">80 Feet Road, Indiranagar</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin size={14} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white truncate block">Gurugram Vault</span>
                    <span className="text-zinc-600 block mt-0.5">DLF Cyber City, Phase 2</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Box 3 - Quick Links shortcut */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[10px] font-mono text-gold-500 uppercase font-black tracking-widest">Directory</h5>
              <ul className="space-y-3.5 text-xs text-zinc-400 font-light">
                <li>
                  <a href="#dining-menu" className="hover:text-gold-400 transition-colors">The Dining Menu</a>
                </li>
                <li>
                  <a href="#luxury-shop" className="hover:text-gold-400 transition-colors">The Jewelry Shop</a>
                </li>
                <li>
                  <a href="#studios-map" className="hover:text-gold-400 transition-colors">Lounge Locations</a>
                </li>
                <li>
                  <a href="#special-perks" className="hover:text-gold-400 transition-colors">Coupons & Perks</a>
                </li>
                <li>
                  <button 
                    onClick={handleTriggerReserveDrawer}
                    className="text-gold-500 hover:text-white transition-colors underline underline-offset-4 decoration-gold-500/30 text-left font-medium"
                  >
                    Quick Table Reservation
                  </button>
                </li>
              </ul>
            </div>

            {/* Box 4 - Email Club newsletter */}
            <div className="md:col-span-3 space-y-4 text-left">
              <h5 className="text-[10px] font-mono text-gold-500 uppercase font-black tracking-widest">
                Elite Bulletin
              </h5>
              
              <p className="text-xs text-zinc-500 leading-relaxed font-light">
                Subscribe to get private access hashes, priority reservations, and secret ring collection flash sales directly in your inbox.
              </p>

              {!isSubscribed ? (
                <form onSubmit={handleEmailSubscribe} className="space-y-2 pt-2">
                  <div className="relative">
                    <input 
                      type="email"
                      required
                      value={footerEmail}
                      onChange={(e) => setFooterEmail(e.target.value)}
                      placeholder="Enter elegant email..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600 focus:bg-white/[0.08]"
                    />
                    <button 
                      type="submit"
                      className="absolute right-2.5 top-1.5 p-1.5 bg-gold-500 hover:bg-gold-600 text-black rounded-lg transition-transform hover:scale-105 active:scale-95"
                      title="Subscribe to Bulletin"
                    >
                      <Mail size={13} />
                    </button>
                  </div>
                  <p className="text-[9px] text-zinc-600 font-mono">NO SPAM • OPT-OUT AT ANY TIME</p>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-gold-500/10 border border-gold-500/20 p-4 rounded-xl flex items-start gap-2 text-xs text-gold-400"
                >
                  <CheckCircle2 size={15} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Privileged Joined!</p>
                    <p className="text-[10px] text-zinc-500 mt-1">Please confirm your verification link sent inside mailbox.</p>
                  </div>
                </motion.div>
              )}
            </div>

          </div>

          {/* Copyright partition */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
            <p>© 2026 Veloura Social Inc. Designed for premium lifestyles on budget.</p>
            
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Social Membership</a>
              
              <button 
                onClick={handleScrollToTop}
                className="text-zinc-500 hover:text-gold-500 transition-colors flex items-center gap-1 font-mono"
              >
                <ArrowUpCircle size={15} />
                <span>TOP</span>
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* CENTRALIZED INTERACTIVE LIVE TOAST BANNER CONTAINER */}
      <Toast toasts={toasts} onClose={handleCloseToast} />

    </div>
  );
}
