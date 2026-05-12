'use client';

import SectionLabel  from '@/components/ui/SectionLabel';

export interface Feature {
  icon: string;
  title: string;
  description: string;
  accent?: boolean;
}

interface ProductFeaturesProps {
  eyebrow?: string;
  title: string;
  description?: string;
  features: Feature[];
  columns?: 2 | 3;
}

export function ProductFeatures({
  eyebrow = 'FEATURES',
  title,
  description,
  features,
  columns = 3,
}: ProductFeaturesProps) {
  const gridCols = columns === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2';

  return (
    <section className="bg-bb-dark-bg py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          {eyebrow && <SectionLabel className="mb-4 block">{eyebrow}</SectionLabel>}
          <h2
            className="font-mono font-bold text-bb-mint mb-4 leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            {title}
          </h2>
          {description && (
            <p className="text-bb-sage-mid text-base leading-relaxed max-w-2xl font-mono">
              {description}
            </p>
          )}
        </div>

        <div className={`grid grid-cols-1 ${gridCols} gap-6`}>
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`group p-6 rounded-2xl border transition-all duration-300 hover:border-bb-fern hover:-translate-y-1 ${
                feature.accent
                  ? 'bg-bb-dark-surface border-bb-forest/40'
                  : 'bg-bb-dark-surface border-bb-dark-border'
              }`}
            >
              <div className="text-2xl mb-4">{feature.icon}</div>
              <h3 className="font-mono font-semibold text-bb-mint text-base mb-2">
                {feature.title}
              </h3>
              <p className="font-mono text-bb-sage-mid text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
