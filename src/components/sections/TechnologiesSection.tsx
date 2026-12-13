import { useRef } from 'react';
import { TECH_GROUPS, type TechItem } from '../../constants/sections';
import { SectionHeader } from './SectionHeader';
import { useSectionMotion } from './useSectionMotion';

function TechIcon({ item }: { item: TechItem }) {
  const stroke = item.accent;

  switch (item.name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M5 3.5h14l-1.3 14L12 20.5l-5.7-3L5 3.5Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.5 8h7l-.3 2.5H9.2l.3 2.7H14l-.3 2.3-1.7.6-1.7-.6" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M5 3.5h14l-1.3 14L12 20.5l-5.7-3L5 3.5Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.5 8h7l-.5 4.2H10l.2 2.4 1.8.6 1.8-.6.2-1.2" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.5" />
          <path d="M11 10v5.1a1.6 1.6 0 0 1-1.6 1.6H8.8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.4 11.2c-.3-.7-.9-1.1-1.7-1.1-1 0-1.6.6-1.6 1.4 0 .9.7 1.2 1.7 1.6 1 .4 1.7.8 1.7 1.8 0 1-.8 1.7-1.9 1.7-.9 0-1.6-.4-1.9-1.2" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.5" />
          <path d="M7.5 10.2h4.2M9.6 10.2v6.3" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.5 11.2c-.3-.6-.9-1-1.6-1-.9 0-1.5.5-1.5 1.3 0 .8.6 1.1 1.6 1.5s1.6.8 1.6 1.7c0 1-.8 1.7-1.8 1.7-.8 0-1.5-.4-1.8-1.1" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.75" fill={stroke} />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke={stroke} strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke={stroke} strokeWidth="1.35" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke={stroke} strokeWidth="1.35" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" stroke={stroke} strokeWidth="1.5" />
          <path d="M9 15.5V8.5l7.2 9.4M15 8.5v4.3" stroke={stroke} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 7c-2.4 0-3.9 1.2-4.5 3.6.9-1.2 1.95-1.65 3.15-1.35.68.17 1.17.67 1.71 1.22.88.9 1.9 1.93 4.14 1.93 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.68-.17-1.17-.67-1.71-1.22C15.26 8.03 14.24 7 12 7Z" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 12.6C5.1 12.6 3.6 13.8 3 16.2c.9-1.2 1.95-1.65 3.15-1.35.68.17 1.17.67 1.71 1.22.88.9 1.9 1.93 4.14 1.93 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.68-.17-1.17-.67-1.71-1.22-.88-.9-1.9-1.93-4.14-1.93Z" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Three.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 3.8 19.2 8v8L12 20.2 4.8 16V8L12 3.8Z" stroke={stroke} strokeWidth="1.45" strokeLinejoin="round" />
          <path d="M12 12 19.2 8M12 12v8.2M12 12 4.8 8" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" opacity="0.85" />
        </svg>
      );
    case 'React Three Fiber':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" stroke={stroke} strokeWidth="1.4" />
          <path d="M12 4.2 18.8 16H5.2L12 4.2Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12 19.8 5.2 8h13.6L12 19.8Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" opacity="0.6" />
        </svg>
      );
    case 'GSAP':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4.5 16.5C7 16.5 8 7.5 11.5 7.5s3.5 9 8 9" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="4.5" cy="16.5" r="1.4" fill={stroke} />
          <circle cx="19.5" cy="16.5" r="1.4" fill={stroke} />
          <path d="M4.5 19.5h15" stroke={stroke} strokeWidth="1" strokeDasharray="2 2.5" opacity="0.5" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M9.5 18.5c-3.5 1.1-3.5-1.8-4.9-2.2m9.8 4.4v-2.7c0-.8-.2-1.4-.7-1.9 2.2-.2 4.5-1.1 4.5-4.9 0-1.1-.4-2-1-2.7.1-.3.4-1.3-.1-2.7 0 0-.8-.3-2.7 1a9.3 9.3 0 0 0-4.9 0C7.6 5.5 6.8 5.8 6.8 5.8c-.5 1.4-.2 2.4-.1 2.7-.6.7-1 1.6-1 2.7 0 3.8 2.3 4.7 4.5 4.9-.3.3-.6.8-.7 1.4-.6.3-2.2.8-3.1-.9 0 0-.6-1-1.6-1.1" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 5 20.5 19h-17L12 5Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 9.2 16.8 17H7.2L12 9.2Z" stroke={stroke} strokeWidth="1.1" strokeLinejoin="round" opacity="0.45" />
        </svg>
      );
    default:
      return (
        <span
          className="font-display text-xs font-semibold tracking-wider"
          style={{ color: stroke }}
          aria-hidden="true"
        >
          {item.monogram}
        </span>
      );
  }
}

export default function TechnologiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    selector: '[data-reveal]',
    y: 20,
    stagger: 0.055,
    duration: 0.65,
    start: 'top 82%',
  });

  return (
    <section
      id="technologies"
      ref={sectionRef}
      aria-labelledby="technologies-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#05030D] py-24 sm:py-32"
    >
      {/* Subtle architectural background grid & ambient bloom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage:
              'radial-gradient(ellipse 75% 60% at 50% 45%, #000 10%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 60% at 50% 45%, #000 10%, transparent 80%)',
          }}
        />
        <div
          className="absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-[0.14] blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, #7928FF 0%, #2563FF 45%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          headingId="technologies-heading"
          eyebrow="POWERED BY TECHNOLOGY"
          title="Modern Tools."
          accentLine="Extraordinary Experiences."
          description="A focused, modern stack chosen for expressive 3D craft, smooth motion, clean maintainability, and fast production delivery."
        />

        {/* Grouped Interactive Ecosystem */}
        <div className="mt-16 space-y-12">
          {TECH_GROUPS.map((group, groupIndex) => (
            <div
              key={group.id}
              data-reveal={`group-${group.id}`}
              className="relative grid gap-6 border-t border-white/[0.08] pt-8 lg:grid-cols-12 lg:gap-10 lg:pt-10"
            >
              {/* Connecting accent node along top border */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[-3px] h-[5px] w-16 rounded-full bg-gradient-to-r from-[#7928FF] via-[#2563FF] to-[#00D9FF] opacity-80"
              />

              {/* Group metadata column */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#A855F7]/80">
                    0{groupIndex + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#B8B8C7]">
                  {group.description}
                </p>
              </div>

              {/* Glass tiles grid */}
              <ul
                className={`grid gap-3.5 sm:grid-cols-2 lg:col-span-8 ${
                  group.items.length === 2 ? 'xl:grid-cols-2' : 'xl:grid-cols-3'
                }`}
              >
                {group.items.map((item) => (
                  <li key={item.name} data-reveal="tile">
                    <div
                      className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.10] bg-[#100D1D]/70 p-4 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.22] hover:bg-[#151128]/80"
                    >
                      {/* Subtle purple -> cyan edge illumination on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A855F7] to-[#00D9FF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
                        style={{ backgroundColor: item.accent }}
                      />

                      {/* Icon / monogram badge */}
                      <div
                        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.10] bg-[#080513]/80 transition-transform duration-300 group-hover:scale-105"
                        style={{
                          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08)`,
                        }}
                      >
                        <TechIcon item={item} />
                      </div>

                      {/* Name & role */}
                      <div className="min-w-0">
                        <p className="truncate font-display text-[15px] font-semibold tracking-tight text-white">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#B8B8C7]/90">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
