export const STUDIO_BRAND = {
  name: 'Galvin',
  subtitle: 'Web Studio',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const NAV_CTA = {
  label: "Let's Talk",
  href: '#contact',
} as const;

export const HERO_CONTENT = {
  eyebrow: '3D Interactive Web Studio',
  headlineLine1: 'Experiences That Move',
  headlineLine2Prefix: 'Beyond ',
  headlineLine2Gradient: 'the Screen.',
  headlineLine2: 'Beyond the Screen.',
  description:
    'We design and build immersive 3D websites, interactive interfaces, and high-performance web experiences for modern businesses.',
  primaryCta: {
    label: 'Start a Project',
    href: '#contact',
  },
  secondaryCta: {
    label: 'Explore Work',
    href: '#projects',
  },
} as const;

export const CAPABILITY_HIGHLIGHTS = [
  'Immersive 3D Experiences',
  'Responsive by Design',
  'Performance Focused',
] as const;

export const COLORS = {
  bgBase: '#05030D',
  electricPurple: '#7928FF',
  neonViolet: '#A855F7',
  electricBlue: '#2563FF',
  neonCyan: '#00D9FF',
  textPrimary: '#FFFFFF',
  textSecondary: '#B8B8C7',
} as const;
