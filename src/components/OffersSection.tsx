import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIAL_OFFERS } from '../data';
import { OfferItem } from '../types';
import { Sparkles, Tag, ShieldCheck, Copy, Check, Megaphone, Clock, Star, Gift } from 'lucide-react';

interface OffersSectionProps {
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function OffersSection({ onAddCustomToast }: OffersSectionProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  
  // Real active seats tracker that decreases slightly during the session to spark urgency!
  const [activeMembersNum, setActiveMembersNum] = useState(14);

  const handleCopyCode = (offer: OfferItem) => {
    navigator.clipboard.writeText(offer.code);
    setCopiedCode(offer.code);
    onAddCustomToast(`Offer Code "${offer.code}" Copied to Clipboard!`, 'success');
    setTimeout(() => {
      setCopiedCode(null);
    }, 3000);
  };

  return (
    <section id="special-perks" className="py-24 bg-[#050505] relative px-6 overflow-hidden border-t border-white/5">
      
      {/* Background glowing effects */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-gold-400/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 transition-colors pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase">
              ELITE PRIVILEGES
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Exclusive Lounge <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light">Perks & Coupons</span>
          </h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto leading-relaxed font-light">
            High-street vibes shouldn't mean high-street stress. Claim your pass, copy voucher codes, and flashes to get guaranteed table upgrades on entry!
          </p>
        </div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer, index) => {
            const isCopied = copiedCode === offer.code;
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                key={offer.id}
                className="relative rounded-3xl bg-veloura-card border border-white/10 hover:border-gold-500/30 overflow-hidden shadow-2xl p-6 flex flex-col justify-between h-full group transition-all duration-300"
              >
                
                {/* Diagonal subtle metallic slash decor inside cards */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-transparent to-transparent pointer-events-none" />

                <div className="space-y-4">
                  {/* Card head: Tag badge & Urgency tag */}
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="px-2.5 py-1 rounded-md bg-white/5 text-[9px] font-mono text-zinc-400 tracking-wider">
                      {offer.tag}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-[#f59e0b] tracking-widest flex items-center gap-1">
                      <Clock size={10} /> {offer.expiresIn}
                    </span>
                  </div>

                  {/* Core Content */}
                  <div className="space-y-1 text-left">
                    <h3 className="font-display font-extrabold text-xl text-white group-hover:text-gold-400 transition-colors">
                      {offer.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {offer.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Foot: Reward and Copy interaction */}
                <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 block uppercase">PERK APPLIED</span>
                      <span className="text-lg font-display font-extrabold text-gold-500 tracking-wide">
                        {offer.discount}
                      </span>
                    </div>
                    
                    <span className="p-2bg-white/5 rounded-xl text-xs text-zinc-400 font-bold border border-white/5">
                      Code Valid
                    </span>
                  </div>

                  {/* Copy button */}
                  <button
                    onClick={() => handleCopyCode(offer)}
                    className={`w-full py-3 rounded-xl font-display text-xs tracking-widest font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                      isCopied 
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold' 
                        : 'bg-white/5 hover:bg-gold-500/15 border border-white/10 hover:border-gold-500/30 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} />
                        <span>Code Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Code: {offer.code}</span>
                      </>
                    )}
                  </button>

                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Loyalty Club Join Mini Banner */}
        <div className="mt-16 bg-gradient-to-r from-gold-500/10 via-gold-500/[0.03] to-transparent p-6 sm:p-10 rounded-3xl border border-gold-500/20 relative flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left space-y-2">
            <span className="bg-gold-500 text-black text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full inline-block">
              VELOURA ELITE CREW
            </span>
            <h4 className="font-display font-bold text-xl md:text-2xl text-white">
              Unlock Priority Studio Entry Passes
            </h4>
            <p className="text-xs text-zinc-400 max-w-xl font-light">
              We release 50 priority weekend entry passes every Thursday. Beat cluster queues at Carter Road Mumbai & Indiranagar BLR instantly.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="text-right">
              <p className="text-xs font-mono text-zinc-500 uppercase">Priority slots left</p>
              <p className="font-bold text-lg text-white font-mono">
                {activeMembersNum} / 25 Seats
              </p>
            </div>
            
            <button
              onClick={() => {
                if (activeMembersNum > 1) {
                  setActiveMembersNum(prev => prev - 1);
                  onAddCustomToast("Saved Priority Seat Pass! Your priority pass hash generated in browser session.", "success");
                } else {
                  onAddCustomToast("All priority seats booked for this week! Retrying tomorrow.", "alert");
                }
              }}
              className="px-6 py-3.5 bg-gradient-to-r from-gold-600 to-gold-400 text-black rounded-xl text-xs font-display tracking-widest uppercase font-bold hover:scale-105 transition-all outline-none"
            >
              Secure Spot Pass
            </button>
          </div>
        </div>

      </div>

    </section>
  );
}
