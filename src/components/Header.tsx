import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Heart, Calendar, Clock, Users, ArrowRight, 
  ShoppingBag, Check, ShieldCheck, Sparkles, AlertCircle, Trash2
} from 'lucide-react';
import { AccessoryItem } from '../types';

interface HeaderProps {
  wishlist: AccessoryItem[];
  onRemoveFromWishlist: (item: AccessoryItem) => void;
  onOpenReservationDirectly?: boolean;
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function Header({ 
  wishlist, 
  onRemoveFromWishlist, 
  onOpenReservationDirectly = false,
  onAddCustomToast
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Drawers trigger
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);

  // Reservation Form State
  const [resDate, setResDate] = useState('2026-05-23');
  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState('2 Guests');
  const [resBranch, setResBranch] = useState('Mumbai - Bandra Glasshouse');
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to external request for reservations
  useEffect(() => {
    if (onOpenReservationDirectly) {
      setReservationOpen(true);
    }
  }, [onOpenReservationDirectly]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName || !resPhone) {
      onAddCustomToast("Please fill in your name and elegant contact number", "alert");
      return;
    }
    const refNum = `VL-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(refNum);
    setIsSubmitted(true);
    onAddCustomToast(`Studio Table reserved successfully! Ref: ${refNum}`, "success");
  };

  const resetBookingForm = () => {
    setIsSubmitted(false);
    setResName('');
    setResPhone('');
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'glass-panel-gold border-b border-gold-500/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]' 
            : 'bg-gradient-to-b from-black/80 to-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <a href="#" className="flex flex-col items-start gap-0.5 group">
            <span className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white group-hover:text-gold-400 transition-colors duration-300">
              VELOURA<span className="text-shimmer-gold font-serif font-light text-xl md:text-2xl tracking-[0.2em] ml-1">SOCIAL</span>
            </span>
            <span className="text-[9px] font-mono tracking-[0.35em] text-gold-500/80 -mt-1 hidden sm:inline-block">
              AFFORDABLE LUXURY LIVING
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            <a 
              href="#dining-menu" 
              className="font-display text-[13px] uppercase tracking-[0.15em] text-zinc-300 hover:text-gold-400 transition-colors font-medium"
            >
              The Dining
            </a>
            <a 
              href="#luxury-shop" 
              className="font-display text-[13px] uppercase tracking-[0.15em] text-zinc-300 hover:text-gold-400 transition-colors font-medium"
            >
              The Collection
            </a>
            <a 
              href="#studios-map" 
              className="font-display text-[13px] uppercase tracking-[0.15em] text-zinc-300 hover:text-gold-400 transition-colors font-medium"
            >
              Studios Map
            </a>
            <a 
              href="#special-perks" 
              className="font-display text-[13px] uppercase tracking-[0.15em] text-zinc-300 hover:text-gold-400 transition-colors font-medium"
            >
              Elite Perks
            </a>
          </nav>

          {/* Utility Interactions */}
          <div className="flex items-center gap-4">
            {/* Wishlist Heart Icon Badge */}
            <button 
              onClick={() => setWishlistOpen(true)}
              className="relative p-2.5 rounded-full border border-white/10 hover:border-gold-500/40 hover:bg-gold-500/10 text-zinc-200 hover:text-gold-500 transition-all duration-300 group"
              aria-label="Open Wishlist"
              id="header-wishlist-btn"
            >
              <Heart size={18} className="transition-transform group-hover:scale-110" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono shadow-[0_0_10px_#f59e0b]">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Book Studio/Table CTA Button */}
            <button 
              onClick={() => setReservationOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-black px-6 py-2.5 rounded-full text-xs font-display font-semibold tracking-widest uppercase hover:scale-105 transition-all duration-300 gold-glow hover:shadow-gold-500/30 font-bold active:scale-95"
              id="header-reserve-btn"
            >
              <Calendar size={13} className="text-black" />
              <span>Book Table</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full border border-white/10 text-zinc-200"
              aria-label="Toggle Mobile Menu"
              id="header-mobile-toggle"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 px-6 bg-veloura-dark/95 backdrop-blur-2xl border-b border-gold-500/20 z-30 flex flex-col gap-6 md:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-4 text-center">
              <a 
                href="#dining-menu" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-white/5 text-lg font-display tracking-widest text-zinc-200 hover:text-gold-400 uppercase"
              >
                The Dining
              </a>
              <a 
                href="#luxury-shop" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-white/5 text-lg font-display tracking-widest text-zinc-200 hover:text-gold-400 uppercase"
              >
                The Collection
              </a>
              <a 
                href="#studios-map" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-white/5 text-lg font-display tracking-widest text-zinc-200 hover:text-gold-400 uppercase"
              >
                Studios Map
              </a>
              <a 
                href="#special-perks" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-white/5 text-lg font-display tracking-widest text-zinc-200 hover:text-gold-400 uppercase"
              >
                Elite Perks
              </a>
              
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setReservationOpen(true);
                }}
                className="mt-4 w-full bg-gradient-to-r from-gold-500 to-amber-500 text-black py-4 rounded-full font-display font-medium uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <Calendar size={16} />
                Reserve Table Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- WISHLIST SLIDEOVER SIDE PANEL --- */}
      <AnimatePresence>
        {wishlistOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setWishlistOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            
            {/* Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-veloura-dark border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] z-50 flex flex-col p-6 overflow-hidden"
            >
              <div className="flex justify-between items-center pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Heart className="text-gold-500 fill-gold-500" size={20} />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white">Your Showcase</h3>
                </div>
                <button 
                  onClick={() => setWishlistOpen(false)}
                  className="p-1.5 rounded-full border border-white/10 hover:border-gold-500/40 text-zinc-400 hover:text-white transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Wishlist Items List */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-zinc-600 border border-white/10">
                      <ShoppingBag size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-300">Your showcase is empty</p>
                      <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                        Browse our curated modern jewelry and accessories. Tap the heart to build your customizable luxury look on a budget.
                      </p>
                    </div>
                    <a 
                      href="#luxury-shop" 
                      onClick={() => setWishlistOpen(false)}
                      className="inline-flex items-center gap-2 text-xs font-display font-medium text-gold-500 border-b border-gold-500/50 hover:border-gold-500 transition-all py-1 tracking-wider uppercase"
                    >
                      Explore Accessories <ArrowRight size={12} />
                    </a>
                  </div>
                ) : (
                  wishlist.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-3 bg-white/5 rounded-2xl border border-white/10 flex gap-4 items-center group relative overflow-hidden"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#222] flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-white truncate">{item.name}</h4>
                        <p className="text-zinc-500 text-xs truncate mt-0.5">{item.material}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-gold-400 text-sm font-semibold">₹{item.price}</span>
                          {item.originalPrice && (
                            <span className="text-zinc-500 text-[10px] line-through">₹{item.originalPrice}</span>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => onRemoveFromWishlist(item)}
                        className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all"
                        title="Remove"
                      >
                        <Trash2 size={15} />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Wishlist Drawer Foot */}
              {wishlist.length > 0 && (
                <div className="pt-4 border-t border-white/10 bg-veloura-dark text-center space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400">Total Accessories Budget:</span>
                    <span className="font-display font-bold text-lg text-gold-500">
                      ₹{wishlist.reduce((acc, curr) => acc + curr.price, 0)}
                    </span>
                  </div>
                  <button 
                    onClick={() => {
                      onAddCustomToast("Checking out from affordable showroom. Thank you for viewing!", "success");
                      setWishlistOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-gold-500 to-amber-500 text-black py-3 rounded-xl font-display text-xs tracking-widest font-bold uppercase hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Checkout Collection
                  </button>
                  <p className="text-[10px] text-zinc-500 italic">
                    Premium custom packaging & gift wraps included inside the price
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- TABLE / STUDIO RESERVATION SLIDEOVER SIDE PANEL --- */}
      <AnimatePresence>
        {reservationOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReservationOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50"
            />
            
            {/* Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-veloura-dark border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.9)] z-50 flex flex-col p-6 overflow-hidden text-zinc-200"
            >
              <div className="flex justify-between items-center pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Calendar className="text-gold-500" size={20} />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white">Studio Slot</h3>
                </div>
                <button 
                  onClick={() => {
                    setReservationOpen(false);
                    resetBookingForm();
                  }}
                  className="p-1.5 rounded-full border border-white/10 hover:border-gold-500/40 text-zinc-400 hover:text-white transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Main Panel Content */}
              <div className="flex-1 overflow-y-auto py-5 space-y-5 pr-1">
                {!isSubmitted ? (
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Select Studio Spot</span>
                      <select 
                        value={resBranch} 
                        onChange={(e) => setResBranch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-500 cursor-pointer text-white"
                      >
                        <option value="Mumbai - Bandra Glasshouse" className="bg-zinc-950">Mumbai - Bandra glasshouse (Carter Road)</option>
                        <option value="Bengaluru - Indiranagar Arch" className="bg-zinc-950">Bengaluru - Indiranagar Arch (80ft Road)</option>
                        <option value="New Delhi - Cyber Hub Vault" className="bg-zinc-950">New Delhi - Cyber Hub Vault (Gurugram)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Aesthetic Date</span>
                        <input 
                          type="date"
                          value={resDate}
                          onChange={(e) => setResDate(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Vibe Time</span>
                        <select 
                          value={resTime}
                          onChange={(e) => setResTime(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 cursor-pointer text-white"
                        >
                          <option value="17:00" className="bg-zinc-950">5:00 PM (Sunset Hour)</option>
                          <option value="18:30" className="bg-zinc-950">6:30 PM (Golden Light)</option>
                          <option value="19:30" className="bg-zinc-950">7:30 PM (Veloura Lounge)</option>
                          <option value="21:00" className="bg-zinc-950">9:00 PM (Midnight Candle)</option>
                          <option value="22:30" className="bg-zinc-950">10:30 PM (Night Beats)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Party Size</span>
                      <div className="grid grid-cols-4 gap-2">
                        {['1 Guest', '2 Guests', '4 Guests', '6+ Gang'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setResGuests(opt)}
                            className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                              resGuests === opt 
                                ? 'border-gold-500 bg-gold-500/10 text-gold-400 font-semibold' 
                                : 'border-white/5 bg-white/5 text-zinc-400 hover:border-white/10'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-4 space-y-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Your Name</span>
                        <input 
                          type="text"
                          required
                          value={resName}
                          onChange={(e) => setResName(e.target.value)}
                          placeholder="e.g. Rohan Malhotra"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600"
                        />
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Phone (WhatsApp for Ticket)</span>
                        <input 
                          type="tel"
                          required
                          value={resPhone}
                          onChange={(e) => setResPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600"
                        />
                      </div>
                    </div>

                    {/* Security promise */}
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-2.5 text-xs text-zinc-500">
                      <ShieldCheck className="text-gold-500 flex-shrink-0 mt-0.5" size={15} />
                      <p>No deposit required. Cancel or modify reservation anytime. We hold social entry tables for 15 minutes.</p>
                    </div>

                    <button 
                      type="submit"
                      className="w-full mt-2 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-black py-4 rounded-xl font-display font-medium uppercase tracking-widest text-xs font-bold active:scale-95 hover:scale-[1.01] transition-all"
                    >
                      Instant Table Booking
                    </button>
                  </form>
                ) : (
                  /* HIGH FIDELITY CONFIRMATION TICKET */
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                  >
                    <div className="text-center py-4">
                      <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Check size={24} />
                      </div>
                      <h4 className="text-lg font-display font-semibold tracking-wider text-white uppercase">Vibe Reserved !</h4>
                      <p className="text-xs text-zinc-500 mt-1">We can't wait to see you at Veloura Social</p>
                    </div>

                    {/* Virtual Ticket Frame */}
                    <div className="relative bg-[#17171e] rounded-3xl border border-gold-500/30 overflow-hidden divide-y divide-white/10 divide-dashed gold-glow">
                      
                      {/* Ticket Header */}
                      <div className="p-5 flex justify-between items-center bg-gradient-to-b from-white/5 to-transparent">
                        <div>
                          <span className="text-[10px] font-mono tracking-[0.2em] text-gold-500 uppercase">MEMBERS PASS</span>
                          <h5 className="font-display font-bold text-white text-md mt-1">VELOURA SOCIAL</h5>
                        </div>
                        <span className="font-mono text-zinc-400 font-bold bg-white/5 px-3 py-1 rounded-lg border border-white/5 text-xs">
                          {bookingRef}
                        </span>
                      </div>

                      {/* Ticket Core details */}
                      <div className="p-5 space-y-4 text-xs">
                        <div className="grid grid-cols-2 gap-y-3">
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">GUEST</span>
                            <p className="font-semibold text-white text-sm">{resName}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">CONTACT</span>
                            <p className="font-semibold text-white">{resPhone}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">STUDIO</span>
                            <p className="font-semibold text-white leading-tight mt-0.5">{resBranch.split(' - ')[1]}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">PARTY SIZE</span>
                            <p className="font-semibold text-white">{resGuests}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">DATE</span>
                            <p className="font-semibold text-white">{resDate}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 uppercase">BEATS TIME</span>
                            <p className="font-semibold text-white">{resTime}</p>
                          </div>
                        </div>

                        <div className="pt-2 flex items-center gap-2 text-[11px] text-gold-400">
                          <Sparkles size={11} className="text-gold-500" />
                          <span>Includes Complimentary Sunset Rose Elixir</span>
                        </div>
                      </div>

                      {/* Ticket Footer / Scan code */}
                      <div className="p-5 bg-white/[0.02] flex items-center justify-between text-xs">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-zinc-500 uppercase">STATUS</span>
                          <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Confirmed Pass
                          </div>
                        </div>
                        
                        {/* Fake barcode block */}
                        <div className="flex flex-col items-end gap-1 opacity-60">
                          <div className="flex gap-0.5 h-6">
                            {[1, 2, 4, 1, 3, 1, 2, 1, 4, 2, 1, 3, 2, 4].map((width, i) => (
                              <div 
                                key={i} 
                                className="bg-white h-full" 
                                style={{ width: `${width}px` }} 
                              />
                            ))}
                          </div>
                          <span className="text-[8px] font-mono text-zinc-500">MEMBER_REF_902</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={resetBookingForm}
                        className="flex-1 py-3 rounded-xl border border-white/10 hover:border-gold-500/40 text-xs font-display uppercase tracking-widest text-zinc-300 font-medium transition-all"
                      >
                        Book Another
                      </button>
                      <button 
                        onClick={() => setReservationOpen(false)}
                        className="flex-1 py-3 rounded-xl bg-white/5 border border-white/1 basis-1/2 text-xs font-display uppercase tracking-widest text-white hover:bg-white/10 transition-all font-semibold"
                      >
                        Got it, close
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
