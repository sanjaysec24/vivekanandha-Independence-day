import React from 'react';
import { motion } from 'motion/react';
import { Ticket, ArrowDown, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface MainActionCardProps {
  onScrollToForm: () => void;
}

export const MainActionCard: React.FC<MainActionCardProps> = ({ onScrollToForm }) => {
  return (
    <section id="action-card-section" className="px-4 py-3">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border border-amber-500/30 p-5 shadow-2xl shadow-amber-500/5"
      >
        {/* Top subtle tricolor accent line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

        {/* Ambient background decoration */}
        <div className="absolute top-2 right-2 opacity-5">
          <Ticket size={120} className="text-amber-400 rotate-12" />
        </div>

        {/* Card Header & Title */}
        <div className="relative z-10 flex items-start gap-3.5 mb-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/40 flex items-center justify-center shadow-inner shrink-0 text-amber-400">
            <Ticket className="w-6 h-6 text-amber-400 drop-shadow-sm" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Official Digital Entry
            </div>
            <h3 className="text-lg font-bold text-slate-100 leading-snug">
              Generate Your Freedom Pass
            </h3>
          </div>
        </div>

        {/* Prompt description */}
        <p className="relative z-10 text-sm text-slate-300 leading-relaxed mb-4">
          Create a personalized Independence Day celebration ticket for your child.
        </p>

        {/* Key Features for Parents */}
        <div className="relative z-10 grid grid-cols-2 gap-2 mb-5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950/60 rounded-lg px-2.5 py-1.5 border border-slate-800/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">Instant Digital Pass</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950/60 rounded-lg px-2.5 py-1.5 border border-slate-800/80">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">School Verified</span>
          </div>
        </div>

        {/* Large Primary Action Button */}
        <motion.button
          id="generate-ticket-cta-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onScrollToForm}
          className="relative z-10 w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#FF9933] via-amber-500 to-[#FF8008] hover:from-amber-500 hover:to-orange-500 text-slate-950 font-extrabold text-base tracking-wide flex items-center justify-center gap-2.5 shadow-lg shadow-amber-500/25 transition-all cursor-pointer group"
        >
          <span>Generate My Ticket 🇮🇳</span>
          <ArrowDown className="w-4 h-4 text-slate-950 transition-transform group-hover:translate-y-0.5" />
        </motion.button>
      </motion.div>
    </section>
  );
};
