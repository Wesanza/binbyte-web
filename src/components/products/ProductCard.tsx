import Link from 'next/link';
import  ProductStatusBadge  from '@/components/ui/ProductStatusBadge';
import type { ProductStatus } from '@/lib/constants';

interface ProductCardProps {
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  category: string;
  href: string;
  featured?: boolean;
}

export function ProductCard({
  name,
  tagline,
  description,
  status,
  category,
  href,
  featured = false,
}: ProductCardProps) {
  if (featured) {
    return (
      <Link
        href={href}
        className="group block col-span-full bg-bb-dark-surface border border-bb-dark-border rounded-2xl overflow-hidden hover:border-bb-fern transition-all duration-300"
      >
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left */}
          <div className="p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <ProductStatusBadge status={status} />
              <span className="text-label font-sans font-medium tracking-wider uppercase text-bb-fern border border-bb-fern/30 px-2.5 py-1 rounded-full">
                {category}
              </span>
            </div>
            <h3 className="font-sans font-bold text-bb-mint text-3xl mb-2">{name}</h3>
            <p className="font-sans text-bb-fern text-sm mb-4 tracking-wide">{tagline}</p>
            <p className="font-sans text-bb-sage-mid text-sm leading-relaxed mb-8">{description}</p>
            <span className="inline-flex items-center gap-2 text-bb-fern font-sans text-sm font-medium group-hover:gap-3 transition-all">
              VIEW PRODUCT →
            </span>
          </div>

          {/* Right — abstract terminal */}
          <div className="bg-bb-dark-bg border-l border-bb-dark-border p-8 lg:p-12 flex items-center justify-center">
            <div className="w-full max-w-sm">
              <div className="bg-bb-dark-surface rounded-xl border border-bb-dark-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-bb-dark-border">
                  <span className="w-3 h-3 rounded-full bg-bb-charcoal" />
                  <span className="w-3 h-3 rounded-full bg-bb-charcoal" />
                  <span className="w-3 h-3 rounded-full bg-bb-forest" />
                  <span className="font-sans text-[10px] text-bb-fern ml-2 tracking-wider">
                    trato.binbyte.co.ke
                  </span>
                </div>
                <div className="p-5 space-y-3 font-sans text-label">
                  <div className="flex justify-between">
                    <span className="text-bb-fern">Today's Revenue</span>
                    <span className="text-bb-mint font-semibold">KES 84,230</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-bb-fern">Transactions</span>
                    <span className="text-bb-mint font-semibold">247</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-bb-fern">Active Locations</span>
                    <span className="text-bb-mint font-semibold">5</span>
                  </div>
                  <div className="h-px bg-bb-dark-border my-2" />
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-bb-forest animate-pulse" />
                    <span className="text-bb-sage-mid">M-PESA STK Push active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex flex-col p-6 bg-bb-dark-surface border border-bb-dark-border rounded-2xl hover:border-bb-fern hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <ProductStatusBadge status={status} />
        <span className="text-[10px] font-sans font-medium tracking-wider uppercase text-bb-fern border border-bb-fern/20 px-2 py-0.5 rounded-full">
          {category}
        </span>
      </div>
      <h3 className="font-sans font-bold text-bb-mint text-xl mb-1">{name}</h3>
      <p className="font-sans text-bb-fern text-xs mb-3 tracking-wide">{tagline}</p>
      <p className="font-sans text-bb-sage-mid text-sm leading-relaxed flex-1">{description}</p>
      <div className="mt-6 flex items-center gap-2 text-bb-fern font-sans text-xs font-medium group-hover:gap-3 transition-all">
        LEARN MORE →
      </div>
    </Link>
  );
}
