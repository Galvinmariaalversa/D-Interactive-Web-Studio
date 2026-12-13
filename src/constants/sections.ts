export type ServiceIconKey =
  | 'box'
  | 'code'
  | 'layout'
  | 'sparkles'
  | 'globe'
  | 'cpu';

export interface ServiceItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: ServiceIconKey;
  readonly featured: 'large' | 'medium' | 'standard' | 'wide';
  readonly tags: readonly string[];
}

export const SERVICES_DATA: readonly ServiceItem[] = [
  {
    id: 'immersive-3d-websites',
    number: '01',
    title: 'Immersive 3D Websites',
    description:
      'Custom WebGL hero scenes, sculptural shaders, and responsive real-time 3D visuals engineered to elevate brand presence without sacrificing speed.',
    icon: 'box',
    featured: 'large',
    tags: ['Three.js', 'React Three Fiber', 'Custom GLSL'],
  },
  {
    id: 'interactive-web-development',
    number: '02',
    title: 'Interactive Web Development',
    description:
      'Scroll-choreographed layouts, fluid state transitions, and tactile interfaces that respond cleanly across desktop, tablet, and mobile.',
    icon: 'code',
    featured: 'medium',
    tags: ['React', 'TypeScript', 'GSAP'],
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    description:
      'Clear visual hierarchy, high-contrast typography, and intentional user flows shaped around usability and brand identity.',
    icon: 'layout',
    featured: 'standard',
    tags: ['Design Systems', 'Prototyping', 'Accessibility'],
  },
  {
    id: 'motion-interaction-design',
    number: '04',
    title: 'Motion and Interaction Design',
    description:
      'Purposeful choreography, micro-interactions, and reduced-motion fallbacks that guide attention rather than distract from it.',
    icon: 'sparkles',
    featured: 'standard',
    tags: ['ScrollTrigger', 'Micro-Interactions', '60fps'],
  },
  {
    id: 'business-websites',
    number: '05',
    title: 'Business Websites',
    description:
      'Modern marketing sites and product showcases built for clarity, credibility, SEO foundations, and reliable conversion paths.',
    icon: 'globe',
    featured: 'standard',
    tags: ['Responsive', 'SEO Ready', 'Fast Load'],
  },
  {
    id: 'frontend-engineering',
    number: '06',
    title: 'Frontend Engineering',
    description:
      'Clean, maintainable React and TypeScript architecture with disciplined performance budgets, modular components, and zero-bloat builds.',
    icon: 'cpu',
    featured: 'wide',
    tags: ['Vite', 'Next.js', 'Tailwind CSS'],
  },
] as const;

export type ProjectPreviewKey = 'galvin-hero' | 'wellness' | 'saas' | 'ai-app';

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly status: 'Live in Repo' | 'Studio Concept';
  readonly description: string;
  readonly details: string;
  readonly tech: readonly string[];
  readonly previewKey: ProjectPreviewKey;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
}

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    id: 'galvin-hero-experience',
    title: 'Galvin Web Studio — 3D Hero Experience',
    category: 'Real-Time 3D & WebGL',
    status: 'Live in Repo',
    description:
      'The live flagship hero running at the top of this site: a custom parametric twisted infinity ribbon rendered in liquid-chrome GLSL with a 5-layer animation architecture.',
    details:
      'Built with procedural Bishop-frame ribbon geometry, an exact 14-second seamless ambient cycle, damped 4-degree cursor rotation, reversible scroll choreography, adaptive DPR scaling, reduced-motion handling, and an accessible pause toggle.',
    tech: ['React', 'TypeScript', 'Three.js', 'R3F', 'GLSL', 'GSAP'],
    previewKey: 'galvin-hero',
    repoUrl: 'https://github.com/Galvinmariaalversa/D-Interactive-Web-Studio',
  },
  {
    id: 'healthcare-wellness-concept',
    title: 'Healthcare & Wellness Web Platform',
    category: 'Web Experience Concept',
    status: 'Studio Concept',
    description:
      'An exploration concept combining calm editorial typography, accessible appointment pathways, and subtle depth transitions for modern wellness brands.',
    details:
      'Designed as an architectural direction study emphasizing legible contrast, serene pacing, mobile-first booking ergonomics, and fast core rendering without heavy visual clutter.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    previewKey: 'wellness',
  },
  {
    id: 'interactive-saas-workspace',
    title: 'Interactive SaaS Analytics Workspace',
    category: 'Product Interface Concept',
    status: 'Studio Concept',
    description:
      'A studio concept for a high-clarity dark-mode workspace featuring modular data views, crisp keyboard navigation, and responsive panel choreography.',
    details:
      'Explores information density, clear state hierarchy, restrained ambient lighting accents, and maintainable component patterns suited for growing web products.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'UI Systems'],
    previewKey: 'saas',
  },
  {
    id: 'ai-creative-application',
    title: 'AI-Powered Creative Application',
    category: 'Interactive Tool Concept',
    status: 'Studio Concept',
    description:
      'A conceptual interface direction for creative workflows—blending prompt-driven canvas controls, live preview staging, and tactile micro-interactions.',
    details:
      'Focused on keeping advanced tooling approachable through progressive disclosure, crisp spatial layout, clear feedback states, and smooth low-latency UI transitions.',
    tech: ['React', 'TypeScript', 'GSAP', 'Design Systems'],
    previewKey: 'ai-app',
  },
] as const;

export interface AboutPrinciple {
  readonly title: string;
  readonly description: string;
}

export const ABOUT_CONTENT = {
  eyebrow: 'BEHIND THE EXPERIENCE',
  headlineLine1: 'Creativity Meets',
  headlineLine2: 'Engineering.',
  paragraphs: [
    'Galvin Web Studio builds modern websites where visual ambition and disciplined engineering work in lockstep. We care deeply about how a page looks in its first second—and how smoothly it responds on every scroll, hover, and screen size.',
    'Rather than layering heavy effects over generic templates, we shape custom typography, purposeful motion, and real-time 3D visuals around your brand story and practical business goals.',
  ],
  cta: {
    label: 'Start a Project',
    href: '#contact',
  },
  principles: [
    {
      title: 'Design-First',
      description: 'Intentional visual hierarchy, strong contrast, and cohesive brand language.',
    },
    {
      title: 'Motion-Driven',
      description: 'Smooth choreography that guides attention and respects reduced-motion preferences.',
    },
    {
      title: 'Performance-Built',
      description: 'Lean bundles, responsive DPR scaling, and clean React & TypeScript code.',
    },
  ] as readonly AboutPrinciple[],
} as const;

export interface ProcessStage {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: 'compass' | 'palette' | 'code' | 'sliders' | 'rocket';
}

export const PROCESS_STAGES: readonly ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Clarify goals, audience, technical scope, and the core message your site needs to deliver.',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Creative Direction',
    description: 'Establish visual tone, typography, color balance, motion language, and interactive concepts.',
    icon: 'palette',
  },
  {
    number: '03',
    title: 'Design and Development',
    description: 'Build responsive layouts, custom shaders or UI interactions, and clean component architecture.',
    icon: 'code',
  },
  {
    number: '04',
    title: 'Testing and Refinement',
    description: 'Tune frame rates, accessibility, mobile ergonomics, cross-browser rendering, and visual polish.',
    icon: 'sliders',
  },
  {
    number: '05',
    title: 'Launch and Delivery',
    description: 'Deploy cleanly with verified builds, documented source code, and a smooth handoff.',
    icon: 'rocket',
  },
] as const;

export interface TechItem {
  readonly name: string;
  readonly monogram: string;
  readonly role: string;
  readonly accent: string;
}

export interface TechGroup {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly TechItem[];
}

export const TECH_GROUPS: readonly TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Reliable foundations for fast, accessible, responsive web interfaces.',
    items: [
      { name: 'HTML5', monogram: 'H5', role: 'Semantic Structure', accent: '#A855F7' },
      { name: 'CSS3', monogram: 'C3', role: 'Layout & Visual Craft', accent: '#2563FF' },
      { name: 'JavaScript', monogram: 'JS', role: 'Interactive Logic', accent: '#00D9FF' },
      { name: 'TypeScript', monogram: 'TS', role: 'Type-Safe Engineering', accent: '#60A5FA' },
      { name: 'React', monogram: 'Re', role: 'Component Architecture', accent: '#00D9FF' },
      { name: 'Next.js', monogram: 'Nx', role: 'Full-Stack Framework', accent: '#A855F7' },
      { name: 'Tailwind CSS', monogram: 'TW', role: 'Design Token Styling', accent: '#38BDF8' },
    ],
  },
  {
    id: '3d-motion',
    title: '3D & Motion',
    description: 'Real-time graphics and smooth, GPU-friendly interaction choreography.',
    items: [
      { name: 'Three.js', monogram: '3D', role: 'WebGL & Shaders', accent: '#A855F7' },
      { name: 'React Three Fiber', monogram: 'R3', role: 'Declarative 3D Scenes', accent: '#7928FF' },
      { name: 'GSAP', monogram: 'GS', role: 'Scroll & Timeline Motion', accent: '#00D9FF' },
    ],
  },
  {
    id: 'tools-deployment',
    title: 'Tools & Deployment',
    description: 'Version control, collaborative workflows, and modern edge delivery.',
    items: [
      { name: 'GitHub', monogram: 'GH', role: 'Source Control & CI', accent: '#C084FC' },
      { name: 'Vercel', monogram: 'Vc', role: 'Global Deployment', accent: '#00D9FF' },
    ],
  },
] as const;

export interface AdvantageItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: 'eye' | 'smartphone' | 'zap' | 'heart' | 'layers' | 'target';
  readonly span: 'wide' | 'tall' | 'standard';
}

export const ADVANTAGES_DATA: readonly AdvantageItem[] = [
  {
    id: 'immersive-visual-experiences',
    title: 'Immersive Visual Experiences',
    description:
      'Bespoke interactive visuals and cohesive art direction that make your brand immediately recognizable—never generic template output.',
    icon: 'eye',
    span: 'wide',
  },
  {
    id: 'responsive-by-design',
    title: 'Responsive by Design',
    description:
      'Fluid layouts, comfortable touch targets, and adaptive 3D quality tuned for phones, tablets, laptops, and widescreen displays.',
    icon: 'smartphone',
    span: 'standard',
  },
  {
    id: 'performance-focused-engineering',
    title: 'Performance-Focused Engineering',
    description:
      'Disciplined DPR caps, visibility-aware rendering, clean bundle structure, and zero-jank CSS/GPU animation patterns.',
    icon: 'zap',
    span: 'standard',
  },
  {
    id: 'thoughtful-user-experience',
    title: 'Thoughtful User Experience',
    description:
      'Clear navigation, strong readability contrast, keyboard accessibility, and respectful reduced-motion fallbacks built in from day one.',
    icon: 'heart',
    span: 'standard',
  },
  {
    id: 'clean-maintainable-code',
    title: 'Clean and Maintainable Code',
    description:
      'Modular TypeScript components, centralized tokens and animation configs, and well-structured repositories built to evolve easily.',
    icon: 'layers',
    span: 'standard',
  },
  {
    id: 'business-oriented-solutions',
    title: 'Business-Oriented Solutions',
    description:
      'Every visual choice and interactive detail serves clarity, trust, and clear next steps for your visitors.',
    icon: 'target',
    span: 'wide',
  },
] as const;

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-types-of-websites',
    question: 'What types of websites does Galvin Web Studio build?',
    answer:
      'We build immersive 3D interactive websites, modern business websites, product landing pages, portfolio experiences, and redesigned web interfaces tailored to your brand and goals.',
  },
  {
    id: 'need-3d-or-standard',
    question: 'Do I need a 3D website, or can you build a standard modern website?',
    answer:
      'Either approach works. While we specialize in real-time 3D and motion-rich hero experiences, we also craft fast, clean standard websites where editorial clarity and speed are the top priority.',
  },
  {
    id: 'how-long-project-takes',
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on scope, custom artwork, and interactivity complexity. A focused landing page moves faster than a full multi-section 3D web experience. After discovery, we share a clear milestone schedule before starting.',
  },
  {
    id: 'mobile-compatibility',
    question: 'Will my website work smoothly on mobile devices?',
    answer:
      'Yes. Every layout is designed responsively from the start, with comfortable touch targets, adaptive visual quality/DPR caps for 3D scenes, clean fallbacks when WebGL is unavailable, and support for reduced-motion settings.',
  },
  {
    id: 'what-do-you-need-to-start',
    question: 'What do you need from me to get started?',
    answer:
      'A short overview of your business, your goals for the website, any brand assets or references you already have, and an idea of your target audience or timeline. We help refine the rest during discovery.',
  },
  {
    id: 'redesign-existing-website',
    question: 'Can you redesign an existing website?',
    answer:
      'Yes. We can modernize an existing site’s visual identity, layout responsiveness, navigation clarity, performance, and interactive polish while keeping the core content that works for your users.',
  },
  {
    id: 'support-after-launch',
    question: 'Do you provide support after launch?',
    answer:
      'We deliver clean, well-organized code ready for long-term maintenance and can discuss ongoing updates, refinements, or new sections after launch based on what your team needs.',
  },
] as const;

export const PROJECT_TYPES = [
  'Business Website',
  '3D Interactive Website',
  'Website Redesign',
  'Landing Page',
  'UI/UX Design',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
] as const;

export const CONTACT_CONFIG = {
  endpoint: '',
  githubUrl: 'https://github.com/Galvinmariaalversa/D-Interactive-Web-Studio',
} as const;

export const FOOTER_LINKS = {
  services: [
    { label: 'Immersive 3D Websites', href: '#services' },
    { label: 'Interactive Web Development', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'Motion & Interaction', href: '#services' },
    { label: 'Business Websites', href: '#services' },
    { label: 'Frontend Engineering', href: '#services' },
  ],
  legalNote: 'Legal documents (Privacy Policy & Terms) available upon formal engagement.',
} as const;
