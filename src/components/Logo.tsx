import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const textPrimary = variant === 'dark' ? 'text-[#0A0A0A]' : 'text-white';
  const textSecondary = variant === 'dark' ? 'text-[#64748B]' : 'text-[#9CA3AF]';
  const strokePrimary = variant === 'dark' ? '#0A0A0A' : '#FFFFFF';
  const accentBlue = variant === 'dark' ? '#0052CC' : '#3B82F6';

  return (
    <div className={`inline-flex shrink-0 items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Refined rounded geometric cooling crystal emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-9.5 sm:w-9.5"
      >
        <rect
          x="1"
          y="1"
          width="36"
          height="36"
          rx="10"
          fill={variant === 'dark' ? '#F8FAFC' : '#171717'}
          stroke={variant === 'dark' ? '#E2E8F0' : '#262626'}
          strokeWidth="1.5"
        />
        <line x1="19" y1="8.5" x2="19" y2="29.5" stroke={accentBlue} strokeWidth="2" strokeLinecap="round" />
        <line x1="9.9" y1="13.75" x2="28.1" y2="24.25" stroke={strokePrimary} strokeWidth="1.75" strokeLinecap="round" />
        <line x1="28.1" y1="13.75" x2="9.9" y2="24.25" stroke={strokePrimary} strokeWidth="1.75" strokeLinecap="round" />
        <circle
          cx="19"
          cy="19"
          r="4.2"
          fill={variant === 'dark' ? '#FFFFFF' : '#0A0A0A'}
          stroke={accentBlue}
          strokeWidth="1.8"
        />
        <circle cx="19" cy="19" r="1.5" fill={accentBlue} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[13.5px] font-extrabold tracking-tight sm:text-[17px] ${textPrimary}`}
        >
          YILMAZ <span className="text-[#0052CC]">SOĞUTMA</span>
        </span>
        <span
          className={`mt-0.5 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.1em] sm:mt-1 sm:text-[10px] sm:tracking-[0.14em] ${textSecondary}`}
        >
          Teknik Servis Merkezi
        </span>
      </div>
    </div>
  );
};
