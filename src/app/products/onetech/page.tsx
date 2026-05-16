import { buildMetadata } from "@/lib/metadata";
import { PRODUCTS } from "@/lib/constants";
import SectionLabel from "@/components/ui/SectionLabel";

const product = PRODUCTS.find((p) => p.slug === "onetech")!;

export const metadata = buildMetadata({
  title: product.name,
  description: product.description,
  path: "/products/onetech",
});

export default function ProductPage() {

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pt-16 pb-20">



        <h1
          className="mt-2 mb-4 font-display font-bold text-bb-dark-bg leading-none"
          style={{ fontSize: "clamp(48px, 7vw, 96px)", letterSpacing: "-0.04em" }}
        >
          {product.name}
        </h1>

        <p
          className="font-display font-bold text-bb-forest mb-6"
          style={{ fontSize: "clamp(18px, 2.5vw, 28px)", letterSpacing: "-0.02em", lineHeight: "1.2" }}
        >
          {product.tagline}
        </p>

        <p className="font-sans text-sm text-bb-charcoal leading-relaxed max-w-lg mb-10">
          {product.description}
        </p>

        <div className="flex flex-wrap items-center gap-5 mb-20">
          
           <a href="https://onetech.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint font-sans text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
          >
            Visit OneTech ↗
          </a>
          
          <a  href="/contact"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide"
            style={{ color: "var(--bb-forest)", textDecoration: "underline", textUnderlineOffset: "4px" }}
          >
            CONTACT SALES
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--bb-forest)", color: "var(--bb-mint)" }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>

        {product.features?.length > 0 && (
          <>
            <div className="mb-4">
              <SectionLabel>Key Features</SectionLabel>
            </div>

            <div
              className="rounded-2xl border-2 border-dark-surface"
              // style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
            >
              <div className="flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border-2 border-dark-surface bg-bb-mint px-4 py-1.5 font-sans text-xs text-bb-dark-bg/70"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {(product?.builtFor?.length ?? 0) > 0 && (
          <>
            <div className="mb-4">
              <SectionLabel>Built For</SectionLabel>
            </div>
            <div
              className="rounded-2xl border-2 border-dark-surface p-5"
              style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
            >
              <div className="flex flex-wrap gap-2">
                {product?.builtFor?.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border-2 border-dark-surface bg-bb-mint px-4 py-1.5 font-sans text-xs text-bb-forest"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </section>
  );
}