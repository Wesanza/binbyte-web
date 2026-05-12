"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function useCountUp(target: number, duration = 1200, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(easeOutExpo(p) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, active]);
  return value;
}

function StatItem({ stat, delay }: { stat: { value: string; label: string }; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const match = stat.value.match(/^(\d+)(.*)$/);
  const numeric = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const count = useCountUp(numeric, 1200, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => { setVisible(true); setActive(true); }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-start text-left"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: "opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <span
        className="font-display text-bb-dark-bg tabular-nums"
        style={{
          fontSize: "clamp(2.2rem, 8vw, 5.5rem)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          marginBottom: "0.4rem",
        }}
      >
        {count}{suffix}
      </span>
      <span
        className="text-bb-sage-mid uppercase leading-snug"
        style={{ fontSize: "clamp(0.58rem, 1.8vw, 0.68rem)", fontWeight: 700, letterSpacing: "0.1em",  }}
      >
        {stat.label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section
      className="bg-bb-mint py-12 sm:py-14  bg-background"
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
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-8">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}