import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AshokaChakra } from './AshokaChakra';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'intro' | 'launch' | 'exit'>('intro');

  useEffect(() => {
    // Phase 1 -> 2: School name & subtitle appear, rocket prepares & launches at 1.5s
    const launchTimer = setTimeout(() => {
      setPhase('launch');
    }, 1400);

    // Phase 2 -> 3: Overlay fades out as rocket zooms past top at ~2.8s
    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 2800);

    // Complete at 3.3s total
    const finishTimer = setTimeout(() => {
      onComplete();
    }, 3300);

    return () => {
      clearTimeout(launchTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="cinematic-intro-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#050b14] text-slate-100 select-none pointer-events-auto"
    >
      {/* Background Animated Gradient & Blur Glows */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050b14] via-[#091528] to-[#040810]" />
      
      {/* Ambient Tricolor Aura Orbs */}
      <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#FF9933]/25 blur-[90px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-72 h-72 rounded-full bg-sky-500/20 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#138808]/25 blur-[100px] pointer-events-none" />

      {/* Rotating Background Ashoka Chakra */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none animate-spin-slow">
        <AshokaChakra size={360} color="#38bdf8" />
      </div>

      {/* Top Subtle Tricolor Bar */}
      <div className="relative z-10 w-full h-1.5 grid grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>

      {/* Center Cinematic Typography */}
      <div className="relative z-10 my-auto px-6 text-center max-w-md mx-auto flex flex-col items-center">
        {/* Established Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-bold text-amber-400 mb-3 shadow-lg shadow-amber-950/20"
        >
          <span>ESTD. 2009</span>
          <span>•</span>
          <span>UTR BRANCH</span>
        </motion.div>

        {/* Main School Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.85, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl sm:text-3xl font-black uppercase font-heading tracking-wider text-slate-100 drop-shadow-[0_4px_20px_rgba(255,153,51,0.35)] leading-tight"
        >
          VIVEKANANDHA SCHOOL – UTR
        </motion.h1>

        {/* Decorative Divider with Flag & Ashoka Chakra */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-2.5 my-3 w-full max-w-[240px]"
        >
          <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#FF9933]" />
          <AshokaChakra size={20} color="#38bdf8" />
          <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#138808]" />
        </motion.div>

        {/* Event Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          className="space-y-1"
        >
          <p className="text-sm sm:text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-emerald-400 uppercase tracking-wide">
            80th Independence Day Celebration 2026 🇮🇳
          </p>
          <p className="text-[11px] sm:text-xs font-semibold tracking-widest text-slate-400 uppercase">
            15 AUGUST 2026 • FREEDOM PASS
          </p>
        </motion.div>
      </div>

      {/* ================= ROCKET LAUNCH SYSTEM ================= */}
      <div className="relative z-10 w-full flex flex-col items-center pb-8">
        {/* Rocket Container */}
        <div className="relative w-16 h-24 flex items-center justify-center">
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.8 }}
            animate={
              phase === 'intro'
                ? { y: 0, opacity: 1, scale: 1 }
                : {
                    y: -window.innerHeight - 300,
                    opacity: [1, 1, 0.8, 0],
                    scale: [1, 1.15, 1.25, 0.9],
                  }
            }
            transition={
              phase === 'intro'
                ? { duration: 0.6, ease: 'easeOut' }
                : {
                    duration: 1.5,
                    ease: [0.4, 0, 0.2, 1], // Smooth rocket acceleration curve
                  }
            }
            className="relative flex flex-col items-center"
          >
            {/* The Rocket Icon */}
            <div className="text-4xl sm:text-5xl transform -rotate-45 drop-shadow-[0_0_20px_rgba(255,153,51,0.8)] filter">
              🚀
            </div>

            {/* Glowing Rocket Thrust / Exhaust Flame & Trail (Active during launch) */}
            {phase !== 'intro' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 160 }}
                transition={{ duration: 0.3 }}
                className="w-4 rounded-full bg-gradient-to-b from-amber-400 via-orange-500 to-transparent blur-[2px] mt-[-6px] shadow-[0_0_30px_#f97316]"
              >
                {/* Secondary Core Plume */}
                <div className="w-1.5 h-24 mx-auto bg-white rounded-full blur-[1px]" />
              </motion.div>
            )}

            {/* Ambient Sparkles around launch */}
            {phase !== 'intro' && (
              <div className="absolute -bottom-4 w-12 h-12 bg-amber-400/30 rounded-full blur-lg animate-ping" />
            )}
          </motion.div>
        </div>

        {/* Skip Intro Button */}
        <motion.button
          type="button"
          id="skip-intro-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          onClick={onComplete}
          className="mt-4 px-4 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-slate-300 hover:text-white tracking-wide transition-all cursor-pointer backdrop-blur-md active:scale-95 shadow-md"
        >
          <span>Skip Intro ›</span>
        </motion.button>
      </div>

      {/* Bottom Subtle Tricolor Bar */}
      <div className="relative z-10 w-full h-1 grid grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>
    </motion.div>
  );
};
