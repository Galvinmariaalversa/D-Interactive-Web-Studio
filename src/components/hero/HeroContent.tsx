import React from 'react';
import { ArrowRight, Box, Layers, MonitorSmartphone, Play, Zap } from 'lucide-react';
import { CAPABILITY_HIGHLIGHTS, HERO_CONTENT } from '../../constants/hero';

const HIGHLIGHT_ICONS = [Layers, MonitorSmartphone, Zap] as const;

interface HeroContentProps {
  parallaxRef?: React.RefObject<HTMLDivElement | null>;
}

export const HeroContent: React.FC<HeroContentProps> = ({ parallaxRef }) => {
  return (
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-20 pt-28 text-center sm:px-8 sm:pb-24 sm:pt-32 lg:px-12 lg:pb-24 lg:pt-28">
      <div
        ref={parallaxRef}
        className="mx-auto flex w-full max-w-[960px] flex-col items-center will-change-transform"
      >
        {/* Eyebrow Pill */}
        <div
          data-hero-item="eyebrow"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[rgba(10,8,22,0.62)] px-4 py-1.5 text-[12.5px] font-medium tracking-[0.02em] text-[#E4E4F0] backdrop-blur-md shadow-[0_6px_28px_rgba(5,3,13,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:mb-5 sm:px-4.5 sm:py-2 sm:text-[13px]"
        >
          <Box
            className="h-3.5 w-3.5 shrink-0 text-[#C084FC] drop-shadow-[0_0_8px_rgba(192,132,252,0.75)]"
            aria-hidden="true"
          />
          <span>{HERO_CONTENT.eyebrow}</span>
        </div>

        {/* Main Semantic Headline */}
        <h1
          className="text-balance font-bold tracking-[-0.032em] text-white"
          style={{
            fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
            fontSize: 'clamp(2.25rem, 6.2vw, 5.4rem)',
            lineHeight: 1.06,
          }}
        >
          <span
            data-hero-item="headline-1"
            className="block drop-shadow-[0_6px_28px_rgba(5,3,13,0.65)]"
          >
            {HERO_CONTENT.headlineLine1}
          </span>
          <span
            data-hero-item="headline-2"
            className="mt-0.5 block pb-1"
          >
            <span className="text-white drop-shadow-[0_6px_28px_rgba(5,3,13,0.65)]">
              {HERO_CONTENT.headlineLine2Prefix}
            </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(95deg, #A855F7 0%, #60A5FA 52%, #22D3EE 100%)',
                filter: 'drop-shadow(0 8px 34px rgba(121, 40, 255, 0.3))',
              }}
            >
              {HERO_CONTENT.headlineLine2Gradient}
            </span>
          </span>
        </h1>

        {/* Supporting Description */}
        <p
          data-hero-item="description"
          className="mt-4 max-w-[42rem] text-pretty text-[15.5px] leading-[1.6] text-[#B8B8C7] sm:mt-5 sm:text-[17px] md:text-[18px] lg:text-[19px]"
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          {HERO_CONTENT.description}
        </p>

        {/* CTA Row */}
        <div
          data-hero-item="ctas"
          className="mt-6 flex w-full flex-col items-center justify-center gap-3.5 sm:mt-7 sm:w-auto sm:flex-row sm:gap-4"
        >
          {/* Primary CTA — luminous violet/pink-to-cyan gradient with high-contrast #05030D label */}
          <a
            href={HERO_CONTENT.primaryCta.href}
            className="group relative inline-flex min-h-[50px] w-full max-w-[280px] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold text-[#05030D] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D] sm:w-auto sm:max-w-none sm:px-8 sm:text-[15.5px]"
            style={{
              background:
                'linear-gradient(95deg, #F0ABFC 0%, #C084FC 28%, #818CF8 60%, #22D3EE 100%)',
              boxShadow:
                '0 0 34px rgba(192, 132, 252, 0.42), 0 0 24px rgba(34, 211, 238, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
            }}
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          {/* Secondary CTA — glass pill */}
          <a
            href={HERO_CONTENT.secondaryCta.href}
            className="group inline-flex min-h-[50px] w-full max-w-[280px] items-center justify-center gap-2.5 rounded-full border border-white/[0.2] bg-[rgba(10,8,22,0.62)] px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22D3EE]/55 hover:bg-[rgba(20,16,42,0.78)] hover:shadow-[0_0_26px_rgba(37,99,255,0.28)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D] sm:w-auto sm:max-w-none sm:px-8 sm:text-[15.5px]"
          >
            <Play
              className="h-3.5 w-3.5 fill-white/85 text-white transition-transform duration-300 group-hover:scale-110 group-hover:text-[#22D3EE] group-hover:fill-[#22D3EE]"
              aria-hidden="true"
            />
            <span>{HERO_CONTENT.secondaryCta.label}</span>
          </a>
        </div>

        {/* Capability Highlights Row (verified, no fabricated stats) */}
        <ul
          data-hero-item="highlights"
          aria-label="Core capabilities"
          className="mt-7 flex flex-col items-center justify-center gap-3 text-[13px] font-medium text-[#B8B8C7] sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-0 sm:text-[13.5px]"
        >
          {CAPABILITY_HIGHLIGHTS.map((label, index) => {
            const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
            return (
              <li key={label} className="flex items-center">
                {index > 0 && (
                  <span
                    className="mx-5 hidden h-4 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent sm:inline-block lg:mx-6"
                    aria-hidden="true"
                  />
                )}
                <span className="inline-flex items-center gap-2 rounded-full px-2 py-0.5 transition-colors duration-200 hover:text-white">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      index === 0
                        ? 'text-[#C084FC]'
                        : index === 1
                          ? 'text-[#60A5FA]'
                          : 'text-[#22D3EE]'
                    } drop-shadow-[0_0_8px_rgba(192,132,252,0.35)]`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default HeroContent;
