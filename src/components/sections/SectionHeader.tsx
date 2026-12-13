import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentLine?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  headingId?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  accentLine,
  description,
  align = 'left',
  className = '',
  headingId,
}) => {
  const isCenter = align === 'center';

  return (
    <div
      data-reveal="header"
      className={`${isCenter ? 'mx-auto text-center items-center' : 'text-left items-start'} flex flex-col max-w-3xl ${className}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#100D1D]/70 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C084FC] backdrop-blur-md">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#A855F7] to-[#00D9FF]"
        />
        {eyebrow}
      </span>

      <h2
        id={headingId}
        className="mt-5 font-display font-semibold tracking-[-0.025em] text-white"
        style={{
          fontSize: 'clamp(2rem, 4.2vw, 3.35rem)',
          lineHeight: 1.08,
        }}
      >
        <span className="block">{title}</span>
        {accentLine && (
          <span className="mt-0.5 block bg-gradient-to-r from-[#A855F7] via-[#2563FF] to-[#00D9FF] bg-clip-text text-transparent">
            {accentLine}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-[#B8B8C7] sm:text-lg ${
            isCenter ? 'max-w-2xl' : 'max-w-xl'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
