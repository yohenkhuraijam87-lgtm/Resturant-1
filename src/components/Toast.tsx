import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, AlertCircle, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  type: 'gold' | 'success' | 'alert';
}

interface ToastProps {
  toasts: ToastItem[];
  onClose: (id: string) => void;
}

export default function Toast({ toasts, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 220 }}
            className={`pointer-events-auto p-4 rounded-2xl glass-panel border flex items-start gap-3.5 shadow-2xl relative ${
              t.type === 'success' 
                ? 'border-emerald-500/30 shadow-emerald-950/20 bg-emerald-950/20' 
                : t.type === 'alert' 
                  ? 'border-red-500/30 bg-red-950/20' 
                  : 'border-gold-500/30 shadow-gold-950/20 bg-amber-950/15'
            }`}
          >
            {/* Type Icons */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border ${
              t.type === 'success' 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : t.type === 'alert' 
                  ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                  : 'bg-gold-500/10 border-gold-500/20 text-gold-400'
            }`}>
              {t.type === 'success' ? (
                <Check size={16} />
              ) : t.type === 'alert' ? (
                <AlertCircle size={16} />
              ) : (
                <Sparkles size={16} />
              )}
            </div>

            {/* Message Body */}
            <div className="flex-1 min-w-0 pr-4">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold block mb-0.5">
                {t.type === 'success' ? 'SYSTEM SECURED' : t.type === 'alert' ? 'ALERT TRIGGER' : 'ELITE EXPERIENCE'}
              </span>
              <p className="text-xs text-white leading-relaxed font-light">
                {t.message}
              </p>
            </div>

            {/* Individual Close button */}
            <button
              onClick={() => onClose(t.id)}
              className="text-zinc-600 hover:text-white transition-colors absolute top-3 right-3 p-0.5 rounded-full"
            >
              <X size={12} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
