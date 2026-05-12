# Epic 7 — SEO & Performance Infrastructure

## What's included

```
epic7/
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← Updated root layout (replace existing)
│   │   ├── sitemap.ts          ← Drop into app/ (serves /sitemap.xml)
│   │   └── robots.ts           ← Drop into app/ (serves /robots.txt)
│   ├── lib/
│   │   ├── metadata.ts         ← Replace existing (or merge)
│   │   ├── structured-data.ts  ← Replace existing (adds new schemas)
│   │   ├── page-metadata.ts    ← Reference: copy exports into each page.tsx
│   │   └── performance.ts      ← Lazy Framer Motion wrappers
│   └── components/
│       └── WebVitals.tsx       ← Mount in layout.tsx for GA4 vitals reporting
├── public/
│   └── site.webmanifest        ← Drop into public/
└── .env.local.example          ← Add missing vars to your .env.local
```

---

## Integration steps

### 1. Replace / merge files

| Epic 7 file | Action |
|---|---|
| `src/app/layout.tsx` | Replace existing — adds GA4, viewport export, webmanifest link |
| `src/app/sitemap.ts` | New file — drop in |
| `src/app/robots.ts` | New file — drop in |
| `src/lib/metadata.ts` | Replace existing |
| `src/lib/structured-data.ts` | Replace existing — adds `localBusinessSchema`, `serviceSchema`, `breadcrumbSchema`, `webPageSchema` |
| `public/site.webmanifest` | New file — drop in |

### 2. Add env vars

Copy missing keys from `.env.local.example` into your `.env.local`:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_string
```

`RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL` should already be set from Epic 6.

### 3. Wire up WebVitals

Add to your root `layout.tsx` body (already done in the provided layout.tsx):

```tsx
import { WebVitals } from '@/components/WebVitals';
// Inside <body>:
<WebVitals />
```

### 4. Per-page metadata (Story 7.3)

Each page already uses `buildMetadata()`. To add Story 7.3 keywords, update each
page's export using the reference blocks in `src/lib/page-metadata.ts`:

```tsx
// e.g. app/products/trato/page.tsx
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Trato — Business Management & POS Platform',
  description: 'Trato is the operating system for East African SMBs...',
  path: '/products/trato',
  keywords: ['POS system Kenya SMB', 'M-PESA POS', 'business management software Kenya'],
});
```

### 5. Add structured data to product & service pages

```tsx
// app/products/trato/page.tsx
import { softwareApplicationSchema } from '@/lib/structured-data';

export default function TratoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            softwareApplicationSchema({
              name: 'Trato',
              description: 'Business Management & POS Platform for East African SMBs',
              applicationCategory: 'BusinessApplication',
              url: '/products/trato',
            })
          ),
        }}
      />
      {/* ... page content */}
    </>
  );
}

// app/services/marketing-growth/page.tsx
import { serviceSchema } from '@/lib/structured-data';

export default function MarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Digital Marketing, SEO & Growth',
              description: 'SEO, Google Ads, Meta Ads, social media management...',
              url: '/services/marketing-growth',
              serviceType: ['SEO', 'Google Ads', 'Social Media Management', 'Email Marketing'],
            })
          ),
        }}
      />
      {/* ... page content */}
    </>
  );
}
```

### 6. Framer Motion — performance (Story 7.4)

Replace direct `motion` imports with the lazy wrappers:

```tsx
// ❌ Before (ships Framer Motion in initial bundle)
import { motion } from 'framer-motion';
<motion.div animate={{ opacity: 1 }}>...</motion.div>

// ✅ After (code-split, ssr: false)
import { LazyMotionDiv } from '@/lib/performance';
<LazyMotionDiv animate={{ opacity: 1 }}>...</LazyMotionDiv>
```

### 7. Google Search Console

1. Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to env — `buildMetadata()` will inject it automatically.
2. After deploying, submit `https://binbyte.co.ke/sitemap.xml` in GSC → Sitemaps.

---

## Story 7.4 — Performance checklist

| Target | Strategy |
|---|---|
| **LCP < 2.5s** | No hero image (dot-grid is pure CSS). Font `preconnect` in `<head>`. |
| **CLS < 0.1** | `next/image` with explicit `width`/`height` on all images. Font preload. |
| **INP < 200ms** | Framer Motion code-split via `LazyMotion*` wrappers (`ssr: false`). |
| **TTFB** | Next.js App Router RSC streaming — components render on server by default. |

Run Lighthouse in Chrome DevTools against localhost to verify before deploying.
