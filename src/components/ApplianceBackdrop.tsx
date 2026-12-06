import React from 'react';

interface ApplianceBackdropProps {
  variant?: 'services' | 'contact';
}

/**
 * Industry-specific architectural technical blueprint & cool-air mist backdrop
 * featuring subtle cooling coils, washing drum geometry, AC airflow, and precision frost marks
 * designed specifically to refract softly behind frosted glass panels.
 */
export const ApplianceBackdrop: React.FC<ApplianceBackdropProps> = ({ variant = 'services' }) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Cool air ambient glow tailored for cooling/appliance service */}
      <div
        className={`absolute h-96 w-96 rounded-full blur-3xl ${
          variant === 'services'
            ? '-left-24 top-10 bg-[#0052CC]/[0.14]'
            : '-left-20 bottom-6 bg-[#0284C7]/[0.15]'
        }`}
      />
      <div
        className={`absolute h-96 w-96 rounded-full blur-3xl ${
          variant === 'services'
            ? '-right-20 bottom-6 bg-[#38BDF8]/[0.18]'
            : '-right-20 top-10 bg-[#0052CC]/[0.14]'
        }`}
      />

      {/* Precision Appliance CAD / Cooling Circuit Architectural Blueprint SVG */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover opacity-[0.65]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="0.65"
              strokeOpacity="0.45"
            />
          </pattern>
          <linearGradient id={`coolPipe-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0052CC" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0052CC" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Subtle technical engineering grid */}
        <rect width="1440" height="760" fill={`url(#grid-${variant})`} />

        {/* Left Architectural Appliance Silhouette: Modern Two-Door Refrigerator & Cooling Coils */}
        <g opacity="0.55" transform={variant === 'services' ? 'translate(40, 90)' : 'translate(50, 140)'}>
          <rect
            x="0"
            y="0"
            width="210"
            height="420"
            rx="24"
            fill="#EFF6FF"
            fillOpacity="0.55"
            stroke="#0052CC"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <line x1="0" y1="150" x2="210" y2="150" stroke="#0052CC" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="180" y1="45" x2="180" y2="115" stroke="#0052CC" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          <line x1="180" y1="185" x2="180" y2="305" stroke="#0052CC" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
          {/* Serpentine cooling condenser coil */}
          <path
            d="M36 44 H140 C152 44 152 68 140 68 H48 C36 68 36 92 48 92 H140 C152 92 152 116 140 116 H36"
            stroke="#38BDF8"
            strokeOpacity="0.6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Subtle frost crystal */}
          <g transform="translate(88, 255)" stroke="#0052CC" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round">
            <line x1="0" y1="-34" x2="0" y2="34" />
            <line x1="-29" y1="-17" x2="29" y2="17" />
            <line x1="29" y1="-17" x2="-29" y2="17" />
            <circle cx="0" cy="0" r="9" fill="#FFFFFF" fillOpacity="0.8" />
          </g>
        </g>

        {/* Right Architectural Appliance Silhouette: Washing Machine Drum & Split AC Airflow */}
        <g opacity="0.55" transform={variant === 'services' ? 'translate(1150, 180)' : 'translate(1140, 120)'}>
          <rect
            x="0"
            y="140"
            width="240"
            height="310"
            rx="24"
            fill="#F0F9FF"
            fillOpacity="0.6"
            stroke="#0284C7"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <line x1="0" y1="205" x2="240" y2="205" stroke="#0284C7" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="42" cy="172" r="9" fill="#0052CC" fillOpacity="0.3" />
          <line x1="70" y1="172" x2="195" y2="172" stroke="#0284C7" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
          {/* Concentric washer drum */}
          <circle cx="120" cy="325" r="78" fill="#FFFFFF" fillOpacity="0.55" stroke="#0052CC" strokeOpacity="0.32" strokeWidth="2.5" />
          <circle cx="120" cy="325" r="56" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="8 6" />
          <path
            d="M78 332 C95 316, 112 316, 122 330 C134 344, 148 342, 162 326"
            stroke="#0052CC"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Top Split AC Unit Outline */}
          <rect
            x="-40"
            y="-40"
            width="280"
            height="86"
            rx="18"
            fill="#EFF6FF"
            fillOpacity="0.65"
            stroke="#0052CC"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <line x1="-10" y1="22" x2="210" y2="22" stroke="#0052CC" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
          {/* Cool air waves flowing down */}
          <path d="M20 62 C12 86, 28 96, 18 118" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M95 62 C87 86, 103 96, 93 118" stroke="#0052CC" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M170 62 C162 86, 178 96, 168 118" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Connecting Cool-Air Flow Line Across Canvas */}
        <path
          d="M250 310 C 520 190, 900 440, 1150 260"
          stroke={`url(#coolPipe-${variant})`}
          strokeWidth="3"
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
