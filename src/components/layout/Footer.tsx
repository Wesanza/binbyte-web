/* eslint-disable @next/next/no-img-element */
/**
 * EPIC 1 — Story 2.3: Footer — Server Component
 * Responsive rewrite: all content visible on mobile through desktop.
 */
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_LOCATION, PRODUCTS } from "@/lib/constants";
import FooterNewsletter from "./FooterNewsletter";
import FooterNavLink from "./FooterNavLink";

const COMPANY_LINKS = [
  { href: "/about",    label: "About"    },
  { href: "/services", label: "Services" },
  { href: "/contact",  label: "Contact"  },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy"   },
  { href: "/terms",   label: "Terms of Service" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href:  "https://linkedin.com/company/binbyte-engineering",
    icon:  (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href:  "https://twitter.com/binbyteeng",
    icon:  (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.865L1.254 2.25H8.08l4.259 5.633L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bb-mint)" }}>

      {/* ── Main section ── */}
      <div
        className="section-py section-px relative overflow-hidden"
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
        <div className="mx-auto max-w-7xl pb-2">
          <div
            className="rounded-3xl p-6 sm:p-8 md:p-12"
            style={{
              backgroundColor: "var(--bb-dark-surface)",
              border: "1px solid var(--bb-dark-border)",
            }}
          >
            {/* ── Top content: Brand + Nav columns ── */}
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">

              {/* Brand + Newsletter */}
              <div className="flex flex-col gap-8 w-full lg:max-w-xs">
                <div>
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-[17px] font-bold tracking-tight"
                    style={{ color: "var(--bb-mint)" }}
                  >
                    <img src="/binbyte_logo.svg" alt="BinByte logo" className="h-16 w-12" />
                    BINBYTE
                  </Link>
                  <p className="mt-2 text-sm" style={{ color: "var(--bb-sage-mid)" }}>
                    Building for Africa. Scaling for the World.
                  </p>
                </div>

                {/*
                  FooterNewsletter renders an input + button row.
                  The outer div forces it to never exceed the card width,
                  and [&_form]:flex-col [&_form]:gap-2 stacks input above
                  button on mobile so the button never bleeds outside.
                */}
                <div className="w-full max-w-full [&_form]:flex [&_form]:flex-col [&_form]:gap-2 sm:[&_form]:flex-row [&_input]:w-full [&_input]:min-w-0 [&_button]:w-full sm:[&_button]:w-auto [&_button]:shrink-0">
                  <FooterNewsletter />
                </div>
              </div>

              {/* ── Link columns ── */}
              {/* Mobile: flex-col so all 3 sections stack full-width, nothing hidden */}
              {/* sm+: switch to 3-col grid */}
              <div className="flex flex-col gap-8 flex-1 sm:grid sm:grid-cols-3 sm:gap-x-8 sm:gap-y-0">

                {/* Products */}
                <div>
                  <p
                    className="text-label tracking-widest uppercase mb-4"
                    style={{ color: "var(--bb-fern)" }}
                  >
                    Products
                  </p>
                  <ul className="space-y-3">
                    {PRODUCTS.map((p) => (
                      <li key={p.slug} className="wrap-break-word">
                        <FooterNavLink href={`/products/${p.slug}`}>{p.name}</FooterNavLink>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <p
                    className="text-label tracking-widest uppercase mb-4"
                    style={{ color: "var(--bb-fern)" }}
                  >
                    Company
                  </p>
                  <ul className="space-y-3">
                    {COMPANY_LINKS.map((l) => (
                      <li key={l.href}>
                        <FooterNavLink href={l.href}>{l.label}</FooterNavLink>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact — always full width on mobile due to flex-col parent */}
                <div>
                  <p
                    className="text-label tracking-widest uppercase mb-4"
                    style={{ color: "var(--bb-fern)" }}
                  >
                    Contact
                  </p>
                  <ul className="space-y-3">
                    <li className="break-all">
                      <FooterNavLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</FooterNavLink>
                    </li>
                    <li>
                      <span className="text-sm" style={{ color: "var(--bb-sage-mid)" }}>
                        {CONTACT_LOCATION}
                      </span>
                    </li>
                    <li>
                      <span className="text-xs" style={{ color: "var(--bb-mint)" }}>
                        Response within 24h
                      </span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

            {/* ── Inner bottom bar ── */}
            <div
              className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
              style={{ borderColor: "var(--bb-dark-border)" }}
            >
              <p className="text-xs" style={{ color: "var(--bb-mint)" }}>
                © 2026 BinByte Engineering. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="transition-opacity hover:opacity-70"
                    style={{ color: "var(--bb-mint)" }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Pixel art hero — Nairobi skyline ── */}
      <div className="relative overflow-hidden" style={{ minHeight: "200px" }} aria-hidden="true">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 left-0 w-full"
          preserveAspectRatio="xMidYMax slice"
          style={{ opacity: 0.18 }}
        >
          <path
            d="M0,200 L0,160 L60,160 L60,140 L80,140 L80,100 L85,100 L85,90 L90,90 L90,100 L95,100 L95,140
               L110,140 L110,160 L130,160 L130,145 L145,145 L145,120 L148,120 L148,108 L152,108 L152,120
               L155,120 L155,145 L170,145 L170,160 L200,160 L200,130 L210,130 L210,80 L213,80 L213,65
               L217,65 L217,80 L220,80 L220,130 L240,130 L240,160 L270,160 L270,145 L285,145 L285,155
               L300,155 L300,135 L305,135 L305,125 L315,125 L315,135 L320,135 L320,155 L340,155 L340,160
               L380,160 L380,140 L395,140 L395,110 L398,110 L398,95 L402,95 L402,110 L405,110 L405,140
               L420,140 L420,160 L460,160 L460,150 L480,150 L480,120 L490,120 L490,115 L495,110 L500,115
               L500,120 L510,120 L510,150 L530,150 L530,160 L580,160 L580,148 L600,148 L600,128 L605,128
               L605,118 L610,118 L610,128 L620,128 L620,148 L640,148 L640,160 L700,160 L700,145 L720,145
               L720,125 L730,125 L730,115 L735,105 L740,115 L740,125 L750,125 L750,145 L770,145 L770,160
               L820,160 L820,155 L840,155 L840,130 L845,130 L845,115 L850,115 L850,130 L860,130 L860,155
               L880,155 L880,160 L920,160 L920,148 L940,148 L940,135 L944,135 L944,122 L948,122 L948,135
               L952,135 L952,148 L970,148 L970,160 L1010,160 L1010,145 L1030,145 L1030,120 L1033,120
               L1033,105 L1037,105 L1037,120 L1040,120 L1040,145 L1060,145 L1060,160 L1100,160 L1100,152
               L1120,152 L1120,138 L1128,138 L1128,128 L1132,128 L1132,138 L1140,138 L1140,152 L1160,152
               L1160,160 L1200,160 L1200,145 L1220,145 L1220,130 L1224,130 L1224,118 L1228,118 L1228,130
               L1240,130 L1240,145 L1260,145 L1260,160 L1300,160 L1300,150 L1320,150 L1320,132 L1326,132
               L1326,120 L1332,120 L1332,132 L1340,132 L1340,150 L1360,150 L1360,160 L1440,160 L1440,200 Z"
            fill="var(--bb-deep-forest)"
          />
        </svg>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(circle, var(--bb-deep-forest) 1.5px, transparent 1.5px)",
              "radial-gradient(circle, var(--bb-deep-forest) 1px,   transparent 1px)",
            ].join(", "),
            backgroundSize:     "14px 14px, 7px 7px",
            backgroundPosition: "0 0, 3.5px 3.5px",
            opacity:            0.5,
          }}
        />
        <div className="relative flex items-end justify-center pb-4 pt-6">
          <p
            className="select-none font-bold leading-none"
            style={{
              fontSize:      "clamp(56px, 16vw, 186px)",
              letterSpacing: "-0.055em",
              color:         "var(--bb-deep-forest)",
              opacity:       0.7,
            }}
          >
            BINBYTE
          </p>
        </div>
      </div>

      {/* ── Legal bottom bar ── */}
      <div
        className="border-t"
        style={{
          backgroundColor: "var(--bb-mint)",
          borderColor:     "rgba(13,31,21,0.15)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
          <p
            className="text-xs text-center sm:text-left"
            style={{ color: "var(--bb-deep-forest)", opacity: 0.7 }}
          >
            Copyright: 2026 by BinByte Engineering · {CONTACT_LOCATION}
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs transition-opacity hover:opacity-60"
                style={{ color: "var(--bb-deep-forest)" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}