import type { Metadata, Viewport } from 'next';
import './globals.css';
import { buildMetadata }      from '@/lib/metadata';
import { organizationSchema } from '@/lib/structured-data';
import AnnouncementBar        from '@/components/layout/AnnouncementBar';
import Navbar                 from '@/components/layout/Navbar';
import Footer                 from '@/components/layout/Footer';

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

export const viewport: Viewport = {
  themeColor:   '#0D1F15',
  width:        'device-width',
  initialScale: 1,
};

const GTM_ID = 'GTM-KJ38JGZM';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ── Cabinet Grotesk — local variable font ─────────────────── */}
        <link
          rel="preload"
          href="/fonts/CabinetGrotesk_Complete/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* ── Favicons & manifest ───────────────────────────────────── */}
        <link rel="icon"             href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest"         href="/site.webmanifest" />

        {/* ── JSON-LD: Organization ─────────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />

        {/* ── Google Tag Manager — manages GA4 and all other tags ───── */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>

      <body
        className="min-h-screen antialiased"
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
        {/* ── GTM noscript fallback ─────────────────────────────────── */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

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