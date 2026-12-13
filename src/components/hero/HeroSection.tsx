import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_ANIMATION_CONFIG } from '../../constants/animation';
import { HeroCanvas } from './HeroCanvas';
import { HeroAudioEngine, saveSoundPreference } from './heroAudioEngine';
import { Navbar } from './Navbar';
import { HeroContent } from './HeroContent';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedEntranceRef = useRef<boolean>(false);
  const scrollProgressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isSoundOn, setIsSoundOn] = useState<boolean>(false);
  const audioEngineRef = useRef<HeroAudioEngine | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const motionDisabled = isReducedMotion || isPaused;
  const motionDisabledRef = useRef<boolean>(motionDisabled);
  motionDisabledRef.current = motionDisabled;

  // Lazy-created Web Audio engine lifecycle & tab-visibility ducking
  useEffect(() => {
    const engine = new HeroAudioEngine();
    audioEngineRef.current = engine;

    const handleVisibility = () => {
      engine.setSuppressed(document.hidden || motionDisabledRef.current);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      engine.dispose();
      audioEngineRef.current = null;
    };
  }, []);

  // Duck ambient sound smoothly whenever paused or reduced-motion turns on
  useEffect(() => {
    audioEngineRef.current?.setSuppressed(
      (typeof document !== 'undefined' && document.hidden) || motionDisabled
    );
  }, [motionDisabled]);

  const handleToggleSound = useCallback(async () => {
    const engine = audioEngineRef.current;
    if (!engine) return;
    const next = !isSoundOn;
    const active = await engine.setEnabled(next);
    setIsSoundOn(active);
    saveSoundPreference(active);
  }, [isSoundOn]);

  const getAudioEnergy = useCallback(() => {
    return audioEngineRef.current?.getEnergy() ?? 0;
  }, []);

  // Track prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setIsReducedMotion(event.matches);
    };

    setIsReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Fine-pointer parallax tracking (zero React re-renders)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || motionDisabled) {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
      mouseRef.current.active = false;
      if (parallaxRef.current) {
        gsap.set(parallaxRef.current, { x: 0, y: 0 });
      }
      return;
    }

    const xTo = parallaxRef.current
      ? gsap.quickTo(parallaxRef.current, 'x', { duration: 0.9, ease: 'power3.out' })
      : null;
    const yTo = parallaxRef.current
      ? gsap.quickTo(parallaxRef.current, 'y', { duration: 0.9, ease: 'power3.out' })
      : null;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));

      mouseRef.current.x = clampedX;
      mouseRef.current.y = clampedY;
      mouseRef.current.active = true;

      xTo?.(clampedX * -10);
      yTo?.(clampedY * -7);
    };

    const handlePointerLeave = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
      mouseRef.current.active = false;
      xTo?.(0);
      yTo?.(0);
    };

    sectionEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    sectionEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      sectionEl.removeEventListener('pointermove', handlePointerMove);
      sectionEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [motionDisabled]);

  // Coordinated 1.2s entrance timeline (runs once, never replays on scroll)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const { entrance } = HERO_ANIMATION_CONFIG;
    const ctx = gsap.context(() => {
      const nav = sectionEl.querySelector('[data-hero-nav]');
      const eyebrow = sectionEl.querySelector('[data-hero-item="eyebrow"]');
      const headline1 = sectionEl.querySelector('[data-hero-item="headline-1"]');
      const headline2 = sectionEl.querySelector('[data-hero-item="headline-2"]');
      const description = sectionEl.querySelector('[data-hero-item="description"]');
      const ctas = sectionEl.querySelector('[data-hero-item="ctas"]');
      const highlights = sectionEl.querySelector('[data-hero-item="highlights"]');
      const allItems = [
        nav,
        eyebrow,
        headline1,
        headline2,
        description,
        ctas,
        highlights,
      ].filter(Boolean);

      if (isReducedMotion || hasPlayedEntranceRef.current) {
        gsap.set(allItems, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        hasPlayedEntranceRef.current = true;
        return;
      }

      hasPlayedEntranceRef.current = true;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 0.0–0.55s: subtle nav opacity reveal (logo remains visible & legible immediately)
      if (nav) {
        tl.fromTo(
          nav,
          { opacity: 0.72, y: -6 },
          { opacity: 1, y: 0, duration: entrance.navDuration },
          entrance.navStart
        );
      }

      // 0.30s: eyebrow subtle rise
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          entrance.eyebrowStart
        );
      }

      // 0.36–1.0s: restrained staggered headline vertical translate
      const headlines = [headline1, headline2].filter(Boolean);
      if (headlines.length > 0) {
        tl.fromTo(
          headlines,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: entrance.headlineDuration, stagger: 0.08 },
          entrance.headlineStart
        );
      }

      // 0.60–1.15s: supporting description
      if (description) {
        tl.fromTo(
          description,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: entrance.bodyDuration },
          entrance.bodyStart
        );
      }

      // 0.72–1.18s: primary & secondary CTAs
      if (ctas) {
        tl.fromTo(
          ctas,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.46 },
          entrance.ctaStart
        );
      }

      // 0.82–1.20s: capability highlights
      if (highlights) {
        tl.fromTo(
          highlights,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: entrance.totalDurationSec - entrance.highlightsStart },
          entrance.highlightsStart
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion]);

  // Reversible ScrollTrigger progress + Stages C–D hero content transition
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const { stageBEnd } = HERO_ANIMATION_CONFIG.scroll;

    const applyContentScroll = (progress: number) => {
      const contentEl = contentScrollRef.current;
      if (!contentEl) return;

      if (isReducedMotion) {
        gsap.set(contentEl, { opacity: 1, y: 0 });
        return;
      }

      if (progress <= stageBEnd) {
        // Stages A–B (0–25%): keep headline, description & CTAs completely crisp
        gsap.set(contentEl, { opacity: 1, y: 0 });
        return;
      }

      // Stages C–D (25–100%): subtle reversible lift & fade
      const t = Math.min(1, Math.max(0, (progress - stageBEnd) / (1 - stageBEnd)));
      const eased = t * t * (3 - 2 * t);
      gsap.set(contentEl, {
        opacity: 1 - eased * 0.82,
        y: -eased * 28,
      });
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          applyContentScroll(self.progress);
        },
        onLeaveBack: () => {
          scrollProgressRef.current = 0;
          applyContentScroll(0);
        },
      });
    }, sectionRef);

    // Sync initial state on mount/reduced-motion toggle
    applyContentScroll(scrollProgressRef.current);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-x-clip bg-[#05030D]"
    >
      {/* Layer 2: Real-time WebGL Iridescent Ribbon Canvas */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <HeroCanvas
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
          isReducedMotion={isReducedMotion}
          isPaused={isPaused}
          getAudioEnergy={getAudioEnergy}
          className="h-full w-full pointer-events-none"
        />
      </div>

      {/* Layer 3: Protective Contrast Scrims */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        aria-hidden="true"
      >
        {/* Top ~112px gradient protecting logo & navigation region */}
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 3, 13, 0.9) 0%, rgba(5, 3, 13, 0.45) 55%, rgba(5, 3, 13, 0) 100%)',
          }}
        />

        {/* Soft center radial dark scrim for strong text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 46% at 50% 50%, rgba(5, 3, 13, 0.62) 0%, rgba(5, 3, 13, 0.28) 54%, rgba(5, 3, 13, 0) 100%)',
          }}
        />

        {/* Bottom Transition Fade into Next Section */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05030D] via-[#05030D]/60 to-transparent sm:h-36" />
      </div>

      {/* Layer 5: Floating Navigation & Logo */}
      <Navbar />

      {/* Layer 4: Centered Hero Copy & CTAs (dedicated scroll-stage wrapper) */}
      <div
        ref={contentScrollRef}
        className="relative z-10 flex flex-1 flex-col will-change-[transform,opacity]"
      >
        <HeroContent parallaxRef={parallaxRef} />
      </div>

      {/* Accessible Sound & Pause-Motion Controls (bottom-right) */}
      {!isReducedMotion && (
        <div className="absolute bottom-5 right-5 z-40 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              void handleToggleSound();
            }}
            aria-pressed={isSoundOn}
            aria-label={isSoundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
            title={isSoundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D] ${
              isSoundOn
                ? 'border-[#00D9FF]/50 bg-[#0d1228]/80 text-[#00D9FF] shadow-[0_0_16px_rgba(0,217,255,0.22)] hover:border-[#00D9FF]/80'
                : 'border-white/[0.14] bg-[#05030D]/60 text-[#B8B8C7] hover:border-white/30 hover:bg-[#0c081d]/80 hover:text-white'
            }`}
          >
            {isSoundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume background animation' : 'Pause background animation'}
            title={isPaused ? 'Resume background animation' : 'Pause background animation'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#05030D]/60 text-[#B8B8C7] backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-[#0c081d]/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
