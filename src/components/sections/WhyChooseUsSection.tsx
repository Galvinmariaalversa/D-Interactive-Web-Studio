import { useRef } from 'react';
import {
  Eye,
  Heart,
  Layers,
  Smartphone,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  ADVANTAGES_DATA,
  type AdvantageItem,
} from '../../constants/sections';
import { SectionHeader } from './SectionHeader';
import { useSectionMotion } from './useSectionMotion';

const ICON_MAP: Record<AdvantageItem['icon'], LucideIcon> = {
  eye: Eye,
  smartphone: Smartphone,
  zap: Zap,
  heart: Heart,
  layers: Layers,
  target: Target,
};

/**
 * Asymmetric 12-column spans for balanced, varied-size editorial rows:
 * Row 1: 7 + 5 = 12
 * Row 2: 6 + 6 = 12
 * Row 3: 5 + 7 = 12
 */
const GRID_SPAN_CLASSES = [
  'md:col-span-2 lg:col-span-7',
  'md:col-span-1 lg:col-span-5',
  'md:col-span-1 lg:col-span-6',
  'md:col-span-1 lg:col-span-6',
  'md:col-span-1 lg:col-span-5',
  'md:col-span-2 lg:col-span-7',
] as const;

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    selector: '[data-reveal]',
    y: 22,
    stagger: 0.075,
    duration: 0.72,
    start: 'top 82%',
  });

  return (
    <section
      id="advantages"
      ref={sectionRef}
      aria-labelledby="advantages-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#05030D] py-24 sm:py-32"
    >
      {/* Subtle atmospheric glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -right-24 top-1/3 h-[460px] w-[460px] rounded-full opacity-[0.11] blur-[130px]"
          style={{
            background: 'radial-gradient(circle, #00D9FF 0%, #2563FF 50%, transparent 75%)',
          }}
        />
        <div
          className="absolute -left-24 bottom-0 h-[400px] w-[500px] rounded-full opacity-[0.12] blur-[130px]"
          style={{
            background: 'radial-gradient(circle, #7928FF 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          headingId="advantages-heading"
          eyebrow="THE GALVIN DIFFERENCE"
          title="More Than Just a Website."
          description="Design ambition grounded in engineering discipline—crafted so every interaction feels intentional, responsive, and built to last."
        />

        {/* Varied-Size Asymmetric Capability Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {ADVANTAGES_DATA.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            const isWide = item.span === 'wide';
            const spanClass =
              GRID_SPAN_CLASSES[index] ?? 'md:col-span-1 lg:col-span-6';

            return (
              <article
                key={item.id}
                data-reveal="advantage"
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#100D1D]/65 p-7 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.20] hover:bg-[#141026]/80 sm:p-8 ${
                  isWide ? 'lg:p-10' : ''
                } ${spanClass}`}
              >
                {/* Restrained top border edge illumination on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#7928FF]/0 via-[#A855F7] to-[#00D9FF]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Subtle inner corner sheen */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 ${
                    isWide
                      ? 'bg-[#7928FF]/15 opacity-60 group-hover:opacity-100'
                      : 'bg-[#00D9FF]/12 opacity-0 group-hover:opacity-100'
                  }`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.10] bg-white/[0.04] text-[#C084FC] transition-colors duration-300 group-hover:border-[#00D9FF]/40 group-hover:text-[#00D9FF]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs tracking-[0.22em] text-white/30 transition-colors duration-300 group-hover:text-white/55"
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className={`relative ${isWide ? 'mt-12 sm:mt-16' : 'mt-10'}`}>
                  <h3
                    className={`font-display font-semibold tracking-[-0.02em] text-white ${
                      isWide ? 'text-2xl sm:text-[1.75rem]' : 'text-xl sm:text-[1.35rem]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 leading-relaxed text-[#B8B8C7] ${
                      isWide ? 'max-w-xl text-[15px] sm:text-base' : 'text-sm sm:text-[15px]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
