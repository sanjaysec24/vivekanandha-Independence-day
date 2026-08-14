import React from 'react';
import {
  Calendar,
  CalendarClock,
  Flag,
  Users,
  Music2,
  Music,
} from 'lucide-react';
import { StudentData } from '../types';

interface EventScheduleCardProps {
  studentData?: StudentData | null;
}

export const EventScheduleCard: React.FC<EventScheduleCardProps> = () => {
  const scheduleItems = [
    {
      time: '09:00 AM',
      title: 'Flag Hoisting & National Anthem',
      desc: 'Solemn flag hoisting followed by the National Anthem.',
      icon: Flag,
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/10 border-amber-500/30',
    },
    {
      time: '09:30 AM',
      title: 'March Past & Student Parade',
      desc: 'Students participate in the Independence Day ceremonial parade.',
      icon: Users,
      iconColor: 'text-sky-400',
      iconBg: 'bg-sky-500/10 border-sky-500/30',
    },
    {
      time: '10:00 AM',
      title: 'Patriotic Cultural Programme',
      desc: 'Patriotic speeches, music, dance, and student performances.',
      icon: Music2,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10 border-emerald-500/30',
    },
    {
      time: '11:00 AM',
      title: 'Ending Ceremony & National Anthem',
      desc: 'A proud conclusion to the celebration with the National Anthem.',
      icon: Flag,
      iconColor: 'text-amber-300',
      iconBg: 'bg-amber-400/10 border-amber-400/30',
    },
  ];

  return (
    <section id="event-highlights-section" className="px-4 py-3">
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 sm:p-4.5 backdrop-blur-sm shadow-xl shadow-black/20 text-left">
        {/* Section Header: Clean Lucide Calendar Icon + Heading + Compact Date Badge */}
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2.5 pb-3 border-b border-slate-800/80">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-inner">
              <CalendarClock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-100 tracking-tight leading-snug truncate">
                Event Programme & Schedule
              </h3>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-400 leading-tight truncate">
                Celebrating the spirit of freedom together 🇮🇳
              </p>
            </div>
          </div>

          {/* Compact, clean date badge (Lucide Calendar, single-line, saffron/gold accent) */}
          <div className="self-start xs:self-center shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950 border border-amber-500/40 text-[10px] sm:text-[10.5px] font-bold text-amber-300 shadow-sm whitespace-nowrap">
              <Calendar className="w-3 h-3 text-amber-400 shrink-0" />
              <span>15 AUG 2026</span>
            </div>
          </div>
        </div>

        {/* Schedule List */}
        <div className="mt-3.5 space-y-2.5">
          {scheduleItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800/70 transition-colors hover:border-slate-700/80"
              >
                {/* Standardized Rounded-Square Icon Container */}
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 shadow-inner ${item.iconBg}`}
                >
                  <Icon className={`w-4 h-4 ${item.iconColor}`} />
                </div>

                {/* Content Container with defensive mobile overflow wrapping */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-[13px] font-bold text-slate-100 leading-snug break-words">
                      {item.title}
                    </h4>
                    <span className="text-[10px] sm:text-[10.5px] font-extrabold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20 shrink-0 self-start xs:self-auto whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-[11.5px] text-slate-400 mt-1 leading-relaxed break-words">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
