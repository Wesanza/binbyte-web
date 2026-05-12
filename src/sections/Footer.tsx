import { SectionContainer } from '@/components/ui/SectionContainer';
import { PRODUCTS } from '@/lib/constants';

// ─── Link group data ──────────────────────────────────────────────────────────

const COMPANY_LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy',  href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

// ─── Shared link class ────────────────────────────────────────────────────────

const linkCls =
  'font-sans text-[13px] text-white/60 hover:text-white transition-colors duration-150';

// ─── BB-605: Footer ───────────────────────────────────────────────────────────

/**
 * BB-605: Footer — full-width, not a card.
 *
 * Background: #0a1b33 (primaryDark)
 * Layout:
 *   Left   — tagline in font-display
 *   Centre — three link groups: Products · Company · Legal
 *   Right  — copyright line
 * Top border: border-t border-white/10
 *
 * Rendered outside SectionContainer in App.tsx (full bleed).
 */
export function Footer() {
  const productLinks = PRODUCTS.map((p) => ({ label: p.name, href: `#${p.id}` }));

  return (
    <footer className="bg-[#0a1b33] border-t border-white/10 mt-10">
      <SectionContainer className="py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

          {/* Left — brand tagline */}
          <div className="flex flex-col gap-4 md:col-span-1">
            {/* Logo mark + wordmark */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-white text-[13px]">✦</span>
              </div>
              <span className="font-display text-[15px] font-medium text-white">
                BinByte Engineering
              </span>
            </div>

            <p className="font-display text-[13px] text-white/50 leading-relaxed max-w-[220px]">
              Building SaaS that actually works for African businesses.
            </p>
          </div>

          {/* Centre left — Products */}
          <div className="flex flex-col gap-4">
            <p className="font-sans text-[11px] font-semibold tracking-widest text-white/30 uppercase">
              Products
            </p>
            <ul className="flex flex-col gap-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkCls}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Centre right — Company */}
          <div className="flex flex-col gap-4">
            <p className="font-sans text-[11px] font-semibold tracking-widest text-white/30 uppercase">
              Company
            </p>
            <ul className="flex flex-col gap-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkCls}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Legal + copyright */}
          <div className="flex flex-col gap-4">
            <p className="font-sans text-[11px] font-semibold tracking-widest text-white/30 uppercase">
              Legal
            </p>
            <ul className="flex flex-col gap-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkCls}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom rule + copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="font-sans text-[12px] text-white/40">
            © 2026 BinByte Engineering. All rights reserved. Nairobi, Kenya.
          </p>
          <p className="font-sans text-[12px] text-white/30">
            Built in Nairobi. Deployed globally.
          </p>
        </div>
      </SectionContainer>
    </footer>
  );
}
