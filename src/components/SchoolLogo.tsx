import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: number | string;
  showGlow?: boolean;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  className = 'w-8 h-8',
  size,
  showGlow = true,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full select-none ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Subtle background glow for dark navy theme */}
      {showGlow && (
        <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-[3px] pointer-events-none -z-10" />
      )}
      <img
        src="/school-logo.svg"
        alt="Vivekanandha Academy Official Logo"
        className="w-full h-full object-contain rounded-full drop-shadow-sm transition-transform duration-200"
        referrerPolicy="no-referrer"
        loading="eager"
      />
    </div>
  );
};
