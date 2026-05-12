/**
 * Shared TypeScript interfaces.
 * No `any` types anywhere — all component props must use these.
 */

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export interface NavProduct {
  name: string;
  href: string;
  description: string;
  status: 'live' | 'dev';
}

export interface NavService {
  name: string;
  href: string;
  description: string;
  highlight?: boolean;
}

// ─── Stats strip ─────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
}

// ─── About section ────────────────────────────────────────────────────────────

export interface DifferentiatorCard {
  title: string;
  body: string;
}

// ─── Logo marquee ─────────────────────────────────────────────────────────────

export interface LogoItem {
  id: string;
  name: string;
  /** Path to SVG asset */
  src: string;
  /** Tailwind gradient classes for the hover bg overlay */
  gradient: string;
  hoverGradient: string;
}

// ─── Products ─────────────────────────────────────────────────────────────────

export interface ProductCardProps {
  id: string;
  /** URL-safe identifier used in /products/[slug] routing */
  slug: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  status: 'Live' | 'In Development';
  accentColor: string;
  builtFor?: string[];
  /** Whether this card appears in the top row (larger) */
  highlight: boolean;
}

// ─── Services ─────────────────────────────────────────────────────────────────

export interface CapabilityCard {
  /** Name of lucide-react icon component */
  icon: string;
  title: string;
  body: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface TechPill {
  label: string;
}

// ─── Contact form ─────────────────────────────────────────────────────────────

export interface ContactFormState {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  description: string;
  referralSource: string;
}

export type ContactFormStatus = 'idle' | 'loading' | 'success' | 'error';