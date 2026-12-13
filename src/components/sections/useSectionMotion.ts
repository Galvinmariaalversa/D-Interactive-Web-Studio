import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SectionMotionOptions {
  /** Selector for staggered reveal items inside the container (default: '[data-reveal]') */
  selector?: string;
  /** Vertical start offset in px (default: 22) */
  y?: number;
  /** Stagger delay in seconds (default: 0.08) */
  stagger?: number;
  /** Duration in seconds (default: 0.72) */
  duration?: number;
  /** ScrollTrigger start position (default: 'top 84%') */
  start?: string;
}

/**
 * Isolated GSAP ScrollTrigger reveal hook for non-hero sections.
 * Respects prefers-reduced-motion and cleans up cleanly via gsap.context().
 */
export function useSectionMotion(
  containerRef: RefObject<HTMLElement | null>,
  options: SectionMotionOptions = {},
): void {
  const {
    selector = '[data-reveal]',
    y = 22,
    stagger = 0.08,
    duration = 0.72,
    start = 'top 84%',
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll(selector);
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start,
            once: true,
          },
        },
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [containerRef, selector, y, stagger, duration, start]);
}
