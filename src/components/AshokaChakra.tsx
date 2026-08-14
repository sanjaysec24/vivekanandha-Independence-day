import React from 'react';

interface AshokaChakraProps {
  size?: number;
  className?: string;
  color?: string;
  animate?: boolean;
}

export const AshokaChakra: React.FC<AshokaChakraProps> = ({
  size = 64,
  className = '',
  color = '#000080',
  animate = true,
}) => {
  // 24 spokes = 360 / 24 = 15 degrees per spoke
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <div
      id="ashoka-chakra-container"
      className={`relative inline-flex items-center justify-center ${animate ? 'animate-spin-slow' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-label="Ashoka Chakra"
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="w-full h-full drop-shadow-sm"
      >
        {/* Outer Ring */}
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={color}
          strokeWidth="3.2"
        />

        {/* Outer Fine Line */}
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="2 1.5"
          opacity="0.6"
        />

        {/* Inner Hub Circle */}
        <circle
          cx="50"
          cy="50"
          r="10"
          fill="none"
          stroke={color}
          strokeWidth="3.2"
        />

        {/* Central Dot */}
        <circle
          cx="50"
          cy="50"
          r="4.5"
          fill={color}
        />

        {/* 24 Spokes */}
        {spokes.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 10 * Math.sin(rad);
          const y1 = 50 - 10 * Math.cos(rad);
          const x2 = 50 + 46 * Math.sin(rad);
          const y2 = 50 - 46 * Math.cos(rad);

          return (
            <g key={angle}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Outer decorative triangle point */}
              <circle
                cx={50 + 42 * Math.sin(rad + (7.5 * Math.PI) / 180)}
                cy={50 - 42 * Math.cos(rad + (7.5 * Math.PI) / 180)}
                r="1.2"
                fill={color}
                opacity="0.8"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
