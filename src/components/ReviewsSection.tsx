import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { ReviewItem } from '../types';
import { Star, Sparkles, Send, Check, Instagram, Globe, Plus, Heart } from 'lucide-react';

interface ReviewsSectionProps {
  onAddCustomToast: (message: string, type: 'gold' | 'success' | 'alert') => void;
}

export default function ReviewsSection({ onAddCustomToast }: ReviewsSectionProps) {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(TESTIMONIALS);
  
  // Custom review form states
  const [newReviewText, setNewReviewText] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewerHandle, setReviewerHandle] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !newReviewText) {
      onAddCustomToast("Please type your name and brief aesthetic thoughts!", 'alert');
      return;
    }

    const brandNew: ReviewItem = {
      id: `custom-r-${Date.now()}`,
      name: reviewerName,
      handle: reviewerHandle ? (reviewerHandle.startsWith('@') ? reviewerHandle : `@${reviewerHandle}`) : '@veloura_guest',
      text: newReviewText,
      rating: newRating,
      profileImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", // generic aesthetic portrait
      platform: 'instagram',
      date: 'Just now'
    };

    setReviewsList([brandNew, ...reviewsList]);
    setIsSubmitted(true);
    onAddCustomToast("Your Social Review was approved & posted live below!", 'success');

    // Reset fields after a delay
    setTimeout(() => {
      setNewReviewText('');
      setReviewerName('');
      setReviewerHandle('');
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#0d0d11] to-[#050505] relative px-6 overflow-hidden">
      
      {/* Decorative blurred back light circles */}
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 text-left">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 transition-colors pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
              <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase">
                THE GRAM FEED
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">
              Aesthetic Approved by <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 italic font-serif font-light">Tiktok & Gram</span>
            </h2>
            <p className="text-zinc-500 text-sm max-w-md leading-relaxed font-light">
              See what our community says. True luxury doesn't hide behind heavy price bills. Experience genuine student-approved prices in Carter Road and Indiranagar.
            </p>
          </div>

          {/* Form wrapper on the right */}
          <div className="p-6 bg-veloura-card border border-white/10 rounded-3xl relative overflow-hidden flex flex-col justify-between">
            <h3 className="font-display font-bold text-white text-md tracking-wide mb-4">
              Add Your Soundbite Review
            </h3>

            {!isSubmitted ? (
              <form onSubmit={handleSubmitReview} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input 
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="Your Name (e.g. Priyah)"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600"
                  />
                  <input 
                    type="text"
                    value={reviewerHandle}
                    onChange={(e) => setReviewerHandle(e.target.value)}
                    placeholder="Social Handle (e.g. @priyah_vibes)"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600"
                  />
                </div>

                <textarea
                  required
                  rows={2}
                  maxLength={180}
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Share your budget luxury thoughts here..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-xs focus:outline-none focus:border-gold-500 text-white placeholder-zinc-600 resize-none"
                />

                <div className="flex justify-between items-center bg-black/20 p-2.5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase mr-1">RATING:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="text-gold-500 transition-all p-0.5"
                      >
                        <Star 
                          size={13} 
                          fill={star <= newRating ? "currentColor" : "none"} 
                          className="hover:scale-125 transition-transform"
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-xs font-semibold tracking-wider uppercase font-display rounded-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
                  >
                    <span>Post Gram</span>
                    <Send size={11} />
                  </button>
                </div>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Check size={20} />
                </div>
                <h4 className="font-display font-medium text-white text-sm">Thank you for adding to the stream!</h4>
                <p className="text-[11px] text-zinc-500 max-w-sm mx-auto">Your review has been successfully indexed in the display queue below.</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Testimonials kinetic marquee flow */}
        <div className="space-y-6 pt-6 select-none relative">
          
          {/* Right/Left light edges gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0d0d11] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#070708] to-transparent z-10 pointer-events-none" />

          {/* Flow 1 */}
          <div className="flex gap-4 overflow-hidden py-1">
            <div className="flex gap-4 animate-marquee-left whitespace-nowrap">
              {reviewsList.map((rev) => (
                <div 
                  key={rev.id} 
                  className="min-w-[280px] sm:min-w-[340px] max-w-[340px] bg-veloura-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between text-left group hover:border-gold-500/25 transition-colors duration-400"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-800">
                        <img src={rev.profileImg} alt={rev.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-white leading-none">{rev.name}</p>
                        <p className="text-[10px] font-mono text-gold-500 tracking-wide mt-0.5">{rev.handle}</p>
                      </div>
                    </div>
                    {rev.platform === 'instagram' ? (
                      <Instagram size={14} className="text-zinc-500" />
                    ) : (
                      <Globe size={14} className="text-zinc-500" />
                    )}
                  </div>

                  <p className="text-xs text-zinc-300 italic py-3 whitespace-normal font-light leading-relaxed">
                    "{rev.text}"
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex text-amber-500 gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          size={10} 
                          key={i} 
                          fill={i < Math.floor(rev.rating) ? "currentColor" : "none"} 
                          className="text-amber-500" 
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-mono text-zinc-600">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flow 2 - Reverse direction */}
          <div className="flex gap-4 overflow-hidden py-1">
            <div className="flex gap-4 animate-marquee-right whitespace-nowrap">
              {[...reviewsList].reverse().map((rev) => (
                <div 
                  key={`rev2-${rev.id}`} 
                  className="min-w-[280px] sm:min-w-[340px] max-w-[340px] bg-veloura-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between text-left group hover:border-gold-500/25 transition-colors duration-400"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-800">
                        <img src={rev.profileImg} alt={rev.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-white leading-none">{rev.name}</p>
                        <p className="text-[10px] font-mono text-gold-500 tracking-wide mt-0.5">{rev.handle}</p>
                      </div>
                    </div>
                    {rev.platform === 'instagram' ? (
                      <Instagram size={14} className="text-zinc-500" />
                    ) : (
                      <Globe size={14} className="text-zinc-500" />
                    )}
                  </div>

                  <p className="text-xs text-zinc-300 italic py-3 whitespace-normal font-light leading-relaxed">
                    "{rev.text}"
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex text-amber-500 gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          size={10} 
                          key={i} 
                          fill={i < Math.floor(rev.rating) ? "currentColor" : "none"} 
                          className="text-amber-500" 
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-mono text-zinc-600">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
