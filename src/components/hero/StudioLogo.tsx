import React, { useId } from 'react';
import { STUDIO_BRAND } from '../../constants/hero';

interface StudioLogoProps {
  className?: string;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `galvin-g-outer-${uid}`;
  const innerGradId = `galvin-g-inner-${uid}`;
  const glowId = `galvin-g-glow-${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(121,40,255,0.45)] transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id={outerGradId} x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="32%" stopColor="#7928FF" />
            <stop offset="68%" stopColor="#2563FF" />
            <stop offset="100%" stopColor="#00D9FF" />
          </linearGradient>
          <linearGradient id={innerGradId} x1="12" y1="18" x2="34" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7928FF" />
            <stop offset="55%" stopColor="#2563FF" />
            <stop offset="100%" stopColor="#00D9FF" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7928FF" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#2563FF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#05030D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle luminous backing halo */}
        <circle cx="20" cy="20" r="18" fill={`url(#${glowId})`} />

        {/* Stylized ribbon-inspired "G" outer arc */}
        <path
          d="M29.8 11.4C27.2 8.9 23.7 7.5 19.9 7.5C12.3 7.5 6.5 13.1 6.5 20C6.5 26.9 12.3 32.5 19.9 32.5C27.2 32.5 32.8 27.6 33.4 20.5L20.5 20.5"
          stroke={`url(#${outerGradId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Secondary iridescent crossbar / inner ribbon twist */}
        <path
          d="M19.8 20.5H33.2C33.1 24.4 30.9 28.4 26.9 30.5"
          stroke={`url(#${innerGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Crisp specular highlight ridge along the upper-left curve */}
        <path
          d="M11.6 13.6C13.7 11.2 16.7 9.8 19.9 9.8C22.4 9.8 24.8 10.6 26.7 12"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Tiny cyan terminal accent dot */}
        <circle cx="33.2" cy="20.5" r="1.4" fill="#00D9FF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="font-semibold tracking-[-0.02em] text-white text-[15px] sm:text-[16px]"
          style={{ fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif" }}
        >
          {STUDIO_BRAND.name}
        </span>
        <span
          className="mt-0.5 text-[11px] font-medium tracking-[0.04em] text-[#B8B8C7] sm:text-[11.5px]"
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          {STUDIO_BRAND.subtitle}
        </span>
      </span>
    </span>
  );
};

export default StudioLogo;
