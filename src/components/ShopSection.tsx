import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AccessoryItem, MenuItem } from '../types';
import { SHOP_ITEMS, FOOD_ITEMS } from '../data';
import { Heart, Sparkles, Plus, Check, Star, HelpCircle, X, Shield, ArrowRight, Table, Flame } from 'lucide-react';

interface ShopSectionProps {
  wishlist: AccessoryItem[];
  onAddToWishlist: (item: AccessoryItem) => void;
  onRemoveFromWishlist: (item: AccessoryItem) => void;
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function ShopSection({ 
  wishlist, 
  onAddToWishlist, 
  onRemoveFromWishlist, 
  onAddCustomToast 
}: ShopSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'rings' | 'jewelry' | 'candles' | 'lifestyle' | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<AccessoryItem | null>(null);
  
  // Custom Date Matcher States
  const [matchRing, setMatchRing] = useState<AccessoryItem>(SHOP_ITEMS[0]);
  const [matchFood, setMatchFood] = useState<MenuItem>(FOOD_ITEMS[0]);
  const [isComboSynthesized, setIsComboSynthesized] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');

  // Wishlist Utility Checks
  const isItemInWishlist = (item: AccessoryItem) => wishlist.some(i => i.id === item.id);

  const handleWishlistToggle = (item: AccessoryItem) => {
    if (isItemInWishlist(item)) {
      onRemoveFromWishlist(item);
      onAddCustomToast(`Removed ${item.name} from your showroom collection`, 'gold');
    } else {
      onAddToWishlist(item);
      onAddCustomToast(`Saved ${item.name} to your showroom collection!`, 'success');
    }
  };

  const filteredItems = SHOP_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  // Calculate customized styling bundle
  const generateSocialCombo = () => {
    const rawTotal = matchRing.price + matchFood.price;
    const bundlePrice = Math.floor(rawTotal * 0.85); // 15% bundle discount
    const uniqueHash = `VELOURA-${matchRing.name.substring(0,3).toUpperCase()}${matchFood.name.substring(0,3).toUpperCase()}`;
    setVoucherCode(uniqueHash);
    setIsComboSynthesized(true);
    onAddCustomToast("Affordable Luxury Date Combo Synthesized! Code: " + uniqueHash, "success");
  };

  return (
    <section id="luxury-shop" className="py-24 bg-[#050505] border-y border-white/5 relative px-6">
      
      {/* Visual Ambient backgrounds */}
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 transition-colors pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase">
              CURATED ACCENTS • ZERO LUXURY TAX
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            The Accessory <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light">Lab</span>
          </h2>
          <p className="text-zinc-500 text-sm font-light leading-relaxed">
            Premium forged steel rings, 925 raw custom silver cuffs, and boutique hand-poured soy concrete candles. High-end lifestyles designed under budget.
          </p>
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {(['all', 'rings', 'jewelry', 'candles', 'lifestyle'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-display font-semibold uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-black shadow-lg shadow-gold-500/10'
                  : 'bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'all' ? 'All Accents' : cat}
            </button>
          ))}
        </div>

        {/* Accessories Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const inWishlist = isItemInWishlist(item);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45 }}
                  viewport={{ once: true }}
                  key={item.id}
                  className="group relative rounded-3xl bg-veloura-card border border-white/10 hover:border-gold-500/30 overflow-hidden shadow-2xl hover:shadow-[0_20px_45px_rgba(0,0,0,0.8)] duration-300 transition-all flex flex-col h-full"
                >
                  
                  {/* Image wrapper */}
                  <div className="relative aspect-square bg-zinc-950 overflow-hidden group">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark overlay gradients on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-40 group-hover:opacity-75 duration-300 transition-opacity" />

                    {/* Handmade / Trending Badge */}
                    <div className="absolute top-4 left-4">
                      {item.isHandmade ? (
                        <span className="bg-gradient-to-r from-gold-600 to-gold-400 text-black text-[9px] font-mono tracking-widest font-black uppercase px-3 py-1 rounded-full shadow-lg">
                          HANDFORGED
                        </span>
                      ) : (
                        <span className="bg-white/10 backdrop-blur-md text-white text-[9px] font-mono tracking-widest uppercase px-3 py-1 rounded-full border border-white/15">
                          LIMITED INTRO
                        </span>
                      )}
                    </div>

                    {/* Quick wish heart addition */}
                    <button
                      onClick={() => handleWishlistToggle(item)}
                      className={`absolute top-4 right-4 p-2.5 rounded-full border backdrop-blur-md transition-all duration-300 ${
                        inWishlist 
                          ? 'bg-red-500 border-red-400 text-white hover:bg-red-600 scale-110 shadow-lg shadow-red-500/30' 
                          : 'bg-black/60 border-white/10 text-zinc-300 hover:text-white hover:border-gold-500'
                      }`}
                      aria-label="Add to Wishlist"
                    >
                      <Heart size={15} fill={inWishlist ? "currentColor" : "none"} />
                    </button>

                    {/* Quickview detail overlay bar */}
                    <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                      <button
                        onClick={() => setSelectedProduct(item)}
                        className="w-full pointer-events-auto bg-white text-black py-3 rounded-xl font-display text-xs font-bold tracking-widest uppercase shadow-2xl hover:scale-105 transition-all"
                      >
                        Material Showcase
                      </button>
                    </div>

                  </div>

                  {/* Core copy block */}
                  <div className="p-6 flex flex-col flex-1 space-y-3">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono uppercase text-[#f59e0b] tracking-wider">{item.material.split(',')[0]}</span>
                      <h3 className="text-md font-display font-bold text-white tracking-wide truncate group-hover:text-gold-400 transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex justify-between items-center pt-3 border-t border-white/5 font-mono">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-white">₹{item.price}</span>
                        {item.originalPrice && (
                          <span className="text-xs text-zinc-500 line-through">₹{item.originalPrice}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-zinc-400">
                        <Star size={11} className="fill-gold-500 text-gold-500" />
                        <span className="text-white font-semibold">{item.rating}</span>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* --- DYNAMIC INTERACTIVE WIDGET: THE VELOURA SOCIAL CUSTOM COMBINATOR --- */}
        <div className="mt-24 p-6 md:p-10 rounded-3xl glass-panel border border-gold-500/25 relative overflow-hidden bg-gradient-to-r from-veloura-card to-black">
          
          {/* Subtle decoration elements */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-gold-400/10 blur-3xl rounded-full" />
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-1 text-[10px] font-mono text-zinc-600 uppercase tracking-widest pointer-events-none">
            <Flame size={10} className="text-amber-500 animate-pulse" /> TikTok Live Approved Generator
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Column 1 - Copy callout */}
            <div className="lg:col-span-4 space-y-4 text-left">
              <span className="px-3 py-1 font-mono text-[9px] text-amber-500 font-bold tracking-widest bg-amber-500/10 border border-amber-500/20 rounded-md uppercase">
                Interactive Date Builder
              </span>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                Combine to <span className="text-shimmer-gold italic font-serif font-light">Bundle Save</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Planning a dinner visit? Pair any gourmet dish with one of our forged metal accessories. Choose your matching items below to instantly generate a custom 15% discount code!
              </p>
            </div>

            {/* Column 2 - Selection elements */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              
              {/* Product selector ring */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono tracking-wider uppercase text-gold-500">Pick Accessory</label>
                <select 
                  value={matchRing.id}
                  onChange={(e) => {
                    const match = SHOP_ITEMS.find(i => i.id === e.target.value);
                    if (match) {
                      setMatchRing(match);
                      setIsComboSynthesized(false);
                    }
                  }}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 cursor-pointer"
                >
                  {SHOP_ITEMS.map((itm) => (
                    <option key={itm.id} value={itm.id} className="bg-zinc-950">
                      {itm.name} (₹{itm.price})
                    </option>
                  ))}
                </select>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-zinc-900 border border-white/5 relative mt-2 group">
                  <img src={matchRing.image} alt="ring preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white font-mono bg-black/60 px-2 py-0.5 rounded">
                    ₹{matchRing.price}
                  </span>
                </div>
              </div>

              {/* Food selector */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono tracking-wider uppercase text-gold-500">Pick Plated Dish</label>
                <select 
                  value={matchFood.id}
                  onChange={(e) => {
                    const match = FOOD_ITEMS.find(i => i.id === e.target.value);
                    if (match) {
                      setMatchFood(match);
                      setIsComboSynthesized(false);
                    }
                  }}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 cursor-pointer"
                >
                  {FOOD_ITEMS.map((itm) => (
                    <option key={itm.id} value={itm.id} className="bg-zinc-950">
                      {itm.name} (₹{itm.price})
                    </option>
                  ))}
                </select>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-zinc-900 border border-white/5 relative mt-2 group">
                  <img src={matchFood.image} alt="food preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white font-mono bg-black/60 px-2 py-0.5 rounded">
                    ₹{matchFood.price}
                  </span>
                </div>
              </div>

            </div>

            {/* Column 3 - Interaction confirmation */}
            <div className="lg:col-span-3 text-center lg:text-right pt-4 lg:pt-0">
              {!isComboSynthesized ? (
                <button
                  onClick={generateSocialCombo}
                  className="w-full py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-black text-xs font-display font-bold tracking-widest uppercase rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Synthesize Code</span>
                  <Sparkles size={13} />
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-black/60 border border-gold-500/30 p-4 rounded-2xl relative text-left"
                >
                  <p className="text-[10px] font-mono text-gold-500 font-bold uppercase tracking-widest">COUPON REVEALED</p>
                  <p className="text-xl font-mono font-bold text-white tracking-tight mt-1 select-all hover:text-gold-400 cursor-pointer" title="Tap to copy">
                    {voucherCode}
                  </p>
                  
                  <div className="flex justify-between items-center text-xs mt-3 pt-3 border-t border-white/5">
                    <span className="text-zinc-500">Total Price:</span>
                    <span className="font-semibold text-white">
                      ₹{Math.floor((matchRing.price + matchFood.price) * 0.85)}
                      <span className="text-zinc-500 line-through text-[10px] ml-1.5">₹{matchRing.price + matchFood.price}</span>
                    </span>
                  </div>

                  <p className="text-[9px] text-zinc-500 mt-2 italic leading-relaxed">
                    Mention code at counter/billing or apply inside order form!
                  </p>
                </motion.div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* --- ACCESSORIES DETAILED SHOWCASE MODAL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-veloura-card border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 md:p-8 space-y-6"
            >
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#f59e0b] uppercase">Material Vibe-Check</span>
                  <h3 className="text-xl md:text-2xl font-display font-extrabold text-white mt-1">{selectedProduct.name}</h3>
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="p-1.5 rounded-full border border-white/10 hover:border-gold-400 text-zinc-400 hover:text-white transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-zinc-950">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Specs */}
              <div className="space-y-3.5 text-xs">
                <p className="text-zinc-400 leading-relaxed font-light">
                  {selectedProduct.description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/5">
                  <div>
                    <span className="text-zinc-600 uppercase text-[9px] font-mono">Elements / Materials</span>
                    <p className="text-zinc-200 mt-0.5 font-medium">{selectedProduct.material}</p>
                  </div>
                  <div>
                    <span className="text-zinc-600 uppercase text-[9px] font-mono">Bespoke Boxing</span>
                    <p className="text-zinc-200 mt-0.5 font-medium">Included free (Black Velvet Shells)</p>
                  </div>
                  <div>
                    <span className="text-zinc-600 uppercase text-[9px] font-mono">Authenticity</span>
                    <p className="text-zinc-200 mt-0.5 font-medium">Accredited Veloura Seal</p>
                  </div>
                  <div>
                    <span className="text-zinc-600 uppercase text-[9px] font-mono">Return policy</span>
                    <p className="text-zinc-200 mt-0.5 font-medium">7 Days hassle-free exchange</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">ACCESSORY PRICE</span>
                  <p className="text-xl font-display font-bold text-white">₹{selectedProduct.price}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      handleWishlistToggle(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className={`px-4 py-3 rounded-xl border text-xs font-semibold uppercase tracking-widest font-display transition-all ${
                      isItemInWishlist(selectedProduct)
                        ? 'border-red-500 bg-red-500/15 text-red-400'
                        : 'border-white/10 hover:border-gold-500/40 text-zinc-300'
                    }`}
                  >
                    {isItemInWishlist(selectedProduct) ? 'Saved' : 'Wishlist'}
                  </button>
                  <button
                    onClick={() => {
                      onAddCustomToast(`Purchasing ${selectedProduct.name} simulation!`, 'success');
                      setSelectedProduct(null);
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-gold-500 to-amber-500 text-black text-xs font-bold tracking-widest uppercase font-display rounded-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    Quick Order
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
