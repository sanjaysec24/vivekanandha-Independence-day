import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { AshokaChakra } from './AshokaChakra';

export const Footer: React.FC = () => {
  return (
    <footer id="app-footer" className="mt-8 pb-10 px-4 text-center">
      {/* Tricolor Accent Bar */}
      <div className="h-[2px] max-w-xs mx-auto mb-6 grid grid-cols-3 rounded-full overflow-hidden opacity-60">
        <div className="bg-[#FF9933]"></div>
        <div className="bg-white"></div>
        <div className="bg-[#138808]"></div>
      </div>

      <div className="flex items-center justify-center gap-2 mb-2">
        <AshokaChakra size={24} color="#38bdf8" />
        <span className="text-sm font-extrabold tracking-widest text-slate-200 uppercase font-heading">
          VIVEKANANDHA SCHOOL – UTR
        </span>
      </div>

      <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed mb-3">
        80th Independence Day Celebration • August 15, 2026
        <br />
        <span className="text-amber-400 font-semibold">“Celebrate Freedom. Celebrate India.”</span>
      </p>

      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
        <span>Vande Mataram</span>
        <span>•</span>
        <span>Jai Hind 🇮🇳</span>
      </div>

      <p className="text-[10px] text-slate-600 mt-4">
        © 2026 Vivekanandha Educational Trust. All rights reserved.
      </p>
    </footer>
  );
};
