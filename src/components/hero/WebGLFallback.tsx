export function WebGLFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#05030D] select-none"
      aria-hidden="true"
    >
      {/* Subtle atmospheric radial depth behind the ribbon */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(60% 45% at 18% 22%, rgba(121, 40, 255, 0.22) 0%, transparent 70%), radial-gradient(55% 40% at 84% 74%, rgba(0, 217, 255, 0.18) 0%, transparent 70%), radial-gradient(50% 35% at 50% 94%, rgba(37, 99, 255, 0.2) 0%, transparent 75%)',
        }}
      />

      {/* Lightweight vector silhouette matching the iridescent wrapping ribbon */}
      <svg
        className="absolute inset-0 h-full w-full opacity-90"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="fallbackRibbonMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7928FF" stopOpacity="0.92" />
            <stop offset="34%" stopColor="#A855F7" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#2563FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="fallbackRibbonCore" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#0A061C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7928FF" stopOpacity="0.4" />
          </linearGradient>

          <filter id="fallbackRibbonBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>

        {/* Soft ambient glow halo */}
        <path
          d="M -120 110 C 120 20, 290 120, 230 330 C 170 540, 420 790, 740 770 C 1060 750, 1260 560, 1180 310 C 1110 95, 1340 40, 1580 120"
          stroke="url(#fallbackRibbonMain)"
          strokeWidth="62"
          strokeLinecap="round"
          opacity="0.28"
          filter="url(#fallbackRibbonBlur)"
        />

        {/* Deep obsidian ribbon body */}
        <path
          d="M -120 110 C 120 20, 290 120, 230 330 C 170 540, 420 790, 740 770 C 1060 750, 1260 560, 1180 310 C 1110 95, 1340 40, 1580 120"
          stroke="url(#fallbackRibbonCore)"
          strokeWidth="52"
          strokeLinecap="round"
        />

        {/* Luminous iridescent edge highlight */}
        <path
          d="M -120 110 C 120 20, 290 120, 230 330 C 170 540, 420 790, 740 770 C 1060 750, 1260 560, 1180 310 C 1110 95, 1340 40, 1580 120"
          stroke="url(#fallbackRibbonMain)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Companion fine accent strand */}
        <path
          d="M -90 165 C 145 75, 255 180, 210 375 C 165 565, 445 742, 765 724 C 1045 708, 1210 535, 1225 320 C 1245 65, 1410 155, 1590 420"
          stroke="url(#fallbackRibbonMain)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.52"
        />
      </svg>

      {/* Bottom reflective floor fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background:
            'linear-gradient(to top, #05030D 0%, rgba(5, 3, 13, 0.72) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
