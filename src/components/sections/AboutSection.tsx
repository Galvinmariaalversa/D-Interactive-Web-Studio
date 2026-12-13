import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Layers, Zap } from 'lucide-react';
import { ABOUT_CONTENT } from '../../constants/sections';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLE_ICONS = [Layers, Compass, Zap] as const;

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const revealItems = section.querySelectorAll('[data-about-reveal]');
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          },
        );
      }

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { y: -16 },
          {
            y: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-gradient-to-b from-[#05030D] via-[#0A0814] to-[#05030D] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient background glow band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 right-[-8%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#7928FF]/10 blur-[120px] lg:right-[6%] lg:h-[520px] lg:w-[520px]" />
        <div className="absolute bottom-[-10%] left-[8%] h-[320px] w-[320px] rounded-full bg-[#00D9FF]/[0.06] blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left column: Editorial copy + CTA + principles strip */}
          <div className="lg:col-span-7">
            <div data-about-reveal>
              <SectionHeader
                eyebrow={ABOUT_CONTENT.eyebrow}
                title={ABOUT_CONTENT.headlineLine1}
                accentLine={ABOUT_CONTENT.headlineLine2}
                headingId="about-heading"
              />
            </div>

            <div className="mt-7 space-y-5 max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-about-reveal
                  className="text-base leading-relaxed text-[#B8B8C7] sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div data-about-reveal className="mt-8">
              <a
                href={ABOUT_CONTENT.cta.href}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.16] bg-gradient-to-r from-[#7928FF]/20 via-[#2563FF]/15 to-[#00D9FF]/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#A855F7]/60 hover:from-[#7928FF]/35 hover:to-[#00D9FF]/25 hover:shadow-[0_0_28px_rgba(121,40,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
              >
                <span>{ABOUT_CONTENT.cta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#00D9FF] transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Subtle 3-item studio principles strip (no fabricated counts) */}
            <div
              data-about-reveal
              className="mt-12 grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-6"
            >
              {ABOUT_CONTENT.principles.map((principle, idx) => {
                const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                return (
                  <div key={principle.title} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#A855F7]"
                      />
                      <h3 className="font-display text-sm font-semibold tracking-tight text-white">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#B8B8C7]/85">
                      {principle.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Framed iridescent glass photography with subtle orbital ring & ambient glow */}
          <div className="lg:col-span-5">
            <div
              ref={visualRef}
              className="relative mx-auto flex aspect-[4/5] w-full max-w-[380px] items-center justify-center sm:max-w-[420px] lg:aspect-square lg:max-w-[460px]"
            >
              {/* Soft multi-stop ambient backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(121,40,255,0.34),rgba(37,99,255,0.2)_45%,rgba(0,217,255,0.16)_72%,transparent_80%)] blur-2xl"
              />

              {/* Subtle orbiting metallic border ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -inset-4 z-20 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="aboutOrbitRing"
                    x1="40"
                    y1="80"
                    x2="360"
                    y2="320"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#2563FF" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="200"
                  cy="200"
                  rx="184"
                  ry="82"
                  transform="rotate(-24 200 200)"
                  stroke="url(#aboutOrbitRing)"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeDasharray="240 120 90 160"
                />
                <circle cx="54" cy="264" r="3.5" fill="#A855F7" />
                <circle cx="54" cy="264" r="8" fill="#A855F7" fillOpacity="0.24" />
                <circle cx="348" cy="134" r="3.5" fill="#00D9FF" />
                <circle cx="348" cy="134" r="9" fill="#00D9FF" fillOpacity="0.22" />
              </svg>

              {/* Dark frosted glass frame */}
              <div className="group relative z-10 h-full w-full overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0B0816]/80 p-2 shadow-[0_28px_80px_rgba(5,3,13,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80"
                    alt="Abstract iridescent glass forms reflecting violet and cyan light"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Subtle dark vignette overlay blending smoothly into #05030D */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(5,3,13,0.52)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#05030D]/70 via-[#7928FF]/10 to-[#00D9FF]/12"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
