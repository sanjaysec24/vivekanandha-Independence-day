import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AshokaChakra } from './AshokaChakra';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  // Timeline Stages:
  // 0s-1s: 'bg-reveal' (gradually reveal blurred patriotic background)
  // 1s-2s: 'title-fade' (smoothly fade in and slightly scale up VIVEKANANDHA SCHOOL – UTR)
  // 2s-5s: 'branding-focus' (keep school name prominent, subtitle appears, floating patriotic particles & soft movement)
  // 5s: 'rocket-reveal' (reveal rocket at bottom center)
  // 5s-7s: 'rocket-launch' (dramatic launch from bottom to top with trail, smoke particles, light flare)
  // ~6.7s-7s: 'exit' (blur clears, overlay fades out, landing page smoothly revealed)

  const [timeStage, setTimeStage] = useState<
    'bg-reveal' | 'title-fade' | 'branding-focus' | 'rocket-reveal' | 'rocket-launch' | 'exit'
  >('bg-reveal');

  useEffect(() => {
    // 1.0s: Start Title Fade In
    const t1 = setTimeout(() => {
      setTimeStage('title-fade');
    }, 1000);

    // 2.0s: Branding Focus with Subtitle & Floating Particles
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

    // 6.6s: Start overlay fade out & blur clearing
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
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#050b14] text-slate-100 select-none pointer-events-auto"
    >
      {/* Background Animated Gradient & Blur Glows (0s-1s gradual reveal) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="absolute inset-0 bg-gradient-to-b from-[#050b14] via-[#081324] to-[#040810]"
      />

      {/* Ambient Tricolor Aura Orbs with gentle breathing movement */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.22, 0.32, 0.22],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#FF9933]/25 blur-[90px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.18, 0.26, 0.18],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-1/3 -right-20 w-72 h-72 rounded-full bg-sky-500/20 blur-[85px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.24, 0.34, 0.24],
        }}
        transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#138808]/25 blur-[100px] pointer-events-none"
      />

      {/* Screen Light Flash effect during rocket launch (5s-7s) */}
      {isLaunching && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.25, 0.08, 0] }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="absolute inset-0 bg-gradient-to-t from-amber-500/30 via-orange-400/10 to-transparent pointer-events-none z-20"
        />
      )}

      {/* Rotating Background Ashoka Chakra */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none animate-spin-slow">
        <AshokaChakra size={380} color="#38bdf8" />
      </div>

      {/* Floating Patriotic Atmosphere Micro-Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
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
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: [0, 0.75, 0.3, 0.75],
              y: [-5, -20, -35, -50],
              x: [0, 4, -4, 0],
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
              boxShadow: `0 0 10px ${p.color}`,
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
      <div className="relative z-10 my-auto px-6 text-center max-w-md mx-auto flex flex-col items-center">
        {/* Established Badge */}
        <AnimatePresence>
          {isTitleVisible && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900/90 border border-amber-500/30 text-[11px] font-bold text-amber-400 mb-3.5 shadow-lg shadow-amber-950/30 backdrop-blur-md"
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
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl font-black uppercase font-heading tracking-wider text-slate-100 drop-shadow-[0_4px_24px_rgba(255,153,51,0.45)] leading-tight"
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
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center justify-center gap-2.5 my-3.5 w-full max-w-[240px]"
            >
              <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#FF9933]" />
              <AshokaChakra size={20} color="#38bdf8" />
              <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#138808]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2s-5s Event Subtitle */}
        <AnimatePresence>
          {isSubtitleVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="space-y-1.5"
            >
              <p className="text-sm sm:text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-emerald-400 uppercase tracking-wide">
                80th Independence Day Celebration 2026 🇮🇳
              </p>
              <p className="text-[11px] sm:text-xs font-semibold tracking-widest text-slate-400 uppercase">
                15 AUGUST 2026 • FREEDOM PASS
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= ROCKET LAUNCH SYSTEM (Appears at 5s, Launches 5s-7s) ================= */}
      <div className="relative z-10 w-full flex flex-col items-center pb-8">
        {/* Rocket Launch Silo Area */}
        <div className="relative w-20 h-28 flex items-center justify-center">
          <AnimatePresence>
            {isRocketVisible && (
              <motion.div
                initial={{ y: 90, opacity: 0, scale: 0.7 }}
                animate={
                  !isLaunching
                    ? {
                        y: 0,
                        opacity: 1,
                        scale: [0.95, 1.05, 1],
                      }
                    : {
                        y: -window.innerHeight - 380,
                        opacity: [1, 1, 0.95, 0],
                        scale: [1, 1.18, 1.3, 0.9],
                      }
                }
                transition={
                  !isLaunching
                    ? { duration: 0.45, ease: 'easeOut' }
                    : {
                        duration: 1.75,
                        ease: [0.38, 0, 0.15, 1], // Smooth, dramatic acceleration curve
                      }
                }
                className="relative flex flex-col items-center"
              >
                {/* The Rocket Icon with Glowing Backdrop */}
                <div className="text-4xl sm:text-5xl transform -rotate-45 drop-shadow-[0_0_24px_rgba(255,153,51,0.9)] filter">
                  🚀
                </div>

                {/* Rocket Thrust, Trail & Exhaust Plume (During launch) */}
                {isLaunching && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: [0.8, 1, 0.9], height: 220 }}
                    transition={{ duration: 0.4 }}
                    className="w-5 rounded-full bg-gradient-to-b from-amber-300 via-orange-500 to-transparent blur-[2.5px] mt-[-8px] shadow-[0_0_35px_#f97316]"
                  >
                    {/* Inner Intense White-Hot Core */}
                    <div className="w-1.5 h-32 mx-auto bg-white rounded-full blur-[1px]" />
                  </motion.div>
                )}

                {/* Launch Particles & Smoke Flare */}
                {isLaunching && (
                  <>
                    <div className="absolute -bottom-6 w-16 h-16 bg-amber-400/40 rounded-full blur-xl animate-ping pointer-events-none" />
                    <div className="absolute -bottom-10 w-24 h-10 bg-orange-600/30 rounded-full blur-2xl pointer-events-none" />
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skip Intro Button */}
        <motion.button
          type="button"
          id="skip-intro-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          onClick={onComplete}
          className="mt-4 px-4 py-1.5 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-bold text-slate-300 hover:text-white tracking-wide transition-all cursor-pointer backdrop-blur-md active:scale-95 shadow-lg shadow-black/40"
        >
          <span>Skip Intro ›</span>
        </motion.button>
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
