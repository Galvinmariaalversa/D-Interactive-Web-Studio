import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../constants/sections';
import { SectionHeader } from './SectionHeader';
import { useSectionMotion } from './useSectionMotion';

const FaqSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  useSectionMotion(sectionRef, { y: 20, stagger: 0.06, duration: 0.65 });

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#05030D] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(121, 40, 255, 0.11), transparent 70%), radial-gradient(ellipse 40% 35% at 85% 65%, rgba(0, 217, 255, 0.06), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          headingId="faq-heading"
          eyebrow="COMMON QUESTIONS"
          title="Everything You Need to Know."
          align="center"
        />

        <div className="mt-14 space-y-3.5 sm:mt-16">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                data-reveal="faq-item"
                className={`group relative rounded-2xl p-[1px] transition-all duration-300 ${
                  isOpen
                    ? 'bg-gradient-to-r from-[#7928FF]/65 via-[#2563FF]/50 to-[#00D9FF]/55 shadow-[0_0_28px_-8px_rgba(121,40,255,0.45)]'
                    : 'bg-white/[0.09] hover:bg-white/[0.16]'
                }`}
              >
                <div className="overflow-hidden rounded-[15px] bg-[#0B0816]/95 backdrop-blur-md">
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#00D9FF] sm:px-7 sm:py-6"
                    >
                      <span className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 shrink-0 font-display text-xs font-medium tracking-[0.14em] transition-colors duration-300 sm:mt-0 ${
                            isOpen ? 'text-[#00D9FF]' : 'text-[#A855F7]/75'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-display text-[15px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-200 sm:text-[17px] ${
                            isOpen ? 'text-white' : 'text-white/90 group-hover:text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'border-[#00D9FF]/45 bg-gradient-to-br from-[#7928FF]/25 to-[#00D9FF]/15 text-[#00D9FF]'
                            : 'border-white/[0.12] bg-white/[0.03] text-[#B8B8C7] group-hover:border-white/[0.24] group-hover:text-white'
                        }`}
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 pl-12 pr-6 text-sm leading-relaxed text-[#B8B8C7] sm:px-7 sm:pb-7 sm:pl-[3.85rem] sm:pr-14 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
