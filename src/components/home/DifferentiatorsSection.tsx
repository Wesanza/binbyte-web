'use client';

import { useRef, useEffect, useState } from 'react';
import SectionLabel from '@/components/ui/SectionLabel';

const items = [
  {
    num: '01',
    title: 'Built for African Infrastructure',
    desc: "Native M-PESA Daraja integration, Africa's Talking SMS/USSD, local compliance frameworks, and offline-first design. We know the stack that actually runs here.",
  },
  {
    num: '02',
    title: 'Production-Grade from Day One',
    desc: "Multi-tenant architecture, Kubernetes deployments, 99.9% SLA commitments. We don't prototype — we build systems that run in production from launch.",
  },
  {
    num: '03',
    title: 'Full-Stack Ownership',
    desc: 'From database schema design to pixel-perfect UI, we own the entire stack. No handoffs, no gaps — one team responsible for everything.',
  },
  {
    num: '04',
    title: 'African Market Experience',
    desc: "We've solved real last-mile problems: unreliable connectivity, cash-first consumers, multi-currency operations, and SMB operational complexity.",
  },
];

export default function DifferentiatorsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      <div className="relative mx-auto max-w-7xl">

        {/* Section header */}
        <div className="mb-10">
          <SectionLabel>WHY BINBYTE</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.025em', lineHeight: '1.05' }}
            >
              What Makes Us Different.
            </h2>
          </div>
        </div>

        {/* Outer enclosing tray */}
        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: 'rgba(15,30,24,0.04)', boxShadow: '0 2px 8px 0 rgba(15,30,24,0.06)' }}
        >
          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.map((item, i) => (
              <div
                key={i}
                className="group bg-bb-dark-surface border-2 border-bb-dark-border rounded-xl p-7 hover:border-bb-fern transition-all duration-300 cursor-default"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms, border-color 0.3s ease`,
                  boxShadow: '0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)',
                }}
              >
                <div className="font-bold text-bb-forest text-[40px] leading-none mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                  {item.num}
                </div>
                <h3 className="font-semibold text-bb-mint text-lg mb-3">{item.title}</h3>
                <p className="text-bb-sage-mid text-[14px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Tray footer */}
          <div className="mt-3 flex items-center justify-center gap-2 py-3 border-t border-bb-dark-bg/10">
            {/* <svg
              width="14" height="14" viewBox="0 0 14 14" fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 opacity-35"
            >
              <circle cx="7" cy="7" r="6" stroke="rgba(15,30,24,1)" strokeWidth="1.2" />
              <path d="M5 7h4M7 5v4" stroke="rgba(15,30,24,1)" strokeWidth="1.2" strokeLinecap="round" />
            </svg> */}
            <p className=" text-xs text-bb-dark-bg/40 tracking-wide">
              Purpose-built for the African market — infrastructure, experience, and ownership included.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}