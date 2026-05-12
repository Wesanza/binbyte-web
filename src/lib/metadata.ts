import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://binbyte.co.ke';
const SITE_NAME = 'BinByte Engineering';
const DEFAULT_DESCRIPTION =
  'Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses and scaled for the world.';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string[];
}

/**
 * Story 7.1 — Core SEO Setup
 * Central metadata helper used on every page.
 * Produces title template, OG tags, Twitter card, and canonical URL.
 */
export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  keywords = [],
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Building for Africa`;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    // ── Title ──────────────────────────────────────────────
    title: {
      default: fullTitle,
      template: `%s | ${SITE_NAME}`,
    },

    // ── Description ────────────────────────────────────────
    description,

    // ── Keywords ───────────────────────────────────────────
    ...(keywords.length > 0 && { keywords }),

    // ── Canonical ──────────────────────────────────────────
    alternates: {
      canonical: canonicalUrl,
    },

    // ── OpenGraph ──────────────────────────────────────────
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_KE',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },

    // ── Twitter / X ────────────────────────────────────────
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },

    // ── Robots ─────────────────────────────────────────────
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },

    // ── Verification (add values via env when ready) ───────
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      },
    }),
  };
}
