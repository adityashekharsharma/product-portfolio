import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';
import ProductCard from './ProductCard';
import type { Product } from '../types/product';

const FILTER_KEYS = ['all', 'education', 'finance', 'hr'] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

const PRODUCT_FILTER_MAP: Record<string, FilterKey> = {
  'school-erp': 'education',
  iums: 'education',
  finance: 'finance',
  'hr-bridge': 'hr',
};

interface ProductsSectionProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductsSection({
  products,
  onOpenProduct,
  onRequestDemo,
}: ProductsSectionProps) {
  const { t } = useTranslation();
  const [active, setActive] = useState<FilterKey>('all');

  const filtered =
    active === 'all'
      ? products
      : products.filter((p) => PRODUCT_FILTER_MAP[p.id] === active);

  return (
    <section
      id="products"
      className="relative py-20 md:py-28 px-6 border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
            <div className="lg:col-span-6">
              <span className="mono-badge mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                {t('productsSection.badge')}
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold leading-[1.06]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                {t('productsSection.titleLine1')}
                <br />
                {t('productsSection.titleLine2')}
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col lg:items-end gap-5">
              <p
                className="text-sm sm:text-base leading-relaxed lg:text-right max-w-md"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t('productsSection.subtitle')}
              </p>

              <div
                className="p-1.5 rounded-full inline-flex flex-wrap sm:flex-nowrap items-center gap-1 self-start lg:self-end"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                {FILTER_KEYS.map((filterKey) => {
                  const isActive = active === filterKey;
                  return (
                    <button
                      key={filterKey}
                      onClick={() => setActive(filterKey)}
                      className="relative px-3 py-1.5 rounded-full text-[11px] font-mono-tag uppercase tracking-wider font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer"
                      style={{
                        color: isActive ? 'var(--pill-ink)' : 'var(--ink-muted)',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="productFilterPill"
                          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: 'var(--pill-bg)' }}
                        />
                      )}
                      <span className="relative z-10">{t(`productsSection.filters.${filterKey}`)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Full-Width Sticky Stacking Cards (scales to any number of products) */}
        <div className="space-y-8 pb-8">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              total={filtered.length}
              onOpenProduct={onOpenProduct}
              onRequestDemo={onRequestDemo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
