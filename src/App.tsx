/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MainActionCard } from './components/MainActionCard';
import { StudentDetailsForm } from './components/StudentDetailsForm';
import { FreedomPassTicket } from './components/FreedomPassTicket';
import { EventScheduleCard } from './components/EventScheduleCard';
import { Footer } from './components/Footer';
import { CinematicIntro } from './components/CinematicIntro';
import { StudentData } from './types';

// Generates a random 6-digit ticket ID formatted as UTR80-XXXXXX
const generateTicketId = (): string => {
  const randomSixDigits = Math.floor(100000 + Math.random() * 900000);
  return `UTR80-${randomSixDigits}`;
};

export default function App() {
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Show intro only once per browser session
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('vsn_freedom_intro_shown');
    } catch {
      return true;
    }
  });

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem('vsn_freedom_intro_shown', 'true');
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, []);

  const handleScrollToForm = useCallback(() => {
    const targetElement = document.getElementById('student-form-section');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollToTicket = useCallback(() => {
    const targetElement = document.getElementById('ticket-preview-section');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleFormSubmit = useCallback((data: StudentData) => {
    setIsGenerating(true);

    setTimeout(() => {
      setStudentData((prev) => {
        // If editing an existing ticket, preserve the same ticketId; otherwise generate a new one
        const ticketId = prev?.ticketId || generateTicketId();
        return {
          ...data,
          ticketId,
        };
      });
      setIsGenerating(false);

      setTimeout(() => {
        handleScrollToTicket();
      }, 100);
    }, 450);
  }, [handleScrollToTicket]);

  const handleCreateAnotherTicket = useCallback(() => {
    setStudentData(null);
    setTimeout(() => {
      handleScrollToForm();
    }, 80);
  }, [handleScrollToForm]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden">
      {/* Cinematic Intro Animation Overlay */}
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro onComplete={handleCompleteIntro} />
        )}
      </AnimatePresence>

      {/* Centered Mobile-First Main Frame */}
      <motion.div
        initial={showIntro ? { opacity: 0.8, filter: 'blur(8px)', scale: 0.99 } : { opacity: 1, filter: 'blur(0px)', scale: 1 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full max-w-md mx-auto min-h-screen flex flex-col shadow-2xl bg-slate-950 border-x border-slate-800/40 relative"
      >
        {/* Sticky School Topbar Header */}
        <Header />

        {/* Main Content Area */}
        <main className="flex-1 pb-6 space-y-2">
          {/* Hero Section */}
          <HeroSection />

          {/* Main Action Card */}
          <MainActionCard onScrollToForm={handleScrollToForm} />

          {/* Student Details Form */}
          <StudentDetailsForm
            initialData={studentData}
            onSubmit={handleFormSubmit}
            isGenerating={isGenerating}
          />

          {/* Freedom Pass Digital Ticket */}
          <FreedomPassTicket
            studentData={studentData}
            onEditDetails={handleScrollToForm}
            onCreateAnother={handleCreateAnotherTicket}
          />

          {/* Event Highlights & Programme Schedule */}
          <EventScheduleCard />
        </main>

        {/* Footer */}
        <Footer />
      </motion.div>
    </div>
  );
}
