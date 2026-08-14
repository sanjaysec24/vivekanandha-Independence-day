import React from 'react';
import { Flag, Music, Users, Award, ShieldCheck, Heart } from 'lucide-react';

export const EventScheduleCard: React.FC = () => {
  const highlights = [
    {
      time: '08:00 AM',
      title: 'Flag Hoisting & National Anthem',
      desc: 'Solemn salutation by Principal & Chief Guest',
      icon: Flag,
      color: 'text-amber-400',
    },
    {
      time: '08:45 AM',
      title: 'March Past & House Parade',
      desc: 'All school houses in ceremonial parade',
      icon: Users,
      color: 'text-sky-400',
    },
    {
      time: '09:30 AM',
      title: 'Patriotic Cultural Pageant',
      desc: 'Drama, music & traditional dance performances',
      icon: Music,
      color: 'text-emerald-400',
    },
    {
      time: '10:45 AM',
      title: 'Award Distribution & Sweets',
      desc: 'Commendations for academic & sports excellence',
      icon: Award,
      color: 'text-amber-300',
    },
  ];

  return (
    <section id="event-highlights-section" className="px-4 py-3">
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
            <span className="text-amber-400">⚡</span> Event Programme & Schedule
          </h3>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
            15 Aug 2026
          </span>
        </div>

        <div className="space-y-2.5">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60"
              >
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-200 truncate">
                      {item.title}
                    </h4>
                    <span className="text-[10px] font-semibold text-amber-400/90 shrink-0 ml-2">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Dress Code */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-white/5 to-emerald-500/10 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-base">👔</span>
            <span className="text-[11px] font-medium text-slate-300">
              <strong className="text-slate-100">Dress Code:</strong> White Uniform / Traditional Indian Attire
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
