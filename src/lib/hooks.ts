/**
 * Shared React hooks — useScrollReveal, useCountUp
 */
"use client";
import { useEffect, useRef, useState, RefObject } from "react";

/**
 * Returns true once the ref element enters the viewport.
 * Disconnects after first trigger (fire-once).
 */
export function useScrollReveal(
  ref: RefObject<Element | null>,
  threshold = 0.15
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);

  return inView;
}

/**
 * Counts a numeric string up from 0 when inView becomes true.
 * Preserves non-numeric suffix (e.g. "99.9%" → suffix "%").
 */
export function useCountUp(
  target: string,
  duration = 1800,
  inView = false
): string {
  const [display, setDisplay] = useState("0");
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;

    const numeric = parseFloat(target.replace(/[^0-9.]/g, ""));
    const suffix  = target.replace(/[0-9.]/g, "");

    if (isNaN(numeric)) { setDisplay(target); return; }

    const start = Date.now();

    const tick = () => {
      const elapsed  = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current  = numeric * eased;

      const formatted = Number.isInteger(numeric)
        ? Math.round(current).toString()
        : current.toFixed(1);
      setDisplay(formatted + suffix);

      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, target, duration]);

  return display;
}
