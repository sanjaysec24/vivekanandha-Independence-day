import React from 'react';
import { SchoolLogo } from './SchoolLogo';

export const Header: React.FC = () => {
  return (
    <header
      id="app-header"
      className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80 transition-all"
    >
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        {/* School Logo & Title */}
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-slate-900 border border-amber-500/40 p-0.5 flex items-center justify-center shadow-inner shrink-0 overflow-hidden">
            <SchoolLogo className="w-full h-full" showGlow={false} />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold tracking-widest text-amber-400 uppercase leading-none truncate">
              VIVEKANANDHA SCHOOL
            </div>
            <div className="text-[10px] font-semibold tracking-wider text-slate-400 leading-tight truncate">
              UTHIRAMERUR • ESTD. 2009
            </div>
          </div>
        </div>

        {/* 80th ID Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/15 via-white/10 to-emerald-500/15 border border-slate-700/80 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-[10px] font-bold tracking-wide text-slate-200">
            80th I-Day
          </span>
          <span className="text-xs">🇮🇳</span>
        </div>
      </div>

      {/* Tricolor Mini Accent Bar */}
      <div className="h-[2px] w-full grid grid-cols-3">
        <div className="bg-[#FF9933]"></div>
        <div className="bg-white"></div>
        <div className="bg-[#138808]"></div>
      </div>
    </header>
  );
};
