import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Sparkles, Award } from 'lucide-react';
import { AshokaChakra } from './AshokaChakra';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero-section"
      className="relative pt-6 pb-4 px-4 overflow-hidden"
    >
      {/* Background Decorative Ambient Tricolor Glows */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#FF9933]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-28 right-0 w-44 h-44 bg-[#138808]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-sky-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Box */}
      <div className="relative z-10 text-center max-w-sm mx-auto">
        {/* School Identity Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 shadow-md shadow-amber-500/5 mb-4"
        >
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
            VIVEKANANDHA SCHOOL – UTR
          </span>
        </motion.div>

        {/* Flag Icon & Ashoka Chakra Visual Motif */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative my-3 flex justify-center items-center"
        >
          {/* Subtle Watermark Chakra behind */}
          <div className="absolute -inset-4 flex items-center justify-center opacity-20">
            <AshokaChakra size={140} color="#38bdf8" />
          </div>

          {/* Central Medallion */}
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-2 border-slate-700/80 p-2 shadow-xl shadow-slate-950 flex flex-col items-center justify-center backdrop-blur-md">
            {/* Tricolor top border accent */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
            <span className="text-base font-black tracking-widest text-amber-400 uppercase leading-none drop-shadow-sm">
              IND
            </span>
            <div className="w-7 h-0.5 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] my-1.5 opacity-90" />
            <span className="text-[9.5px] font-black tracking-wider text-slate-200 uppercase whitespace-nowrap leading-none">
              1947–2026
            </span>
          </div>
        </motion.div>

        {/* Main Heading: 80TH INDEPENDENCE DAY */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-1"
        >
          <h1 className="font-extrabold uppercase font-heading text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-200 to-amber-400 flex flex-col items-center justify-center leading-[1.08] text-[clamp(1.45rem,5.6vw,2.15rem)] drop-shadow-sm">
            <span className="tracking-[0.03em] whitespace-nowrap">80TH INDEPENDENCE</span>
            <span className="tracking-[0.18em] text-[clamp(1.35rem,5.2vw,2.05rem)]">DAY</span>
          </h1>

          <h2 className="text-sm sm:text-base font-bold tracking-wider text-slate-200 mt-2 flex items-center justify-center gap-2">
            <span className="w-6 h-[1px] bg-gradient-to-r from-transparent to-[#FF9933]"></span>
            <span className="uppercase">Celebration 2026</span>
            <span className="w-6 h-[1px] bg-gradient-to-l from-transparent to-[#138808]"></span>
          </h2>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm font-semibold tracking-wide text-amber-300/90 mt-2.5"
        >
          Celebrate Freedom. Celebrate India.
        </motion.p>

        {/* Short description for parents */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xs text-slate-400 leading-relaxed mt-1.5 px-2"
        >
          Join us as our young patriots honor India's heritage, courage, and vision with joyous pride and unity.
        </motion.p>

        {/* Quick Event Badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-3 gap-2 mt-5"
        >
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2 flex flex-col items-center justify-center text-center shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-amber-400 mb-1" />
            <span className="text-[10px] font-bold text-slate-200 leading-tight">15 Aug 2026</span>
            <span className="text-[8px] text-slate-400 uppercase font-medium">Saturday</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2 flex flex-col items-center justify-center text-center shadow-sm">
            <Clock className="w-3.5 h-3.5 text-sky-400 mb-1" />
            <span className="text-[10px] font-bold text-slate-200 leading-tight">09:00 AM IST</span>
            <span className="text-[8px] text-slate-400 uppercase font-medium">Sharp Entry</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2 flex flex-col items-center justify-center text-center shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 mb-1" />
            <span className="text-[10px] font-bold text-slate-200 leading-tight">UTR Campus</span>
            <span className="text-[8px] text-slate-400 uppercase font-medium">Main Grounds</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
