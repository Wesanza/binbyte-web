'use client';

import Link from 'next/link';
import SectionLabel from '@/components/ui/SectionLabel';

export default function CTASection() {
  return (
    <section
      className="section-py section-px relative overflow-hidden bg-background"
      // style={{
      //   backgroundImage: `repeating-linear-gradient(
      //     -45deg,
      //     transparent,
      //     transparent 4px,
      //     rgba(15, 30, 24, 0.025) 4px,
      //     rgba(15, 30, 24, 0.025) 5px
      //   )`,
      // }}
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
          <SectionLabel>START A PROJECT</SectionLabel>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.025em', lineHeight: '1.05' }}
            >
              Let us Build Something Together.
            </h2>
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="text-sm text-bb-dark-bg/55 leading-relaxed max-w-xs sm:text-right">
                We review every submission personally and respond within 24 hours.
              </p>
            </div>
          </div>
        </div>


          <div
            className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-xl border-2 border-bb-dark-border"
            style={{ boxShadow: '0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)' }}
          >
            {/* Left — light panel */}
            <div className="bg-bb-mint px-10 py-12 flex flex-col justify-between">
              <div>
                <p className=" text-bb-charcoal text-body-md leading-relaxed mb-8 max-w-sm">
                  Tell us about your project. We review every submission personally and respond within 24 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint  text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
                >
                  Send Inquiry →
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center  text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full border border-bb-forest text-bb-forest hover:bg-bb-sage-light transition-colors"
                >
                  View Services
                </Link>
              </div>
            </div>

            {/* Right — dark stats panel */}
            <div className="bg-bb-dark-surface px-10 py-12 relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #417A52 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.05,
                }}
              />
              <div className="relative z-10">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5 text-center">
                    <div className=" font-bold text-bb-mint text-3xl mb-1">15+</div>
                    <div className=" text-bb-sage-mid text-xs tracking-wide">Production systems shipped</div>
                  </div>
                  <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5 text-center">
                    <div className=" font-bold text-bb-mint text-3xl mb-1">99.9%</div>
                    <div className=" text-bb-sage-mid text-xs tracking-wide">Uptime across live platforms</div>
                  </div>
                </div>

                {/* Mini testimonial */}
                <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5">
                  <p className=" text-bb-sage-mid text-body-sm italic leading-relaxed mb-3">
                    They built our entire system in 8 weeks. It handles 500+ daily M-PESA transactions without a single issue.
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-bb-forest flex items-center justify-center">
                      <span className=" font-bold text-bb-mint text-[9px]">JK</span>
                    </div>
                    <div>
                      <div className=" text-bb-mint text-xs font-semibold">James Kamau</div>
                      <div className=" text-bb-sage-mid text-[10px]">Operations Director, RetailCo Kenya</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

      </div>
    </section>
  );
}