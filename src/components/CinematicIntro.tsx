import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AshokaChakra } from './AshokaChakra';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  // 4-Second Minimalist Intro Timeline:
  // 0s-1s: 'bg-ready' (Clean navy canvas with subtle tricolor accent lines)
  // 1s-2s: 'title-fade' (Fade in & slight scale-up of VIVEKANANDHA SCHOOL – UTR)
  // 2s-3s: 'subtitle-fade' (Subtitle appears: 80th Independence Day Celebration 2026 🇮🇳)
  // 3s-4s: 'exit' (Overlay smoothly fades out, revealing the main landing page by 4s)

  const [stage, setStage] = useState<'bg-ready' | 'title-fade' | 'subtitle-fade' | 'exit'>('bg-ready');

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Shortened flow for reduced motion
      const tReduced = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(tReduced);
    }

    // 1.0s: School Name Fades In & Scales
    const t1 = setTimeout(() => {
      setStage('title-fade');
    }, 1000);

    // 2.0s: Event Subtitle Fades In
    const t2 = setTimeout(() => {
      setStage('subtitle-fade');
    }, 2000);

    // 3.1s: Smooth Fade Out Begins
    const t3 = setTimeout(() => {
      setStage('exit');
    }, 3100);

    // 4.0s: Finish & Reveal Interactive Landing Page
    const t4 = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  const showTitle = stage === 'title-fade' || stage === 'subtitle-fade' || stage === 'exit';
  const showSubtitle = stage === 'subtitle-fade' || stage === 'exit';
  const isExiting = stage === 'exit';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col justify-between items-center bg-[#050b14] text-slate-100 select-none pointer-events-auto overflow-hidden"
      style={{
        willChange: 'opacity',
        transform: 'translate3d(0, 0, 0)',
      }}
    >
      {/* Top Subtle Tricolor Accent Line (0.5px each) */}
      <div className="w-full h-1 grid grid-cols-3 shrink-0">
        <div className="bg-[#FF9933] opacity-90" />
        <div className="bg-white opacity-80" />
        <div className="bg-[#138808] opacity-90" />
      </div>

      {/* Main Center School Identity (0s–3s) */}
      <div className="my-auto px-6 text-center max-w-lg mx-auto flex flex-col items-center">
        {/* Subtle Watermark Behind Branding */}
        <div className="opacity-[0.04] mb-3 pointer-events-none">
          <AshokaChakra size={72} color="#38bdf8" />
        </div>

        {/* Established Tag */}
        <AnimatePresence>
          {showTitle && (
            <motion.div
              initial={{ opacity: 0, transform: 'translate3d(0, 8px, 0)' }}
              animate={{ opacity: 1, transform: 'translate3d(0, 0, 0)' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ willChange: 'opacity, transform' }}
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-slate-900/90 border border-slate-800 text-[10px] font-semibold text-slate-400 mb-3"
            >
              <span>ESTD. 2009</span>
              <span className="text-slate-600">•</span>
              <span className="text-amber-400 font-bold">UTHIRAMERUR</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prominent School Name (1s–2s Reveal) */}
        <AnimatePresence>
          {showTitle && (
            <motion.h1
              initial={{ opacity: 0, transform: 'translate3d(0, 10px, 0) scale(0.95)' }}
              animate={{ opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'opacity, transform' }}
              className="text-2xl sm:text-3xl md:text-4xl font-black uppercase font-heading tracking-wider text-slate-100 drop-shadow-md leading-tight"
            >
              VIVEKANANDHA SCHOOL – UTR
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Tricolor Accent Divider */}
        <AnimatePresence>
          {showTitle && (
            <motion.div
              initial={{ opacity: 0, transform: 'scaleX(0)' }}
              animate={{ opacity: 1, transform: 'scaleX(1)' }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              style={{ willChange: 'opacity, transform' }}
              className="flex items-center justify-center gap-2 my-3 w-full max-w-[200px]"
            >
              <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#FF9933]" />
              <div className="w-1.5 h-1.5 rounded-full bg-sky-400 opacity-80" />
              <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#138808]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event Subtitle (2s–3s Reveal) */}
        <AnimatePresence>
          {showSubtitle && (
            <motion.div
              initial={{ opacity: 0, transform: 'translate3d(0, 6px, 0)' }}
              animate={{ opacity: 1, transform: 'translate3d(0, 0, 0)' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{ willChange: 'opacity, transform' }}
              className="space-y-1"
            >
              <p className="text-sm sm:text-base font-extrabold text-amber-300/95 tracking-wide">
                80th Independence Day Celebration 2026 🇮🇳
              </p>
              <p className="text-[10px] sm:text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                15 AUGUST 2026 • OFFICIAL FREEDOM PASS
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Footer Area with Minimalist Skip Button */}
      <div className="w-full flex flex-col items-center pb-6 shrink-0">
        <button
          type="button"
          id="skip-intro-btn"
          onClick={onComplete}
          className="px-3 py-1 rounded-full bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-[10px] font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer active:scale-95"
        >
          Skip
        </button>
      </div>

      {/* Bottom Subtle Tricolor Accent Line */}
      <div className="w-full h-1 grid grid-cols-3 shrink-0">
        <div className="bg-[#FF9933] opacity-90" />
        <div className="bg-white opacity-80" />
        <div className="bg-[#138808] opacity-90" />
      </div>
    </motion.div>
  );
};
