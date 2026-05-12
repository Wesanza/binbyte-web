import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import { PRODUCTS } from "@/lib/constants";

export default function ProductsSection() {
  const [featured, ...rest] = PRODUCTS;

  return (
    <section
      className="section-py section-px relative overflow-hidden bg-background"

    >
      <div className="relative mx-auto max-w-7xl">

        {/* Section header */}
        <div className="mb-4">
          <SectionLabel>Our Products</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 52px)", letterSpacing: "-0.025em", lineHeight: "1.05" }}
            >
              Platforms We Build and Operate.
            </h2>
          </div>
        </div>

        {/* Outer enclosing tray */}
        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)", boxShadow: "0 2px 8px 0 rgba(15,30,24,0.06)" }}
        >

          {/* Featured card */}
          <Link
            href={`/products/${featured.slug}`}
            className="group mb-2 flex flex-col overflow-hidden rounded-xl border-2 border-bb-dark-border bg-bb-dark-surface transition-all duration-300 hover:border-bb-fern md:flex-row"
            style={{ boxShadow: "0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)" }}
          >
            <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-bb-mint">{featured.name}</h3>
                </div>
                <p className="mb-2 text-sm font-medium text-bb-fern">{featured.tagline}</p>
                <p className="mb-6 text-sm text-bb-sage-mid leading-relaxed max-w-lg">
                  {featured.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {featured.features.slice(0, 4).map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-bb-dark-border px-3 py-1 text-xs text-bb-sage-mid"
                    >
                      {f}
                    </span>
                  ))}
                  <span className="rounded-full border border-bb-dark-border px-3 py-1 text-xs text-bb-dark-border">
                    +{featured.features.length - 4} more
                  </span>
                </div>
              </div>
              <div className="mt-8">
                <span className="text-sm font-medium text-bb-fern group-hover:text-bb-mint transition-colors">
                  VIEW PRODUCT →
                </span>
              </div>
            </div>

            {/* Abstract UI illustration */}
            <div className="flex min-h-50 w-full items-center justify-center bg-bb-dark-bg p-8 md:w-96">
              <div className="w-full max-w-xs space-y-2 rounded-2xl border border-bb-dark-border bg-bb-dark-surface p-4">
                <div className="mb-3 flex items-center gap-2">
                  <div className="h-2 w-16 rounded bg-bb-dark-border" />
                </div>
                {[80, 60, 90, 45, 70].map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="h-1.5 rounded bg-bb-dark-border" style={{ width: `${w}%` }} />
                    <div className="ml-auto h-1.5 w-8 rounded bg-bb-forest/40" />
                  </div>
                ))}
                <div className="mt-4 rounded-xl bg-bb-forest/20 px-3 py-2 text-center text-xs text-bb-fern">
                  KES 0.00 → M-PESA ✓
                </div>
              </div>
            </div>
          </Link>

          {/* Product grid */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col rounded-xl border-2 border-bb-dark-border bg-bb-dark-surface p-6 transition-all duration-300 hover:border-bb-fern"
                style={{ boxShadow: "0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)" }}
              >
                <div className="mb-4 flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-bb-mint leading-tight">
                    {product.name}
                  </h3>
                </div>
                <p className="mb-4 text-xs text-bb-fern">{product.tagline}</p>
                <p className="flex-1 text-xs text-bb-sage-mid leading-relaxed line-clamp-3">
                  {product.description}
                </p>
                <span className="mt-6 text-xs font-medium text-bb-fern group-hover:text-bb-mint transition-colors">
                  VIEW →
                </span>
              </Link>
            ))}
          </div>

          {/* Tray footer */}
            <div className="mt-3 flex items-center justify-between gap-2 py-3 px-2 border-t border-bb-dark-bg/10">
              <div className="flex items-center gap-2">
                <p className=" text-xs text-bb-dark-bg/40 tracking-wide">
                  Production-grade software we have shipped and continue to run.
                </p>
              </div>

              <Link
                href="/products"
                className=" text-xs font-medium text-bb-forest hover:text-bb-dark-bg transition-colors shrink-0"
              >
                ALL PRODUCTS →
              </Link>
            </div>

        </div>{/* end outer tray */}

      </div>
    </section>
  );
}