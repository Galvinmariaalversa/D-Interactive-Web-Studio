import HeroSection from './components/hero/HeroSection';

const ANCHOR_SECTIONS = [
  {
    id: 'services',
    eyebrow: 'Services',
    title: 'Interactive Engineering & Design',
    description:
      'From bespoke WebGL visuals to responsive interfaces, we build digital experiences tuned for clarity and speed.',
  },
  {
    id: 'projects',
    eyebrow: 'Projects',
    title: 'Selected Projects',
    description:
      'A curated showcase space ready for case studies, prototypes, and interactive brand launches.',
  },
  {
    id: 'about',
    eyebrow: 'About',
    title: 'Craft Meets Performance',
    description:
      'Galvin Web Studio pairs creative direction with disciplined front-end architecture across every screen size.',
  },
  {
    id: 'process',
    eyebrow: 'Process',
    title: 'From Concept to Launch',
    description:
      'Structured discovery, interactive prototyping, visual polish, and performance tuning at every stage.',
  },
  {
    id: 'contact',
    eyebrow: 'Contact',
    title: 'Start a Conversation',
    description:
      'Have a concept, product launch, or redesign in mind? Reach out to shape your next web experience.',
  },
] as const;

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#05030D] text-white">
      <main>
        <HeroSection />

        <div className="relative z-10 bg-[#05030D]">
          {ANCHOR_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mx-auto max-w-5xl scroll-mt-24 border-t border-white/[0.06] px-6 py-24 sm:px-10 md:py-32"
            >
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A855F7]">
                {section.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {section.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B8B8C7] sm:text-lg">
                {section.description}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
