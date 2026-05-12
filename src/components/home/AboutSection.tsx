'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="section-py section-px relative overflow-hidden bg-background"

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

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className={`grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-0 rounded-2xl overflow-hidden border border-bb-dark-border transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left — light panel */}
          <div className="bg-bb-mint px-10 py-12 flex flex-col justify-between">
            <div>
              <span className="text-label font-mono font-medium tracking-[3px] uppercase text-bb-forest mb-4 block">
                Who We Are
              </span>
              <h2
                className="font-display font-bold text-bb-dark-bg leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}
              >
                Not a Traditional Agency. A Studio That Understands Africa.
              </h2>
              <p className="font-body text-bb-charcoal text-body-md leading-relaxed mb-4">
                BinByte Engineering is a Nairobi-based software studio that builds, operates, and
                scales SaaS platforms for African businesses. We are not a body shop or a project
                agency — we are long-term engineering partners who take ownership of what we build.
              </p>
              <p className="font-body text-bb-charcoal text-body-md leading-relaxed">
                From small businesses in Nairobi to multi-location enterprises across East Africa,
                we build software that survives the realities of the continent — intermittent
                connectivity, M-PESA-first payments, last-mile logistics, and dynamic regulatory
                environments.
              </p>
            </div>

            <Link
              href="/about"
              className="mt-8 self-start font-mono text-sm font-medium tracking-wider uppercase text-bb-forest border-b border-bb-forest/40 pb-0.5 hover:text-bb-deep-forest hover:border-bb-deep-forest transition-colors"
            >
              Learn More About Us →
            </Link>
          </div>

          {/* Right — dark quote panel */}
          <div className="bg-bb-dark-surface px-10 py-12 relative overflow-hidden flex items-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, #417A52 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                opacity: 0.05,
              }}
            />
            <div className="relative z-10 w-full">
              <div
                className="font-mono font-bold text-bb-forest/30 select-none mb-4"
                style={{ fontSize: '80px', lineHeight: '1', fontStyle: 'normal' }}
              >
                &ldquo;
              </div>
              <blockquote
                className="font-mono italic text-bb-mint leading-relaxed mb-6"
                style={{ fontSize: 'clamp(16px, 1.6vw, 22px)' }}
              >
                We do not just write code, we understand the infrastructure, payment systems, and
                operational realities of doing business in Africa.
              </blockquote>
              <div className="border-t border-bb-dark-border pt-5 flex items-center gap-3">
                <span className="font-mono text-bb-sage-mid text-label tracking-wider uppercase">
                  BinByte Engineering, Nairobi
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}