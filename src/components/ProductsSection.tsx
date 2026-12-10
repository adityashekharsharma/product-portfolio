import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp, SplitTextHeading } from './animations';
import ProductCard from './ProductCard';
import type { Product } from '../types/product';
import './ProductsSection.css';

const FILTER_KEYS = ['all', 'education', 'finance', 'hr'] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

const PRODUCT_FILTER_MAP: Record<string, FilterKey> = {
  'school-erp': 'education',
  iums: 'education',
  finance: 'finance',
  'hr-bridge': 'hr',
};

interface ProductsSectionProps {
  products: Product[];
  activeFilter?: FilterKey;
  onFilterChange?: (filter: FilterKey) => void;
  highlightedProductId?: string | null;
  onOpenProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductsSection({
  products,
  activeFilter,
  onFilterChange,
  highlightedProductId = null,
  onOpenProduct,
  onRequestDemo,
}: ProductsSectionProps) {
  const { t } = useTranslation();
  const [internalFilter, setInternalFilter] = useState<FilterKey>('all');

  const active = activeFilter ?? internalFilter;
  const setActive = onFilterChange ?? setInternalFilter;

  const filtered =
    active === 'all'
      ? products
      : products.filter((p) => PRODUCT_FILTER_MAP[p.id] === active);

  return (
    <section id="products" className="psection">
      <div className="psection-container">
        <FadeUp>
          <div className="psection-header">
            <div>
              <span className="mono-badge psection-badge">
                <span className="psection-badge-dot" />
                {t('productsSection.badge')}
              </span>
              <h2 className="heading">
                <SplitTextHeading
                  lines={[
                    { text: t('productsSection.titleLine1') },
                    { text: t('productsSection.titleLine2') },
                  ]}
                />
              </h2>
            </div>

            <div className="psection-controls-col">
              <p className="subheading psection-subtitle">{t('productsSection.subtitle')}</p>

              <div className="psection-filter-bar">
                {FILTER_KEYS.map((filterKey) => {
                  const isActive = active === filterKey;
                  return (
                    <button
                      key={filterKey}
                      type="button"
                      onClick={() => setActive(filterKey)}
                      className={`psection-filter-btn ${
                        isActive ? 'psection-filter-btn--active' : ''
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="productFilterPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="psection-filter-pill"
                        />
                      )}
                      <span className="psection-filter-label">
                        {t(`productsSection.filters.${filterKey}`)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Full-Width Showcase Chapters */}
        <div className="psection-chapters-list">
          {filtered.map((product, i) => (
            <Fragment key={product.id}>
              <span
                id={`product-card-${product.id}`}
                className="psection-anchor"
                aria-hidden="true"
              />
              <ProductCard
                product={product}
                index={i}
                isHighlighted={highlightedProductId === product.id}
                onOpenProduct={onOpenProduct}
                onRequestDemo={onRequestDemo}
              />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
