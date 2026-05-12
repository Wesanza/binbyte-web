import { motion } from 'motion/react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { ProductCard } from '@/components/ProductCard';
import { staggerChildren, fadeUp, inViewProps } from '@/lib/animations';
import { tokens } from '@/lib/tokens';
import { PRODUCTS } from '@/lib/constants';

/**
 * BB-401–BB-407: ProductsSection
 *
 * BB-401: Section layout — outer CardShell, eyebrow + headline, ProductGrid.
 * BB-402: ProductCard — reusable card with status badge + feature chips (see component file).
 * BB-403: Trato       — blue,   Live,          highlight (top row)
 * BB-404: ByteReach   — teal,   Live,          highlight (top row)
 * BB-405: ByteWear    — purple, Live,          bottom row
 * BB-406: OneTech KE  — slate,  Live,          bottom row
 * BB-407: JobPilot    — amber,  In Development, bottom row
 *
 * Grid layout:
 *   Top row    — 2 highlight cards side by side (md:grid-cols-2)
 *   Bottom row — 3 standard cards (md:grid-cols-3)
 */
export function ProductsSection() {
  const highlightProducts = PRODUCTS.filter((p) => p.highlight);
  const standardProducts  = PRODUCTS.filter((p) => !p.highlight);

  return (
    <section className="mt-10" id="products">
      <SectionContainer>
        {/* BB-401: Outer card shell */}
        <div className={[tokens.cardShell, 'px-8 md:px-16 py-14'].join(' ')}>

          {/* Section header */}
          <motion.div
            variants={staggerChildren}
            {...inViewProps}
            className="flex flex-col gap-4 mb-12"
          >
            <motion.p variants={fadeUp} className={tokens.typography.eyebrow}>
              What We've Built
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-[36px] md:text-[44px] font-medium tracking-tight text-[#0a1b33] leading-[1.1]"
            >
              Our Products
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className={[tokens.typography.body, 'max-w-[520px]'].join(' ')}
            >
              Five production systems shipped for real African businesses —
              each one built in-house, owned end-to-end, and running today.
            </motion.p>
          </motion.div>

          {/* Top row — 2 highlight cards (BB-403 Trato, BB-404 ByteReach) */}
          <motion.div
            variants={staggerChildren}
            {...inViewProps}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5"
          >
            {highlightProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </motion.div>

          {/* Bottom row — 3 standard cards (BB-405 ByteWear, BB-406 OneTech, BB-407 JobPilot) */}
          <motion.div
            variants={staggerChildren}
            {...inViewProps}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {standardProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </motion.div>

        </div>
      </SectionContainer>
    </section>
  );
}
