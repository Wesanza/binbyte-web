/**
 * EPIC 7 — Story 7.3: Target Keywords Per Page
 *
 * Copy the relevant `export const metadata` block into each page.tsx.
 * All pages already import buildMetadata from '@/lib/metadata'.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * USAGE IN ANY PAGE:
 *
 *   import { buildMetadata } from '@/lib/metadata';
 *   export const metadata = buildMetadata({ title, description, path, keywords });
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { buildMetadata } from '@/lib/metadata';

// ── / (Home) ────────────────────────────────────────────────────────────────
export const homeMetadata = buildMetadata({
  title: 'Building for Africa. Scaling for the World.',
  description:
    'BinByte Engineering designs and ships production-grade software platforms for businesses across Africa — built for the way African markets actually operate.',
  path: '/',
  keywords: [
    'SaaS development Kenya',
    'software development Nairobi',
    'African tech studio',
  ],
});

// ── /about ──────────────────────────────────────────────────────────────────
export const aboutMetadata = buildMetadata({
  title: 'About',
  description:
    'We are a Nairobi-based software studio that understands African infrastructure, payment systems, and the operational realities of building businesses here.',
  path: '/about',
  keywords: [
    'software company Nairobi',
    'African tech studio',
    'BinByte Engineering',
  ],
});

// ── /products ───────────────────────────────────────────────────────────────
export const productsMetadata = buildMetadata({
  title: 'Our Products',
  description:
    'Production-grade SaaS platforms built and operated by BinByte Engineering — from POS and CRM to print-on-demand and job matching.',
  path: '/products',
  keywords: [
    'SaaS products Kenya',
    'African software products',
    'business software Nairobi',
  ],
});

// ── /products/trato ─────────────────────────────────────────────────────────
export const tratoMetadata = buildMetadata({
  title: 'Trato — Business Management & POS Platform',
  description:
    'Trato is the operating system for East African SMBs. M-PESA POS, invoicing, inventory, loyalty, and KYC — live across 5+ business locations in Nairobi.',
  path: '/products/trato',
  keywords: [
    'POS system Kenya SMB',
    'M-PESA POS',
    'business management software Kenya',
    'Trato POS Nairobi',
  ],
});

// ── /products/bytereach ─────────────────────────────────────────────────────
export const bytereachMetadata = buildMetadata({
  title: "ByteReach — CRM & Campaign Platform",
  description:
    "ByteReach helps African businesses reach their customers and build real relationships — CRM, SMS campaigns, Africa's Talking integration, and M-PESA billing.",
  path: '/products/bytereach',
  keywords: [
    "CRM East Africa",
    "SMS marketing Kenya",
    "Africa's Talking CRM",
    "customer relationship management Africa",
  ],
});

// ── /products/bytewear ──────────────────────────────────────────────────────
export const bytewearMetadata = buildMetadata({
  title: 'ByteWear — Print-on-Demand Platform',
  description:
    'Design it, print it, ship it. ByteWear is a community-driven print-on-demand platform with a Fabric.js canvas editor and local fulfilment.',
  path: '/products/bytewear',
  keywords: [
    'print on demand Kenya',
    'custom merchandise Africa',
    'ByteWear',
  ],
});

// ── /products/onetech ───────────────────────────────────────────────────────
export const onetechMetadata = buildMetadata({
  title: "OneTech Computers KE — Kenya's Computer Store, Online",
  description:
    "OneTech Computers KE is Kenya's online computer store — full product catalogue, cart, order management, and fast local delivery.",
  path: '/products/onetech',
  keywords: [
    'computer store Kenya',
    'buy laptop Nairobi',
    'OneTech Computers Kenya',
  ],
});

// ── /products/jobpilot ──────────────────────────────────────────────────────
export const jobpilotMetadata = buildMetadata({
  title: 'JobPilot — AI Job Matching Platform',
  description:
    'JobPilot matches the right candidates to the right roles, faster. Currently in development — join the waitlist.',
  path: '/products/jobpilot',
  keywords: [
    'job matching Kenya',
    'AI recruitment Africa',
    'JobPilot waitlist',
  ],
});

// ── /services ───────────────────────────────────────────────────────────────
export const servicesMetadata = buildMetadata({
  title: 'Services',
  description:
    'Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses and scaled for the world.',
  path: '/services',
  keywords: [
    'custom software development Kenya',
    'SaaS development Africa',
    'fintech development Nairobi',
    'software agency Kenya',
  ],
});

// ── /services/fintech-payments ──────────────────────────────────────────────
export const fintechMetadata = buildMetadata({
  title: 'Fintech & Payment Systems',
  description:
    "Payments that work for Africa. M-PESA Daraja STK Push, C2B, B2C, Africa's Talking SMS/USSD, subscription billing, and payment reconciliation.",
  path: '/services/fintech-payments',
  keywords: [
    'M-PESA integration developer',
    'Daraja API Kenya',
    'fintech East Africa',
    "Africa's Talking integration",
  ],
});

// ── /services/marketing-growth ──────────────────────────────────────────────
export const marketingMetadata = buildMetadata({
  title: 'Digital Marketing, SEO & Growth — For African Businesses',
  description:
    'SEO audits, Google Ads, Meta Ads, social media management, email marketing, and content strategy — all tailored for East African markets.',
  path: '/services/marketing-growth',
  keywords: [
    'digital marketing agency Nairobi',
    'SEO Kenya',
    'Google Ads Kenya',
    'social media management Nairobi',
    'content marketing Africa',
  ],
});

// ── /services/saas-development ──────────────────────────────────────────────
export const saasDevelopmentMetadata = buildMetadata({
  title: 'SaaS Platform Development',
  description:
    'End-to-end multi-tenant SaaS platform development — from schema design to pixel-perfect UI, built for African markets and global scale.',
  path: '/services/saas-development',
  keywords: [
    'SaaS development Kenya',
    'multi-tenant SaaS Africa',
    'software development company Nairobi',
  ],
});

// ── /services/infrastructure ────────────────────────────────────────────────
export const infrastructureMetadata = buildMetadata({
  title: 'Infrastructure & DevOps',
  description:
    'Kubernetes, GitOps, ArgoCD, Terraform, and full observability stacks — production-grade infrastructure built for 99.9% uptime.',
  path: '/services/infrastructure',
  keywords: [
    'DevOps Kenya',
    'Kubernetes Africa',
    'cloud infrastructure Nairobi',
  ],
});

// ── /contact ────────────────────────────────────────────────────────────────
export const contactMetadata = buildMetadata({
  title: 'Contact',
  description:
    'Reach out to BinByte Engineering. We build custom software, fintech integrations, and growth systems for African businesses. Every inquiry reviewed personally.',
  path: '/contact',
  keywords: [
    'hire software developers Kenya',
    'software company Nairobi',
    'contact BinByte Engineering',
  ],
});
