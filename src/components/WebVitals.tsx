'use client';

import { useReportWebVitals } from 'next/web-vitals';

/**
 * Story 7.4 — Performance Targets
 * Reports Core Web Vitals (LCP, CLS, INP, FCP, TTFB) to GA4.
 * Mount once in root layout or a client boundary.
 *
 * Targets:
 *   LCP  < 2.5s   ✓ (no hero image; dot grid is pure CSS)
 *   CLS  < 0.1    ✓ (font preload, explicit dimensions)
 *   INP  < 200ms  ✓ (Framer Motion lazy-loaded, minimal JS)
 */
export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `[Web Vitals] ${metric.name}: ${Math.round(metric.value)}${metric.name === 'CLS' ? '' : 'ms'}`,
        metric.rating // 'good' | 'needs-improvement' | 'poor'
      );
    }

    // Send to GA4 if available
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', metric.name, {
        event_category: 'Web Vitals',
        value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
        event_label: metric.id,
        non_interaction: true,
      });
    }
  });

  return null;
}
