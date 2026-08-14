import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AshokaChakra } from './AshokaChakra';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  // Timeline Stages:
  // 0s-1s: 'bg-reveal' (gradual fade-in)
  // 1s-2s: 'title-fade' (smoothly fade in VIVEKANANDHA SCHOOL – UTR)
  // 2s-5s: 'branding-focus' (keep school name prominent, subtitle appears, patriotic atmosphere)
  // 5s: 'rocket-reveal' (reveal rocket at bottom center)
  // 5s-7s: 'rocket-launch' (GPU-accelerated launch using translate3d from bottom to top)
  // ~6.7s-7s: 'exit' (overlay smoothly fades out, revealing landing page)

  const [timeStage, setTimeStage] = useState<
    'bg-reveal' | 'title-fade' | 'branding-focus' | 'rocket-reveal' | 'rocket-launch' | 'exit'
  >('bg-reveal');

  useEffect(() => {
    // 1.0s: Start Title Fade In
    const t1 = setTimeout(() => {
      setTimeStage('title-fade');
    }, 1000);

    // 2.0s: Branding Focus with Subtitle
    const t2 = setTimeout(() => {
      setTimeStage('branding-focus');
    }, 2000);

    // 5.0s: Reveal the Rocket
    const t3 = setTimeout(() => {
      setTimeStage('rocket-reveal');
    }, 5000);

    // 5.2s: Launch Rocket upwards with accelerating thrust
    const t4 = setTimeout(() => {
      setTimeStage('rocket-launch');
    }, 5200);

    // 6.6s: Start overlay fade out
    const t5 = setTimeout(() => {
      setTimeStage('exit');
    }, 6600);

    // 7.0s: Complete & unveil main Freedom Pass landing page
    const t6 = setTimeout(() => {
      onComplete();
    }, 7000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [onComplete]);

  // Determine active visual states based on timeStage
  const isTitleVisible = timeStage !== 'bg-reveal';
  const isSubtitleVisible =
    timeStage === 'branding-focus' ||
    timeStage === 'rocket-reveal' ||
    timeStage === 'rocket-launch' ||
    timeStage === 'exit';
  const isRocketVisible =
    timeStage === 'rocket-reveal' ||
    timeStage === 'rocket-launch' ||
    timeStage === 'exit';
  const isLaunching = timeStage === 'rocket-launch' || timeStage === 'exit';

  return (
    <motion.div
      id="cinematic-intro-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: timeStage === 'exit' ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#050b14] text-slate-100 select-none pointer-events-auto"
      style={{ willChange: 'opacity' }}
    >
      {/* 1. Base Dark Patriotic Radial Atmosphere (Static on mobile for 60fps GPU performance, zero runtime blur recalculations) */}
      <div className="absolute inset-0 bg-[#050b14] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,153,51,0.18),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(19,136,8,0.18),rgba(255,255,255,0))] pointer-events-none" />

      {/* Desktop-Only Ambient Subtle Glow Layers (Hidden on mobile to prevent GPU fill-rate bottle-necking) */}
      <div className="hidden md:block absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#FF9933]/15 blur-3xl pointer-events-none" />
      <div className="hidden md:block absolute top-1/3 -right-20 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
      <div className="hidden md:block absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#138808]/15 blur-3xl pointer-events-none" />

      {/* Screen Light Flash effect during rocket launch (5s-7s) - pure opacity transition, no heavy blur */}
      {isLaunching && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.2, 0.05, 0] }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 bg-gradient-to-t from-amber-500/25 via-orange-400/10 to-transparent pointer-events-none z-20"
        />
      )}

      {/* Background Ashoka Chakra (Subtle vector watermark) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
        <AshokaChakra size={320} color="#38bdf8" />
      </div>

      {/* Floating Patriotic Particles (Desktop only to guarantee 60fps on low/mid mobile devices) */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { top: '15%', left: '20%', color: '#FF9933', delay: 0, size: 4 },
          { top: '28%', left: '80%', color: '#38bdf8', delay: 0.8, size: 3 },
          { top: '45%', left: '12%', color: '#138808', delay: 1.4, size: 4 },
          { top: '65%', left: '88%', color: '#FF9933', delay: 0.4, size: 3 },
          { top: '75%', left: '25%', color: '#38bdf8', delay: 1.8, size: 4 },
          { top: '35%', left: '60%', color: '#FFFFFF', delay: 1.2, size: 2 },
          { top: '82%', left: '70%', color: '#138808', delay: 2.2, size: 3 },
        ].map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: [0, 0.6, 0.2, 0.6],
              y: [-5, -20, -35, -50],
            }}
            transition={{
              duration: 3.5,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: '9999px',
              willChange: 'transform, opacity',
            }}
          />
        ))}
      </div>

      {/* Top Subtle Tricolor Bar */}
      <div className="relative z-10 w-full h-1.5 grid grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>

      {/* Center Cinematic School Branding (1s–5s focus) */}
      <div className="relative z-10 my-auto px-5 text-center max-w-md mx-auto flex flex-col items-center">
        {/* Established Badge */}
        <AnimatePresence>
          {isTitleVisible && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-amber-500/30 text-[10.5px] sm:text-[11px] font-bold text-amber-400 mb-3 shadow-md backdrop-blur-sm"
            >
              <span>ESTD. 2009</span>
              <span className="text-slate-500">•</span>
              <span>UTR BRANCH</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 1s-2s Main School Title Reveal + 2s-5s Proud Display */}
        <AnimatePresence>
          {isTitleVisible && (
            <motion.h1
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl sm:text-3xl font-black uppercase font-heading tracking-wider text-slate-100 drop-shadow-[0_2px_12px_rgba(255,153,51,0.35)] leading-tight"
            >
              VIVEKANANDHA SCHOOL – UTR
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Decorative Divider with Ashoka Chakra */}
        <AnimatePresence>
          {isTitleVisible && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex items-center justify-center gap-2.5 my-3 w-full max-w-[220px]"
            >
              <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#FF9933]" />
              <AshokaChakra size={18} color="#38bdf8" />
              <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#138808]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2s-5s Event Subtitle */}
        <AnimatePresence>
          {isSubtitleVisible && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="space-y-1"
            >
              <p className="text-sm sm:text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-emerald-400 uppercase tracking-wide">
                80th Independence Day Celebration 2026 🇮🇳
              </p>
              <p className="text-[10.5px] sm:text-xs font-semibold tracking-widest text-slate-400 uppercase">
                15 AUGUST 2026 • FREEDOM PASS
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= ROCKET LAUNCH SYSTEM (GPU-Accelerated 60fps) ================= */}
      <div className="relative z-10 w-full flex flex-col items-center pb-8">
        {/* Rocket Launch Silo Area */}
        <div className="relative w-20 h-24 flex items-center justify-center">
          <AnimatePresence>
            {isRocketVisible && (
              <motion.div
                initial={{ transform: 'translate3d(0px, 60px, 0px) scale(0.8)', opacity: 0 }}
                animate={
                  !isLaunching
                    ? {
                        transform: 'translate3d(0px, 0px, 0px) scale(1)',
                        opacity: 1,
                      }
                    : {
                        transform: 'translate3d(0px, -900px, 0px) scale(1.15)',
                        opacity: [1, 1, 0.9, 0],
                      }
                }
                transition={
                  !isLaunching
                    ? { duration: 0.4, ease: 'easeOut' }
                    : {
                        duration: 1.6,
                        ease: [0.38, 0, 0.15, 1], // Smooth acceleration curve
                      }
                }
                style={{ willChange: 'transform, opacity' }}
                className="relative flex flex-col items-center"
              >
                {/* The Rocket Icon */}
                <div className="text-4xl sm:text-5xl transform -rotate-45 drop-shadow-[0_0_16px_rgba(255,153,51,0.8)] filter">
                  🚀
                </div>

                {/* Rocket Thrust & Trail (Pure transform: scaleY animation, zero layout recalculations) */}
                {isLaunching && (
                  <motion.div
                    initial={{ opacity: 0, transform: 'scaleY(0)' }}
                    animate={{ opacity: 1, transform: 'scaleY(1)' }}
                    transition={{ duration: 0.25 }}
                    style={{
                      transformOrigin: 'top center',
                      willChange: 'transform, opacity',
                    }}
                    className="w-4 h-36 rounded-full bg-gradient-to-b from-amber-300 via-orange-500 to-transparent mt-[-6px] shadow-[0_0_20px_#f97316]"
                  >
                    {/* Inner Core */}
                    <div className="w-1 h-24 mx-auto bg-white rounded-full opacity-90" />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skip Intro Button */}
        <button
          type="button"
          id="skip-intro-btn"
          onClick={onComplete}
          className="mt-3 px-4 py-1.5 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-slate-300 hover:text-white tracking-wide transition-all cursor-pointer backdrop-blur-sm active:scale-95 shadow-md shadow-black/40"
        >
          <span>Skip Intro ›</span>
        </button>
      </div>

      {/* Bottom Subtle Tricolor Bar */}
      <div className="relative z-10 w-full h-1.5 grid grid-cols-3">
        <div className="bg-[#FF9933]" />
        <div className="bg-white" />
        <div className="bg-[#138808]" />
      </div>
    </motion.div>
  );
};

