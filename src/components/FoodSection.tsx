import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { FOOD_ITEMS } from '../data';
import { Star, ShieldAlert, Sparkles, Flame, Leaf, Plus, X, ArrowRight, Table } from 'lucide-react';

interface FoodSectionProps {
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function FoodSection({ onAddCustomToast }: FoodSectionProps) {
  const [activeTab, setActiveTab] = useState<'trending' | 'combos' | 'desserts' | 'all'>('all');
  const [selectedFood, setSelectedFood] = useState<MenuItem | null>(null);
  const [plateNotification, setPlateNotification] = useState<string | null>(null);

  // Filter products based on active tab
  const filteredFoods = FOOD_ITEMS.filter(item => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handleAddToTable = (food: MenuItem) => {
    onAddCustomToast(`Added ${food.name} (₹${food.price}) to active table order request!`, 'success');
    setPlateNotification(food.id);
    setTimeout(() => {
      setPlateNotification(null);
    }, 2000);
  };

  return (
    <section id="dining-menu" className="py-24 bg-gradient-to-b from-[#050505] via-[#0b0b0d] to-[#050505] relative px-6">
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-glow pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span> Michelin-inspired plates
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight">
              Gourmet Dining, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light">Refined Prices</span>
            </h2>
            <p className="text-zinc-500 text-sm max-w-lg">
              Michelin-style aesthetics at local street prices. Handcrafted to give you premium visual plating and delicious sensations.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-panel border border-gold-500/20 bg-gold-500/[0.02] flex items-center gap-3.5 max-w-md">
            <div className="w-9 h-9 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500">
              <Plus size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Luxury under ₹299 Cap</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Every dish is priced to remain highly accessible & student friendly.</p>
            </div>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {(['all', 'trending', 'combos', 'desserts'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-display font-semibold uppercase tracking-widest transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-black shadow-lg shadow-gold-500/20 scale-105'
                  : 'bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab === 'all' ? 'All Masterpieces' : tab}
            </button>
          ))}
        </div>

        {/* Food Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredFoods.map((food, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                key={food.id}
                className="group relative rounded-3xl bg-veloura-card border border-white/10 hover:border-gold-500/30 overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] hover:shadow-gold-500/5 duration-300 transition-all flex flex-col h-full"
              >
                
                {/* Product Image Panel */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  <img 
                    src={food.image} 
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  
                  {/* Category badging */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                    {food.isInstagrammableSpotlight && (
                      <span className="bg-amber-500 text-black text-[9px] font-bold px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider shadow-[0_2px_10px_rgba(245,158,11,0.4)] flex items-center gap-1">
                        <Sparkles size={8} /> Instagrammable Vibe
                      </span>
                    )}
                  </div>

                  {/* Pricing Overlays */}
                  <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl flex items-baseline gap-1.5 font-mono">
                    <span className="text-gold-400 font-extrabold text-lg">₹{food.price}</span>
                    {food.originalPrice && (
                      <span className="text-zinc-500 text-xs line-through">₹{food.originalPrice}</span>
                    )}
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono tracking-widest text-[#f59e0b] uppercase">Chef Spotlight</span>
                      <div className="flex items-center gap-1 text-[11px] text-zinc-300">
                        <Star size={11} className="fill-gold-500 text-gold-500" />
                        <span className="font-semibold">{food.rating}</span>
                        <span className="text-zinc-600">({food.reviewsCount} reviews)</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-display font-extrabold text-white group-hover:text-gold-400 transition-colors truncate">
                      {food.name}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 font-light flex-1 line-clamp-2 leading-relaxed">
                    {food.description}
                  </p>

                  {/* Actions Section */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    
                    {/* View Ingredients Details CTA */}
                    <button
                      onClick={() => setSelectedFood(food)}
                      className="flex-1 py-3 px-4 backdrop-blur-sm bg-white/5 hover:bg-gold-500/10 border border-white/10 hover:border-gold-500/30 text-zinc-300 hover:text-white rounded-xl transition-all font-display text-[11px] font-semibold tracking-wider uppercase text-center"
                    >
                      Recipe Details
                    </button>

                    {/* Instant Order to table */}
                    <button
                      onClick={() => handleAddToTable(food)}
                      className="p-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 shadow-md relative"
                      title="Add to active table request"
                    >
                      <Plus size={17} />
                      {plateNotification === food.id && (
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[9px] font-bold px-2 py-0.5 rounded-lg border border-emerald-400 shadow-lg animate-bounce">
                          Placed
                        </span>
                      )}
                    </button>

                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* --- FOOD DETAIL MODAL POPUP --- */}
      <AnimatePresence>
        {selectedFood && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFood(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-veloura-card border border-white/15 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] z-10 text-left flex flex-col md:flex-row"
            >
              
              {/* Left Column - Image & nutritional specs */}
              <div className="relative w-full md:w-5/12 h-64 md:h-auto bg-zinc-900">
                <img 
                  src={selectedFood.image} 
                  alt={selectedFood.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r" />
                
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedFood(null)}
                  className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-sm hover:bg-gold-500 hover:text-black text-white rounded-full border border-white/10 transition-all md:hidden"
                >
                  <X size={15} />
                </button>

                {/* Overlaid nutrition box */}
                <div className="absolute bottom-4 left-4 font-mono text-[11px] text-zinc-300 space-y-1 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  <p className="font-bold text-gold-500 uppercase tracking-widest text-[9px]">Glow Nutrition</p>
                  <p>Calories: {selectedFood.calories} kcal</p>
                  <p>Quality: Organic Sourced</p>
                </div>
              </div>

              {/* Right Column - Recipe content */}
              <div className="w-full md:w-7/12 p-6 md:p-8 space-y-6 flex flex-col justify-between">
                
                {/* Header detail */}
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono tracking-widest bg-gold-500/10 text-gold-500 px-2.5 py-1 rounded-full border border-gold-500/20 uppercase font-bold">
                      Chef Curated Plating
                    </span>
                    <button 
                      onClick={() => setSelectedFood(null)}
                      className="hidden md:block p-1.5 rounded-full border border-white/10 hover:border-gold-500/40 text-zinc-400 hover:text-white transition-all hover:bg-white/5"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  <h3 className="font-display font-extrabold text-2xl text-white tracking-tight lead-tight">
                    {selectedFood.name}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Star size={12} className="fill-gold-500 text-gold-500" />
                    <span className="text-white font-semibold">{selectedFood.rating}</span>
                    <span>with {selectedFood.reviewsCount} organic reviews online</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                  {selectedFood.description}
                </p>

                {/* Ingredients tag cloud */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono tracking-widest text-gold-500 uppercase font-semibold">Specialty Elements:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedFood.ingredients.map((ing, i) => (
                      <span 
                        key={i}
                        className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-lg text-xs text-zinc-300"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Call to actions */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block">DISH PRICE</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl md:text-2xl font-display font-bold text-white">₹{selectedFood.price}</span>
                      {selectedFood.originalPrice && (
                        <span className="text-zinc-500 text-xs line-through">₹{selectedFood.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      handleAddToTable(selectedFood);
                      setSelectedFood(null);
                    }}
                    className="flex-1 py-3.5 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-black text-xs tracking-widest font-display font-bold uppercase rounded-xl hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Table size={14} />
                    <span>Plate to Table</span>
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
