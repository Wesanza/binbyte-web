'use client';

import type { ReactNode } from 'react';
import  DotGrid  from '@/components/ui/DotGrid';
import SectionLabel from '@/components/ui/SectionLabel';
import  ProductStatusBadge  from '@/components/ui/ProductStatusBadge';
import  Button  from '@/components/ui/Button';
import type { ProductStatus } from '@/lib/constants';

interface ProductHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  status: ProductStatus;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  secondaryCta?: { label: string; href: string };
  tags?: string[];
  terminalContent?: ReactNode;
}

export function ProductHero({
  eyebrow,
  title,
  titleAccent,
  description,
  status,
  ctaLabel,
  ctaHref,
  ctaExternal,
  secondaryCta,
  tags,
  terminalContent,
}: ProductHeroProps) {
  return (
    <section className="relative bg-bb-dark-bg min-h-130 flex items-center overflow-hidden">
      <DotGrid opacity={0.07} />
      {/* Gradient fade bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-bb-dark-bg to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <SectionLabel>{eyebrow}</SectionLabel>
              <ProductStatusBadge status={status} />
            </div>

            <h1
              className="font-mono font-bold text-bb-mint mb-6 leading-[1.1]"
              style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}
            >
              {titleAccent ? (
                <>
                  {title}{' '}
                  <span className="text-bb-forest">{titleAccent}</span>
                </>
              ) : (
                title
              )}
            </h1>

            <p className="text-bb-sage-mid text-lg leading-relaxed mb-8 max-w-xl font-mono">
              {description}
            </p>

            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-label font-mono font-medium tracking-wider uppercase border border-bb-dark-border text-bb-fern"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <Button
                as="a"
                href={ctaHref}
                variant="primary"
                {...(ctaExternal && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {ctaLabel}
              </Button>
              {secondaryCta && (
                <Button as="a" href={secondaryCta.href} variant="ghost">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>

          {/* Right — terminal/illustration */}
          {terminalContent && (
            <div className="hidden lg:block">
              {terminalContent}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
