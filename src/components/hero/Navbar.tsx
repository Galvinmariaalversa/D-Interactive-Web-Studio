import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_CTA, NAV_LINKS, STUDIO_BRAND } from '../../constants/hero';
import { StudioLogo } from './StudioLogo';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (scrollY < 100) {
        setActiveHref('#home');
        return;
      }

      const scrollPos = scrollY + window.innerHeight * 0.35;
      let current = '#home';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el instanceof HTMLElement) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (top <= scrollPos) {
            current = link.href;
          }
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      data-hero-nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#05030D]/72 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-12 xl:px-16">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          aria-label={`${STUDIO_BRAND.name} ${STUDIO_BRAND.subtitle} — Back to top`}
          className="group relative z-10 inline-flex items-center rounded-xl py-1 pr-2 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
        >
          <StudioLogo />
        </a>

        {/* Center Desktop Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center rounded-full p-[1px]"
          style={{
            background:
              'linear-gradient(120deg, rgba(168,85,247,0.38) 0%, rgba(121,40,255,0.22) 38%, rgba(37,99,255,0.28) 72%, rgba(0,217,255,0.36) 100%)',
            boxShadow: '0 8px 32px rgba(5, 3, 13, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          }}
        >
          <ul className="flex items-center gap-1 rounded-full bg-[rgba(10,8,22,0.72)] px-2 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center rounded-full px-4 py-1.5 text-[14px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/80 ${
                      isActive
                        ? 'text-white bg-white/[0.08] shadow-[0_0_16px_rgba(121,40,255,0.22)]'
                        : 'text-[#B8B8C7] hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={NAV_CTA.href}
            onClick={() => handleLinkClick(NAV_CTA.href)}
            className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-[#05030D] transition-all duration-300 hover:-translate-y-[1px] hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
            style={{
              background:
                'linear-gradient(100deg, #F0ABFC 0%, #C084FC 35%, #818CF8 72%, #60A5FA 100%)',
              boxShadow:
                '0 0 26px rgba(192, 132, 252, 0.42), 0 0 18px rgba(96, 165, 250, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.55)',
            }}
          >
            <Phone className="h-4 w-4 text-[#05030D] transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
            <span>{NAV_CTA.label}</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[rgba(10,8,22,0.68)] text-white backdrop-blur-md transition-colors duration-200 hover:border-[#A855F7]/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/80 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#05030D]/75 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer Panel */}
        <nav
          aria-label="Mobile navigation"
          className={`absolute inset-x-4 top-[74px] rounded-2xl border border-white/12 bg-[rgba(10,8,22,0.92)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.68),0_0_40px_rgba(121,40,255,0.18)] backdrop-blur-xl transition-all duration-300 ${
            mobileMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-3 scale-[0.98]'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => handleLinkClick(link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-[16px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/80 ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-[#B8B8C7] hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          background: 'linear-gradient(135deg, #A855F7 0%, #00D9FF 100%)',
                          boxShadow: '0 0 8px rgba(0,217,255,0.8)',
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={NAV_CTA.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => handleLinkClick(NAV_CTA.href)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-[#05030D] transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
              style={{
                background:
                  'linear-gradient(100deg, #F0ABFC 0%, #C084FC 35%, #818CF8 72%, #60A5FA 100%)',
                boxShadow:
                  '0 0 28px rgba(192, 132, 252, 0.38), 0 0 18px rgba(96, 165, 250, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
              }}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{NAV_CTA.label}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
