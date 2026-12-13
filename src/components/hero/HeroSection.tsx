import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroCanvas } from './HeroCanvas';
import { Navbar } from './Navbar';
import { HeroContent } from './HeroContent';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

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
    if (!isFinePointer || isReducedMotion) {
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
  }, [isReducedMotion]);

  // GSAP entrance timeline + ScrollTrigger progress
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      // Track scroll progress through the hero (0 -> 1) without React re-renders
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
        onLeaveBack: () => {
          scrollProgressRef.current = 0;
        },
      });

      const nav = sectionEl.querySelector('[data-hero-nav]');
      const eyebrow = sectionEl.querySelector('[data-hero-item="eyebrow"]');
      const headline1 = sectionEl.querySelector('[data-hero-item="headline-1"]');
      const headline2 = sectionEl.querySelector('[data-hero-item="headline-2"]');
      const description = sectionEl.querySelector('[data-hero-item="description"]');
      const ctas = sectionEl.querySelector('[data-hero-item="ctas"]');
      const highlights = sectionEl.querySelector('[data-hero-item="highlights"]');

      if (isReducedMotion) {
        gsap.set(
          [nav, eyebrow, headline1, headline2, description, ctas, highlights].filter(Boolean),
          { autoAlpha: 1, y: 0, clearProps: 'transform' }
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      if (nav) {
        tl.fromTo(
          nav,
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.05
        );
      }

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          0.14
        );
      }

      const headlines = [headline1, headline2].filter(Boolean);
      if (headlines.length > 0) {
        tl.fromTo(
          headlines,
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.12 },
          0.22
        );
      }

      if (description) {
        tl.fromTo(
          description,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.44
        );
      }

      if (ctas) {
        tl.fromTo(
          ctas,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.68 },
          0.56
        );
      }

      if (highlights) {
        tl.fromTo(
          highlights,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          0.68
        );
      }
    }, sectionRef);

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

      {/* Layer 4: Centered Hero Copy & CTAs */}
      <HeroContent parallaxRef={parallaxRef} />
    </section>
  );
};

export default HeroSection;
