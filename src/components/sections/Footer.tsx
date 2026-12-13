import React from 'react';
import { ArrowUp, Github } from 'lucide-react';
import { NAV_LINKS, STUDIO_BRAND } from '../../constants/hero';
import { CONTACT_CONFIG, FOOTER_LINKS } from '../../constants/sections';
import { StudioLogo } from '../hero/StudioLogo';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#05030D] to-[#0B061A]">
      {/* Thin top gradient divider */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#7928FF]/55 to-transparent"
      />

      {/* Subtle oversized background brand watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-0.14em] flex select-none justify-center overflow-hidden"
      >
        <span
          className="font-display font-bold uppercase tracking-[0.14em] text-white/[0.025]"
          style={{ fontSize: 'clamp(5.5rem, 18vw, 15rem)', lineHeight: 0.9 }}
        >
          {STUDIO_BRAND.name.toUpperCase()}
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <a
              href="#home"
              className="group inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
              aria-label={`${STUDIO_BRAND.name} ${STUDIO_BRAND.subtitle} — back to top`}
            >
              <StudioLogo />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B8B8C7]">
              Designing and engineering immersive 3D websites, interactive interfaces, and
              high-performance web experiences for modern brands.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#D4D4E2] transition-all duration-200 hover:border-[#00D9FF]/45 hover:bg-[#00D9FF]/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
              >
                <Github aria-hidden="true" className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-[#B8B8C7] transition-colors duration-200 hover:text-[#00D9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {FOOTER_LINKS.services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="inline-block text-sm text-[#B8B8C7] transition-colors duration-200 hover:text-[#A855F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-xs text-[#B8B8C7]">
              © {year} {STUDIO_BRAND.name} {STUDIO_BRAND.subtitle}. All rights reserved.
            </p>
            <p className="text-[11px] text-[#8E8EA5]">{FOOTER_LINKS.legalNote}</p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.12] bg-[#100D1D]/70 px-4 py-2 text-xs font-medium text-[#D4D4E2] backdrop-blur-md transition-all duration-200 hover:border-[#00D9FF]/45 hover:bg-[#131024] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
          >
            Back to Top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
