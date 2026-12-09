import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp, SplitTextHeading } from './animations';
import type { Product } from '../types/product';
import './ProductShowcaseStrip.css';

interface ProductShowcaseStripProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

const SUITE_VISUALS: Record<string, { img: string; bg: string; dot: string }> = {
  'school-erp': {
    img: '/images/showcase-school.jpg?v=2',
    bg: '#eaf0ff',
    dot: '#4f46e5',
  },
  iums: {
    img: '/images/showcase-university.jpg?v=2',
    bg: '#fef5e7',
    dot: '#d97706',
  },
  finance: {
    img: '/images/showcase-finance.jpg?v=2',
    bg: '#e6f7f0',
    dot: '#059669',
  },
  'hr-bridge': {
    img: '/images/showcase-hr.jpg?v=2',
    bg: '#f3edff',
    dot: '#7c3aed',
  },
};

export default function ProductShowcaseStrip({
  products,
  onOpenProduct,
}: ProductShowcaseStripProps) {
  const { t, i18n } = useTranslation();
  const isHindi = Boolean(i18n.language?.startsWith('hi'));
  const suites = products.slice(0, 4);

  return (
    <section aria-label={t('msShowcase.heading')} className="ms-section">
      <div className="ms-container">
        <FadeUp>
          <div className="ms-header">
            <div>
              <span className="mono-badge ms-badge">
                <span className="ms-badge-dot" />
                {t('msShowcase.badge', {
                  defaultValue: isHindi ? '4 मुख्य प्लेटफॉर्म्स' : '4 Core Platforms',
                })}
              </span>
              <h2 className="ms-heading">
                <SplitTextHeading lines={[{ text: t('msShowcase.heading') }]} />
              </h2>
            </div>
            <p className="ms-subtitle">{t('msShowcase.subtitle')}</p>
          </div>
        </FadeUp>

        <div className="ms-grid">
          {suites.map((product, idx) => {
            const visual = SUITE_VISUALS[product.id] ?? {
              img: '/images/showcase-school.jpg?v=2',
              bg: '#eef4ff',
              dot: product.color,
            };

            const cardVars = {
              '--suite-accent': visual.dot,
              '--suite-soft': `${visual.dot}16`,
              '--suite-glow': `${visual.dot}2b`,
            } as CSSProperties;

            const thumbVars = {
              '--thumb-bg': visual.bg,
            } as CSSProperties;

            const suiteCode = `0${idx + 1}`;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={cardVars}
                className="ms-card"
              >
                <div className="ms-thumb" style={thumbVars}>
                  <img
                    src={visual.img}
                    alt={product.shortName}
                    loading="eager"
                    decoding="async"
                    className="ms-thumb-img"
                  />
                  <span className="ms-thumb-index">{suiteCode}</span>
                  {product.stats[0] && (
                    <span className="ms-thumb-stat">
                      <span
                        className="ms-thumb-stat-dot"
                        style={{ backgroundColor: visual.dot }}
                      />
                      <span>{product.stats[0].value}</span>
                    </span>
                  )}
                </div>

                <div className="ms-body">
                  <div>
                    <h3 className="ms-card-title">{product.shortName}</h3>
                    <p className="ms-card-desc">{product.tagline}</p>
                  </div>

                  <div className="ms-cta-wrap">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="ms-cta-btn"
                    >
                      <span>{t('msShowcase.learnMore')}</span>
                      <i className="pi pi-arrow-down ms-cta-icon" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
