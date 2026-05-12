'use client';

import { useRef, useEffect, useState } from 'react';
import SectionLabel from '@/components/ui/SectionLabel';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We spend time understanding your business, your users, and the real problem — not just the feature list. Good architecture starts with understanding context.',
  },
  {
    num: '02',
    title: 'Architecture',
    desc: "Data models, API contracts, and infrastructure layout are defined upfront. We don't design on the fly — we think before we build.",
  },
  {
    num: '03',
    title: 'Build',
    desc: "Focused development cycles with regular demos and working software early. You see progress — not Figma files and promises.",
  },
  {
    num: '04',
    title: 'Launch',
    desc: "Full deployment, monitoring setup, and knowledge transfer. We don't disappear after go-live. We make sure things run.",
  },
  {
    num: '05',
    title: 'Support',
    desc: "Ongoing iteration, performance monitoring, and long-term engineering partnership. We're in it for the product's lifetime, not just the project.",
  },
];

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section-py section-px relative overflow-hidden bg-background"
      style={{
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 4px,
          rgba(15, 30, 24, 0.025) 4px,
          rgba(15, 30, 24, 0.025) 5px
        )`,
      }}
    >
      {/* Wavy lines wallpaper */}
      {/* <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }).map((_, i) => {
          const y = i * 55 - 40;
          return (
            <path
              key={i}
              d={`M -300 ${y} C 100 ${y - 35}, 350 ${y + 35}, 650 ${y} S 1050 ${y - 35}, 1350 ${y} S 1700 ${y + 35}, 2000 ${y}`}
              fill="none"
              stroke="rgba(15, 30, 24, 0.12)"
              strokeWidth="1"
            />
          );
        })}
      </svg> */}

      <div className="relative mx-auto max-w-7xl">

        {/* Section header */}
        <div className="mb-10">
          <SectionLabel>HOW WE WORK</SectionLabel>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.025em', lineHeight: '1.05' }}
            >
              From Brief to Shipped. No Surprises.
            </h2>
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="text-sm text-bb-dark-bg/55 leading-relaxed max-w-xs sm:text-right">
                A clear, repeatable process that keeps projects on track and clients in the loop.
              </p>
            </div>
          </div>
        </div>


          {/* Inner card */}
          <div
            className="rounded-xl border-2 border-bb-dark-border bg-bb-dark-surface p-8 md:p-10"
            style={{ boxShadow: '0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)' }}
          >
            <div ref={ref} className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-4.75 top-0 bottom-0 w-px bg-bb-dark-border" />

              <div className="space-y-0">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className="relative flex gap-8 cursor-default"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                      transition: `opacity 0.5s ease ${i * 120}ms, transform 0.5s ease ${i * 120}ms`,
                    }}
                    onMouseEnter={() => setActiveStep(i)}
                    onMouseLeave={() => setActiveStep(null)}
                  >
                    {/* Step circle */}
                    <div className="shrink-0 relative z-10">
                      <div
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          activeStep === i
                            ? 'bg-bb-forest border-bb-forest'
                            : 'bg-bb-dark-bg border-bb-dark-border'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] font-bold transition-colors ${
                            activeStep === i ? 'text-bb-mint' : 'text-bb-sage-mid'
                          }`}
                        >
                          {step.num}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`pb-10 pt-1.5 flex-1 border-l-2 pl-8 -ml-px transition-all duration-300 ${
                        activeStep === i ? 'border-bb-forest' : 'border-transparent'
                      }`}
                    >
                      <h3
                        className={`font-mono font-semibold text-lg mb-2 transition-colors duration-200 ${
                          activeStep === i ? 'text-white' : 'text-bb-mint'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`font-mono text-sm leading-relaxed max-w-xl transition-colors duration-200 ${
                          activeStep === i ? 'text-bb-sage-mid' : 'text-bb-sage-mid/50'
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

      </div>
    </section>
  );
}