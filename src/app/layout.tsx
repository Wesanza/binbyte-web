/**
 * Root Layout — EPIC 1 (Story 1.2) + EPIC 7 (Stories 7.1 & 7.2) + EPIC 8 (Story 8.2)
 *
 * Responsibilities:
 *  - Global metadata + OpenGraph via buildMetadata()
 *  - Viewport / theme-color
 *  - DM Mono font (Google Fonts preconnect)
 *  - Favicon set + web manifest
 *  - JSON-LD Organization schema (root, appears on every page)
 *  - Google Analytics 4 (consent-aware, anonymized IP)
 *  - Persistent shell: AnnouncementBar → Navbar → <main> → Footer
 */
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { buildMetadata }      from '@/lib/metadata';
import { organizationSchema } from '@/lib/structured-data';
import AnnouncementBar        from '@/components/layout/AnnouncementBar';
import Navbar                 from '@/components/layout/Navbar';
import Footer                 from '@/components/layout/Footer';

// ── Default metadata ───────────────────────────────────────────────────────
export const metadata: Metadata = buildMetadata({
  description:
    'BinByte Engineering designs and ships production-grade software platforms for businesses across Africa and beyond — built for the way African markets actually operate.',
  keywords: [
    'SaaS development Kenya',
    'software development Nairobi',
    'African tech studio',
    'custom software Africa',
    'fintech Kenya',
    'M-PESA integration',
  ],
});

// ── Viewport / theme ──────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor:   '#0D1F15',
  width:        'device-width',
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ── Fonts ─────────────────────────────────────────────────── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&display=swap"
          rel="stylesheet"
        /> */}

        <link href="https://fonts.googleapis.com/css2?family=Teko:wght@400;500;600;700&family=Nunito+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>

        {/* ── Favicons & manifest ───────────────────────────────────── */}
        <link rel="icon"             href="/favicon.ico"           sizes="any" />
        <link rel="icon"             href="/icon.svg"              type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest"         href="/site.webmanifest" />

        {/* ── JSON-LD: Organization (EPIC 7 — Story 7.2) ───────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />

        {/* ── Google Analytics 4 (EPIC 8 — Story 8.2) ─────────────── */}
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_path: window.location.pathname,
                    anonymize_ip: true,
                  });
                `,
              }}
            />
          </>
        )}
      </head>

      <body className="min-h-screen antialiased"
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
        <div className="flex min-h-screen flex-col">
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}