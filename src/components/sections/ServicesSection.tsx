import React, { useRef, useCallback, useEffect } from 'react';
import {
  ArrowUpRight,
  Box,
  Code2,
  Cpu,
  Globe,
  Layout,
  Sparkles,
} from 'lucide-react';
import {
  SERVICES_DATA,
  type ServiceIconKey,
  type ServiceItem,
} from '../../constants/sections';
import { SectionHeader } from './SectionHeader';
import { useSectionMotion } from './useSectionMotion';

const SERVICE_ICONS: Record<ServiceIconKey, React.FC<{ className?: string }>> = {
  box: Box,
  code: Code2,
  layout: Layout,
  sparkles: Sparkles,
  globe: Globe,
  cpu: Cpu,
};

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  'immersive-3d-websites': {
    src: 'https://images.unsplash.com/photo-1654198340681-a2e0fc449f1b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abstract glowing 3D geometric form against a dark background',
  },
  'interactive-web-development': {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern source code displayed on a dark developer screen',
  },
  'ui-ux-design': {
    src: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80',
    alt: 'UI/UX design workspace with interface layouts and color swatches',
  },
  'motion-interaction-design': {
    src: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fluid luminous light waves representing motion and interaction design',
  },
  'business-websites': {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean laptop desk setup displaying a modern web project',
  },
  'frontend-engineering': {
    src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Moody tech hardware representing disciplined frontend engineering',
  },
};

interface BentoCardProps {
  service: ServiceItem;
  canTiltRef: React.MutableRefObject<boolean>;
}

const BentoServiceCard: React.FC<BentoCardProps> = ({ service, canTiltRef }) => {
  const cardRef = useRef<HTMLElement>(null);
  const Icon = SERVICE_ICONS[service.icon];
  const image = SERVICE_IMAGES[service.id];

  const isLarge = service.featured === 'large';
  const isWide = service.featured === 'wide';

  const spanClass = isLarge
    ? 'md:col-span-2 lg:col-span-2 lg:min-h-[310px]'
    : isWide
      ? 'md:col-span-2 lg:col-span-3'
      : 'lg:col-span-1 lg:min-h-[260px]';

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (!el || !canTiltRef.current || e.pointerType !== 'mouse') return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = rect.width > 0 ? x / rect.width : 0.5;
      const py = rect.height > 0 ? y / rect.height : 0.5;

      // Capped strictly at ±5deg
      const rx = (0.5 - py) * 10;
      const ry = (px - 0.5) * 10;

      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--glow-opacity', '1');
    },
    [canTiltRef],
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glow-opacity', '0');
  }, []);

  return (
    <article
      ref={cardRef}
      data-reveal="service-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
        transition:
          'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 280ms ease',
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.10] bg-[#100D1D]/70 p-6 backdrop-blur-md sm:p-8 ${spanClass} hover:border-white/[0.20] will-change-transform`}
    >
      {/* Subtle photographic background with dark legibility scrim */}
      {image && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover opacity-28 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-38"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(155deg, rgba(5, 3, 13, 0.88) 0%, rgba(16, 13, 29, 0.78) 52%, rgba(5, 3, 13, 0.90) 100%)',
            }}
          />
        </div>
      )}

      {/* Pointer-reactive radial surface sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 'var(--glow-opacity, 0)',
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(121, 40, 255, 0.14), rgba(0, 217, 255, 0.06) 42%, transparent 72%)',
        }}
      />

      {/* Pointer-reactive radial border highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 'var(--glow-opacity, 0)',
          padding: '1px',
          background:
            'radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.65), rgba(0, 217, 255, 0.45) 45%, transparent 72%)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Subtle architectural accent for the featured 3D card */}
      {isLarge && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-72 w-72 opacity-55 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-80"
        >
          <svg viewBox="0 0 280 280" fill="none" className="h-full w-full">
            <defs>
              <linearGradient
                id="svc-orbit-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#7928FF" stopOpacity="0.6" />
                <stop offset="55%" stopColor="#2563FF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <ellipse
              cx="140"
              cy="140"
              rx="105"
              ry="52"
              transform="rotate(-28 140 140)"
              stroke="url(#svc-orbit-grad)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="140"
              cy="140"
              rx="86"
              ry="118"
              transform="rotate(24 140 140)"
              stroke="url(#svc-orbit-grad)"
              strokeWidth="0.9"
              strokeDasharray="4 6"
            />
            <circle cx="140" cy="140" r="34" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
          </svg>
        </div>
      )}

      <div
        className={`relative z-10 flex h-full flex-col justify-between gap-8 ${
          isWide ? 'lg:flex-row lg:items-center lg:gap-12' : ''
        }`}
      >
        <div className={isWide ? 'max-w-2xl' : ''}>
          {/* Top row: Icon + Service number */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.12] bg-gradient-to-br from-[#7928FF]/20 via-[#2563FF]/10 to-[#00D9FF]/15 text-[#C084FC] transition-colors duration-300 group-hover:border-[#00D9FF]/35 group-hover:text-[#00D9FF]">
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-display text-xs font-medium tracking-[0.22em] text-white/40 transition-colors duration-300 group-hover:text-white/65">
              {service.number}
            </span>
          </div>

          <h3
            className={`mt-6 font-display font-semibold tracking-[-0.02em] text-white ${
              isLarge ? 'text-2xl sm:text-[1.75rem]' : 'text-xl sm:text-[1.35rem]'
            }`}
          >
            {service.title}
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8B8C7] sm:text-[0.95rem]">
            {service.description}
          </p>
        </div>

        {/* Bottom row / Wide right column: Tags + CTA */}
        <div
          className={`flex flex-col gap-5 ${
            isWide ? 'lg:min-w-[260px] lg:items-end lg:text-right' : ''
          }`}
        >
          <ul
            aria-label={`${service.title} capabilities`}
            className={`flex flex-wrap gap-2 ${isWide ? 'lg:justify-end' : ''}`}
          >
            {service.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-wide text-[#B8B8C7]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-white/85 transition-colors duration-200 hover:text-[#00D9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100D1D] rounded-sm"
          >
            <span>Discuss a project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      canTiltRef.current = finePointer.matches && !reducedMotion.matches;
    };

    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  useSectionMotion(sectionRef, {
    selector: '[data-reveal]',
    y: 24,
    stagger: 0.07,
    duration: 0.72,
    start: 'top 84%',
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-[#05030D] pb-24 pt-20 sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-32"
    >
      {/* Seamless hero-to-services ambient glow (no hard border at top) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
      >
        <div
          className="absolute left-[18%] top-20 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-90 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(121, 40, 255, 0.12) 0%, rgba(121, 40, 255, 0) 70%)',
          }}
        />
        <div
          className="absolute right-[10%] top-32 h-[380px] w-[520px] rounded-full opacity-85 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, rgba(0, 217, 255, 0) 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          eyebrow="WHAT WE DO"
          title="Digital Experiences."
          accentLine="Engineered to Impress."
          description="From sculptural WebGL hero scenes to fast, accessible front-end architecture, every build balances visual ambition with disciplined engineering."
          headingId="services-heading"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {SERVICES_DATA.map((service) => (
            <BentoServiceCard
              key={service.id}
              service={service}
              canTiltRef={canTiltRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
