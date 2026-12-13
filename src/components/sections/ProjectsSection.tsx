import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Github,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectItem,
  type ProjectPreviewKey,
} from '../../constants/sections';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_IMAGES: Record<
  ProjectPreviewKey,
  { src: string; alt: string; caption: string }
> = {
  'galvin-hero': {
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    alt: 'Iridescent abstract 3D liquid ribbon artwork representing the Galvin Web Studio hero experience',
    caption: 'WebGL · 5-Layer Motion',
  },
  wellness: {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern digital healthcare and wellness interface concept',
    caption: 'Editorial UX · Wellness',
  },
  saas: {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Dark-mode analytics dashboard visualization concept for SaaS teams',
    caption: 'Data UI · Workspace',
  },
  'ai-app': {
    src: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abstract AI neural sculpture concept for creative applications',
    caption: 'Generative · Creative Tool',
  },
};

const ProjectMockup: React.FC<{ previewKey: ProjectPreviewKey }> = ({
  previewKey,
}) => {
  const media = PROJECT_IMAGES[previewKey];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#05030D]">
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      {/* Subtle purple/cyan vignette overlay so photography harmonizes with #05030D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5, 3, 13, 0.20) 0%, rgba(5, 3, 13, 0.08) 45%, rgba(5, 3, 13, 0.72) 100%), radial-gradient(circle at 18% 18%, rgba(121, 40, 255, 0.22), transparent 55%), radial-gradient(circle at 86% 82%, rgba(0, 217, 255, 0.18), transparent 55%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 sm:p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] bg-[#05030D]/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#A855F7] to-[#00D9FF]"
          />
          {media.caption}
        </span>
      </div>
    </div>
  );
};

interface ProjectRowProps {
  project: ProjectItem;
  index: number;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

const ProjectShowcaseRow: React.FC<ProjectRowProps> = ({
  project,
  index,
  isExpanded,
  onToggle,
}) => {
  const isReversed = index % 2 === 1;
  const isLiveInRepo = project.status === 'Live in Repo';
  const detailsId = `project-details-${project.id}`;

  return (
    <article
      data-project-row
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      {/* Visual Mockup Column */}
      <div
        className={`relative ${
          isReversed ? 'lg:order-2 lg:col-span-7' : 'lg:order-1 lg:col-span-7'
        }`}
      >
        <div
          data-parallax-frame
          className="group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#100D1D]/70 p-2 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors duration-300 hover:border-white/[0.22] sm:p-2.5"
        >
          {/* Subtle browser top bar */}
          <div className="flex items-center justify-between px-2.5 pb-2 pt-0.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <span className="text-[10px] font-medium tracking-[0.14em] text-white/35 uppercase">
              {project.status}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08]">
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <ProjectMockup previewKey={project.previewKey} />
            </div>
            {/* Soft glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06]"
            />
          </div>
        </div>
      </div>

      {/* Content Column */}
      <div
        data-project-copy
        className={`flex flex-col items-start ${
          isReversed ? 'lg:order-1 lg:col-span-5' : 'lg:order-2 lg:col-span-5'
        }`}
      >
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-white/[0.12] bg-[#100D1D]/75 px-3 py-1 text-[11px] font-medium tracking-wide text-[#C084FC]">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide ${
              isLiveInRepo
                ? 'border-[#00D9FF]/35 bg-[#00D9FF]/10 text-[#67E8F9]'
                : 'border-white/[0.10] bg-white/[0.04] text-[#B8B8C7]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isLiveInRepo ? 'bg-[#00D9FF]' : 'bg-[#A855F7]/80'
              }`}
            />
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-3.5 text-base leading-relaxed text-[#B8B8C7]">
          {project.description}
        </p>

        {/* Tech tags */}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-white/75"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            onClick={() => onToggle(project.id)}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:border-[#00D9FF]/45 hover:bg-white/[0.10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
          >
            <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isExpanded ? 'rotate-180 text-[#00D9FF]' : ''
              }`}
            />
          </button>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.10] px-4 py-2 text-sm font-medium text-[#B8B8C7] transition-colors duration-200 hover:border-white/[0.24] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
            >
              <Github className="h-4 w-4" />
              <span>View Source</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7928FF] to-[#2563FF] px-4 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030D]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Expandable honest details panel */}
        <div
          id={detailsId}
          role="region"
          aria-label={`${project.title} details`}
          className={`grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
            isExpanded
              ? 'mt-4 grid-rows-[1fr] opacity-100'
              : 'mt-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="rounded-xl border border-white/[0.10] bg-[#100D1D]/80 p-4 text-sm leading-relaxed text-[#B8B8C7]">
              <p>{project.details}</p>
              <a
                href="#contact"
                className="mt-3 inline-flex items-center gap-1.5 font-medium text-[#67E8F9] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-sm"
              >
                <span>Build something similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const header = section.querySelector('[data-reveal="header"]');
      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      const rows = gsap.utils.toArray<HTMLElement>('[data-project-row]', section);
      rows.forEach((row) => {
        const frame = row.querySelector<HTMLElement>('[data-parallax-frame]');
        const copy = row.querySelector<HTMLElement>('[data-project-copy]');

        if (frame) {
          gsap.fromTo(
            frame,
            { opacity: 0, clipPath: 'inset(6% 0% 6% 0% round 16px)' },
            {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'clipPath,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 84%',
                once: true,
              },
            },
          );

          // Gentle vertical parallax (24px total travel, reversible)
          gsap.fromTo(
            frame,
            { y: 24 },
            {
              y: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-[#05030D] py-24 sm:py-28 lg:py-36"
    >
      {/* Subtle section ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[24%] h-[500px] w-[500px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 255, 0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          eyebrow="SELECTED WORK"
          title="Built to Be Experienced."
          description="Our live flagship 3D hero paired with honest studio exploration concepts showing the direction, clarity, and interaction craft we bring to client builds."
          headingId="projects-heading"
        />

        <div className="mt-16 flex flex-col gap-20 lg:mt-20 lg:gap-28">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectShowcaseRow
              key={project.id}
              project={project}
              index={index}
              isExpanded={expandedId === project.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
