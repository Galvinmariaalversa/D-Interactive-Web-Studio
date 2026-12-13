import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Compass,
  Palette,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';
import { PROCESS_STAGES, type ProcessStage } from '../../constants/sections';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const STAGE_ICONS: Record<ProcessStage['icon'], React.ElementType> = {
  compass: Compass,
  palette: Palette,
  code: Code2,
  sliders: SlidersHorizontal,
  rocket: Rocket,
};

const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const desktopFillRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    if (!section || !timeline) return;

    const setActiveByProgress = (progress: number) => {
      const count = PROCESS_STAGES.length;
      stageRefs.current.forEach((el, index) => {
        if (!el) return;
        const threshold = count <= 1 ? 0 : index / (count - 1);
        const isActive = progress >= Math.max(0, threshold - 0.04);
        el.dataset.active = isActive ? 'true' : 'false';
      });
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (desktopFillRef.current) {
        desktopFillRef.current.style.transform = 'scaleX(1)';
      }
      if (mobileFillRef.current) {
        mobileFillRef.current.style.transform = 'scaleY(1)';
      }
      setActiveByProgress(1);
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const fill = desktopFillRef.current;
      const items = stageRefs.current.filter(Boolean);

      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 84%',
            once: true,
          },
        },
      );

      if (fill) {
        gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(fill, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 76%',
            end: 'bottom 52%',
            scrub: 0.35,
            onUpdate: (self) => {
              setActiveByProgress(self.progress);
            },
          },
        });
      }

      setActiveByProgress(0);
    });

    mm.add('(max-width: 1023px)', () => {
      const fill = mobileFillRef.current;
      const items = stageRefs.current.filter(Boolean);

      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 86%',
            once: true,
          },
        },
      );

      if (fill) {
        gsap.set(fill, { scaleY: 0, transformOrigin: 'top center' });
        gsap.to(fill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 78%',
            end: 'bottom 58%',
            scrub: 0.35,
            onUpdate: (self) => {
              setActiveByProgress(self.progress);
            },
          },
        });
      }

      setActiveByProgress(0);
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-[#05030D] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle top ambient radial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563FF]/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="HOW WE WORK"
          title="From Vision to"
          accentLine="Reality."
          description="A clear, collaborative workflow that turns ambitious creative ideas into polished, high-performing web experiences."
          align="center"
          headingId="process-heading"
        />

        {/* 5-Stage Connected Timeline */}
        <div ref={timelineRef} className="relative mt-16 lg:mt-20">
          {/* Desktop horizontal connecting track + scrubbed fill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28px] right-[10%] left-[10%] hidden h-px bg-white/[0.12] lg:block"
          >
            <div
              ref={desktopFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#7928FF] via-[#2563FF] to-[#00D9FF] shadow-[0_0_16px_rgba(0,217,255,0.45)]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Mobile / Tablet vertical connecting track + scrubbed fill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28px] bottom-[28px] left-[27px] w-px bg-white/[0.12] lg:hidden"
          >
            <div
              ref={mobileFillRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#7928FF] via-[#2563FF] to-[#00D9FF] shadow-[0_0_16px_rgba(0,217,255,0.45)]"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STAGES.map((stage, index) => {
              const Icon = STAGE_ICONS[stage.icon];
              return (
                <li
                  key={stage.number}
                  ref={(el) => {
                    stageRefs.current[index] = el;
                  }}
                  data-active="false"
                  className="group relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  {/* Milestone Icon Node */}
                  <div
                    className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-[#0E0B1A] text-[#B8B8C7] transition-all duration-500 ease-out group-data-[active=true]:border-[#00D9FF]/60 group-data-[active=true]:bg-gradient-to-br group-data-[active=true]:from-[#7928FF]/30 group-data-[active=true]:via-[#2563FF]/20 group-data-[active=true]:to-[#00D9FF]/25 group-data-[active=true]:text-white group-data-[active=true]:shadow-[0_0_24px_rgba(121,40,255,0.38),0_0_10px_rgba(0,217,255,0.28)]"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 transition-transform duration-500 group-data-[active=true]:scale-110"
                    />
                  </div>

                  {/* Step Number + Content */}
                  <div className="flex flex-col pt-1 lg:mt-6 lg:items-center lg:pt-0">
                    <span className="font-display text-2xl font-semibold tracking-tight text-white/30 transition-colors duration-500 group-data-[active=true]:bg-gradient-to-r group-data-[active=true]:from-[#A855F7] group-data-[active=true]:to-[#00D9FF] group-data-[active=true]:bg-clip-text group-data-[active=true]:text-transparent lg:text-[2rem]">
                      {stage.number}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-white/85 transition-colors duration-500 group-data-[active=true]:text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#B8B8C7]/85">
                      {stage.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
