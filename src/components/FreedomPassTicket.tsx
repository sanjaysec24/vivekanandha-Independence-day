import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  MapPin,
  Edit3,
  PlusCircle,
  AlertTriangle,
  X,
  Download,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { StudentData } from '../types';
import { AshokaChakra } from './AshokaChakra';
import { TicketQRCode } from './TicketQRCode';

interface FreedomPassTicketProps {
  studentData: StudentData | null;
  onEditDetails: () => void;
  onCreateAnother: () => void;
}

export const FreedomPassTicket: React.FC<FreedomPassTicketProps> = ({
  studentData,
  onEditDetails,
  onCreateAnother,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'preparing' | 'success' | 'error'>('idle');
  const [downloadError, setDownloadError] = useState<string>('');
  const [hasDownloaded, setHasDownloaded] = useState<boolean>(false);

  const ticketRef = useRef<HTMLDivElement>(null);

  // Dynamic font sizing for student name to handle short and long names gracefully without overflowing
  const getNameTypographyClass = (name: string) => {
    const len = name.length;
    if (len <= 12) {
      return 'text-2xl sm:text-3xl tracking-tight';
    } else if (len <= 20) {
      return 'text-lg sm:text-2xl tracking-normal';
    } else {
      return 'text-base sm:text-lg tracking-tight leading-snug';
    }
  };

  const handleConfirmReset = () => {
    setHasDownloaded(false);
    setShowConfirmModal(false);
    onCreateAnother();
  };

  // Sanitize student name for safe filename across Android, iOS, Windows, Mac
  const sanitizeFilenamePart = (text: string): string => {
    return text
      .trim()
      .replace(/[^a-zA-Z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toUpperCase();
  };

  // High-Quality PNG Download Function
  const handleDownloadTicket = async () => {
    if (!ticketRef.current || !studentData || downloadStatus === 'preparing') return;

    setDownloadStatus('preparing');
    setDownloadError('');

    try {
      // Small pause to allow font rendering and QR code DOM stabilization
      await new Promise((resolve) => setTimeout(resolve, 250));

      const safeStudentName = sanitizeFilenamePart(studentData.name) || 'STUDENT';
      const safeTicketId = sanitizeFilenamePart(studentData.ticketId || 'PASS');
      const filename = `Vivekanandha-Freedom-Pass-${safeStudentName}-${safeTicketId}.png`;

      // Capture only the ticket container at 2.5x pixel ratio for sharp print & WhatsApp sharing
      const dataUrl = await toPng(ticketRef.current, {
        pixelRatio: 2.5,
        cacheBust: true,
        skipFonts: true,
        backgroundColor: '#081020',
        filter: (node: HTMLElement) => {
          // Never include outer interactive overlays if any
          return !node.classList?.contains('exclude-from-export');
        },
      });

      // Trigger automatic direct download on mobile and desktop
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadStatus('success');
      setHasDownloaded(true);
      setTimeout(() => {
        setDownloadStatus('idle');
      }, 4000);
    } catch (err) {
      console.error('Error capturing Freedom Pass image:', err);
      setDownloadStatus('error');
      setDownloadError('Could not generate image. Please tap Try Again.');
    }
  };

  return (
    <section
      id="ticket-preview-section"
      className="px-3.5 sm:px-4 py-4 scroll-mt-20 relative"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">🇮🇳</span>
          <h3 className="text-sm sm:text-base font-bold text-slate-100 tracking-tight">
            Official Digital Freedom Pass
          </h3>
        </div>
        {studentData && (
          <button
            type="button"
            onClick={onEditDetails}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 transition-all cursor-pointer active:scale-95 shadow-sm"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        )}
      </div>

      {studentData ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative w-full max-w-sm mx-auto"
        >
          {/* ================= OUTSIDE TICKET CONTAINER (Captured for PNG) ================= */}
          <div
            ref={ticketRef}
            id="freedom-pass-card"
            className="relative overflow-hidden rounded-3xl bg-[#081020] border-2 border-amber-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.85)] text-slate-100"
          >
            {/* Top Tricolor Accent Bar */}
            <div className="h-2 w-full grid grid-cols-3">
              <div className="bg-[#FF9933]"></div>
              <div className="bg-white"></div>
              <div className="bg-[#138808]"></div>
            </div>

            {/* Background Decorative Ambient Tricolor Shapes */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF9933]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 left-0 w-44 h-44 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-24 right-0 w-52 h-52 bg-[#138808]/15 rounded-full blur-3xl pointer-events-none" />

            {/* Subtle Ashoka Chakra Watermark in Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none">
              <AshokaChakra size={320} color="#38bdf8" />
            </div>

            {/* ================= 1. TOP SCHOOL BRANDING (Highest Priority) ================= */}
            <div className="relative z-10 pt-5 px-4 sm:px-5 pb-3 text-center border-b border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-transparent">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-semibold text-slate-400 mb-2">
                <span>ESTD. 2009</span>
                <span>•</span>
                <span className="text-amber-400 font-bold">OFFICIAL CELEBRATION PASS</span>
              </div>

              {/* Main Prominent School Name */}
              <h1 className="text-xl sm:text-2xl font-black tracking-wider text-slate-100 uppercase font-heading drop-shadow-md leading-tight">
                VIVEKANANDHA SCHOOL – UTR
              </h1>

              {/* Event Year & Date Subtitle */}
              <div className="mt-1 text-xs font-bold text-amber-400 tracking-wide flex items-center justify-center gap-1.5">
                <span>80th Independence Day Celebration 2026</span>
                <span>🇮🇳</span>
              </div>

              <div className="mt-1 text-[11px] font-extrabold tracking-widest text-slate-300 uppercase">
                15 AUGUST 2026
              </div>
            </div>

            {/* ================= PATRIOTIC RIBBON & GREETING ================= */}
            <div className="relative z-10 pt-3 pb-1 px-4 sm:px-5 text-center">
              {/* Flowing Tricolor Ribbon Graphic */}
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="h-[2px] w-8 sm:w-10 bg-gradient-to-r from-transparent to-[#FF9933]" />
                <AshokaChakra size={18} color="#38bdf8" />
                <div className="h-[2px] w-8 sm:w-10 bg-gradient-to-l from-transparent to-[#138808]" />
              </div>

              {/* Main Heading: HAPPY INDEPENDENCE DAY */}
              <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-emerald-400 uppercase font-heading drop-shadow">
                HAPPY INDEPENDENCE DAY 🇮🇳
              </h2>

              <p className="text-[11px] font-bold text-slate-300 mt-0.5 tracking-wide">
                Celebrating 80 Years of Freedom
              </p>
            </div>

            {/* ================= 2. STUDENT PHOTO & 3. STUDENT NAME (Second & Third Priority) ================= */}
            <div className="relative z-10 py-2.5 px-4 sm:px-5 text-center flex flex-col items-center">
              {/* Student Photo Frame - Crisp Aspect Ratio & Tricolor Border */}
              <div className="relative my-2">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl p-1 bg-gradient-to-tr from-[#FF9933] via-white to-[#138808] shadow-[0_0_20px_rgba(255,153,51,0.25)]">
                  <div className="w-full h-full rounded-[22px] overflow-hidden bg-slate-950 border border-slate-900 flex items-center justify-center">
                    <img
                      src={studentData.photoUrl}
                      alt={studentData.name}
                      crossOrigin="anonymous"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Verified Indian Flag Badge */}
                <div className="absolute -bottom-1.5 -right-1.5 bg-slate-900 border-2 border-amber-400 rounded-full p-1.5 shadow-lg flex items-center justify-center">
                  <span className="text-xs leading-none">🇮🇳</span>
                </div>
              </div>

              {/* Student Name in Large, Bold Dynamic Typography */}
              <div className="w-full max-w-[280px] sm:max-w-[320px] mx-auto mt-2 px-1">
                <h3
                  className={`font-black text-white uppercase font-heading break-words drop-shadow-md leading-tight ${getNameTypographyClass(
                    studentData.name
                  )}`}
                >
                  {studentData.name.toUpperCase()}
                </h3>
              </div>

              {/* Class Selection Pill */}
              <div className="mt-2">
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-sky-500/20 to-emerald-500/20 border border-amber-400/60 text-xs sm:text-sm font-extrabold tracking-widest text-amber-300 uppercase shadow-inner">
                  {studentData.className.toUpperCase()}
                </span>
              </div>

              {/* Personalized Welcome Line */}
              <p className="text-[11px] font-semibold text-slate-300/90 mt-2 max-w-[270px] leading-snug flex items-center justify-center gap-1">
                <span>Proudly celebrating freedom with</span>
                <span className="text-amber-300 font-bold">{studentData.name}</span>
                <span>🇮🇳</span>
              </p>
            </div>

            {/* ================= EVENT INFORMATION ================= */}
            <div className="relative z-10 mx-4 sm:mx-5 my-2 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-left space-y-1.5">
              <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="font-semibold text-slate-200">15 August 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="font-semibold text-slate-200">Independence Day Celebration (08:00 AM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-slate-200">Vivekanandha School – UTR</span>
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-800/80 text-center">
                <p className="text-[10px] font-medium text-slate-400 italic">
                  “Let us honor the past, celebrate the present, and inspire the future.”
                </p>
              </div>
            </div>

            {/* ================= PERFORATED SEPARATION LINE ================= */}
            <div className="relative my-2.5 flex items-center justify-between">
              {/* Left Notch */}
              <div className="w-4 h-7 bg-slate-950 border-r-2 border-amber-500/40 rounded-r-full -ml-[2px]" />

              {/* Perforated Dotted Line */}
              <div className="flex-1 border-b-2 border-dashed border-slate-700/80 mx-2" />

              {/* Center Stub Badge */}
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 bg-[#081020] px-2 py-0.5 border border-slate-800 rounded-md">
                TICKET STUB
              </span>

              <div className="flex-1 border-b-2 border-dashed border-slate-700/80 mx-2" />

              {/* Right Notch */}
              <div className="w-4 h-7 bg-slate-950 border-l-2 border-amber-500/40 rounded-l-full -mr-[2px]" />
            </div>

            {/* ================= FREEDOM PASS DIGITAL ADMISSION STUB ================= */}
            <div className="relative z-10 px-4 sm:px-5 pb-4 pt-1">
              <div className="bg-slate-950/90 p-3 rounded-2xl border border-amber-500/30 shadow-inner">
                {/* Stub Top Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">🎟️</span>
                    <div>
                      <span className="text-xs font-black tracking-wider text-amber-400 uppercase block leading-none">
                        FREEDOM PASS
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        DIGITAL ADMISSION
                      </span>
                    </div>
                  </div>

                  {/* Admit One Badge */}
                  <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-700/60 text-[9px] sm:text-[10px] font-extrabold text-emerald-300 tracking-wider">
                    ADMIT ONE
                  </span>
                </div>

                {/* Stub Details & Real QR Code */}
                <div className="flex items-center justify-between gap-2.5">
                  {/* Left Column: Unique Ticket ID & Status */}
                  <div className="flex-1 space-y-1.5 text-left min-w-0">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-0.5">
                        TICKET ID
                      </span>
                      <div className="font-mono font-bold text-xs sm:text-sm tracking-wider text-amber-300 bg-slate-900 px-2 py-1 rounded-lg border border-amber-500/30 inline-block shadow-sm">
                        {studentData.ticketId || 'UTR80-PENDING'}
                      </div>
                    </div>

                    {/* Status Badge: VALID FOR ENTRY */}
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-0.5">
                        ENTRY STATUS
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-[9px] sm:text-[10px] font-extrabold text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>VALID FOR ENTRY 🇮🇳</span>
                      </div>
                    </div>

                    {/* Student Name Confirmation */}
                    <div className="text-[10px] text-slate-400 font-medium truncate">
                      Student: <span className="text-slate-200 font-semibold">{studentData.name}</span>
                    </div>
                  </div>

                  {/* Right Column: High-DPI Scannable QR Code */}
                  <div className="shrink-0">
                    <TicketQRCode
                      studentName={studentData.name}
                      className={studentData.className}
                      ticketId={studentData.ticketId || 'UTR80-000000'}
                      size={94}
                    />
                  </div>
                </div>

                {/* Verification Bar */}
                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-400 font-medium">
                  <span>Authorized by Vivekanandha School</span>
                  <span className="text-emerald-400 font-semibold">● Verified Pass</span>
                </div>
              </div>

              {/* Micro Disclaimer */}
              <div className="mt-2 text-center">
                <span className="text-[9px] text-slate-500 font-medium">
                  Official Entry Pass • Vivekanandha Educational Trust
                </span>
              </div>
            </div>

            {/* Bottom Tricolor Accent Bar */}
            <div className="h-1.5 w-full grid grid-cols-3">
              <div className="bg-[#FF9933]"></div>
              <div className="bg-white"></div>
              <div className="bg-[#138808]"></div>
            </div>
          </div>

          {/* ================= ACTION AREA BELOW TICKET ================= */}
          <div className="mt-5 space-y-3">
            {/* Primary Action: Download Freedom Pass PNG */}
            <div className="space-y-1.5">
              <motion.button
                type="button"
                id="download-freedom-pass-btn"
                disabled={downloadStatus === 'preparing'}
                whileHover={{ scale: downloadStatus === 'preparing' ? 1 : 1.01 }}
                whileTap={{ scale: downloadStatus === 'preparing' ? 1 : 0.98 }}
                onClick={handleDownloadTicket}
                className="w-full min-h-[54px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:via-orange-400 hover:to-amber-500 text-slate-950 font-black text-sm sm:text-base tracking-wide flex items-center justify-center gap-2.5 shadow-xl shadow-orange-950/60 border border-amber-300/40 transition-all cursor-pointer disabled:opacity-80 active:scale-[0.98]"
              >
                {downloadStatus === 'preparing' ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin text-slate-950" />
                    <span>✨ Preparing Your Freedom Pass...</span>
                  </>
                ) : downloadStatus === 'success' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-slate-950" />
                    <span>🎉 Freedom Pass Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 text-slate-950 stroke-[2.5]" />
                    <span>📥 Download Freedom Pass</span>
                  </>
                )}
              </motion.button>

              {/* Helper Caption */}
              <p className="text-[11px] text-center text-slate-400 font-medium px-2 leading-relaxed">
                Save your child's Freedom Pass and bring it to the celebration 🇮🇳
              </p>
            </div>

            {/* Inline Error Notice with Retry Option */}
            {downloadStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{downloadError}</span>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadTicket}
                  className="px-2.5 py-1 rounded-lg bg-rose-900/80 hover:bg-rose-800 text-white text-[11px] font-bold cursor-pointer transition-all"
                >
                  Try Again
                </button>
              </motion.div>
            )}

            {/* Secondary Controls: Edit Details & Create Another Ticket */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {/* Edit Details */}
              <motion.button
                type="button"
                id="edit-details-bottom-btn"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={onEditDetails}
                className="min-h-[46px] py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                <span>✏️ Edit Details</span>
              </motion.button>

              {/* Create Another Ticket */}
              <motion.button
                type="button"
                id="create-another-ticket-btn"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowConfirmModal(true)}
                className="min-h-[46px] py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
                <span>➕ New Ticket</span>
              </motion.button>
            </div>

            {/* ================= THANK YOU & CREDITS CARD (Appears only after download) ================= */}
            <AnimatePresence>
              {hasDownloaded && (
                <motion.div
                  id="credits-thank-you-card"
                  initial={{ opacity: 0, y: 15, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="mt-4 relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-950/95 border border-amber-500/40 p-4 sm:p-5 shadow-2xl text-center"
                >
                  {/* Top Tricolor Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

                  {/* Decorative Header Spark & Flag */}
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-lg">🎉</span>
                    <div className="w-8 h-[1.5px] bg-gradient-to-r from-transparent to-[#FF9933]" />
                    <AshokaChakra size={16} color="#38bdf8" />
                    <div className="w-8 h-[1.5px] bg-gradient-to-l from-transparent to-[#138808]" />
                    <span className="text-lg">🇮🇳</span>
                  </div>

                  {/* Success Heading */}
                  <h3 className="text-base sm:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-emerald-300 uppercase tracking-tight">
                    Freedom Pass Downloaded Successfully!
                  </h3>

                  {/* Mentorship & Student Credits Message */}
                  <p className="text-xs sm:text-sm text-slate-200 mt-2.5 leading-relaxed font-medium">
                    This website was proudly built by the talented students of{' '}
                    <span className="text-amber-400 font-extrabold">Class 5 &amp; Class 6</span>, under the mentorship of{' '}
                    <span className="text-sky-300 font-extrabold">Sanjay Kumar</span>.
                  </p>

                  {/* Subtle School & Badge Footer */}
                  <div className="mt-3.5 pt-2.5 border-t border-slate-800/80 flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-semibold text-slate-400">
                    <span className="text-amber-400 font-bold">VIVEKANANDHA SCHOOL – UTR</span>
                    <span>•</span>
                    <span>80th Independence Day 2026 🇮🇳</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : (
        /* Empty State / Prompt before Form Submission */
        <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/40 p-6 text-center backdrop-blur-sm">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl mx-auto mb-3 shadow-inner">
            🎟️
          </div>
          <h4 className="text-sm font-bold text-slate-200 mb-1">
            Personalized Freedom Pass Preview
          </h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
            Fill in your child's photo, name, and class in the form above and tap{' '}
            <strong className="text-amber-300">“Generate My Freedom Pass 🇮🇳”</strong> to generate their official celebratory ticket.
          </p>
        </div>
      )}

      {/* Clean Confirmation Modal for "Create Another Ticket" */}
      <AnimatePresence>
        {showConfirmModal && studentData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-sm rounded-3xl bg-slate-900 border border-amber-500/40 p-5 shadow-2xl text-slate-100"
            >
              {/* Close Icon */}
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Icon */}
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>

              {/* Title & Description */}
              <h3 className="text-base font-bold text-center text-slate-100 mb-1">
                Create Another Freedom Pass?
              </h3>
              <p className="text-xs text-slate-300 text-center leading-relaxed mb-4">
                This will reset the form details for{' '}
                <strong className="text-amber-300">{studentData.name}</strong>{' '}
                (ID: <span className="font-mono text-slate-200">{studentData.ticketId}</span>) so you can create a fresh pass with a new unique Ticket ID for another student.
              </p>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-orange-950/50 cursor-pointer transition-all active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Yes, Create New Ticket</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="w-full min-h-[40px] py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-all"
                >
                  Cancel & Keep Current Ticket
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
