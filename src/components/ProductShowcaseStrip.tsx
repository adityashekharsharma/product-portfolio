import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';
import type { Product } from '../types/product';
import './ProductShowcaseStrip.css';

interface ProductShowcaseStripProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

const THUMB_BG_MAP: Record<string, string> = {
  'school-erp': '#eaf0ff',
  iums: '#fef5e7',
  finance: '#e6f7f0',
  'hr-bridge': '#f3edff',
};

/**
 * Bright, high-craft Microsoft-style UI illustration thumbnails for each of the 4 suites.
 */
function MicrosoftCardThumbnail({ productId }: { productId: string }) {
  if (productId === 'school-erp') {
    return (
      <svg viewBox="0 0 320 200" className="ms-thumb-svg" aria-hidden="true">
        <defs>
          <linearGradient id="msSchoolGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#e0e7ff" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#msSchoolGrad)" />
        <circle cx="255" cy="48" r="56" fill="#6366f1" fillOpacity="0.14" />
        {/* Clean App Window */}
        <rect x="34" y="28" width="205" height="142" rx="12" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" />
        <rect x="48" y="44" width="74" height="10" rx="5" fill="#4f46e5" fillOpacity="0.85" />
        <rect x="48" y="62" width="128" height="7" rx="3.5" fill="#cbd5e1" />
        {/* 3 Mini Metric Cards */}
        <rect x="48" y="84" width="54" height="44" rx="8" fill="#eef2ff" />
        <rect x="110" y="84" width="54" height="44" rx="8" fill="#ecfdf5" />
        <rect x="172" y="84" width="54" height="44" rx="8" fill="#fffbeb" />
        <circle cx="62" cy="98" r="6" fill="#4f46e5" />
        <circle cx="124" cy="98" r="6" fill="#059669" />
        <circle cx="186" cy="98" r="6" fill="#d97706" />
        <rect x="56" y="112" width="36" height="6" rx="3" fill="#4f46e5" fillOpacity="0.35" />
        <rect x="118" y="112" width="36" height="6" rx="3" fill="#059669" fillOpacity="0.35" />
        <rect x="180" y="112" width="36" height="6" rx="3" fill="#d97706" fillOpacity="0.35" />
        {/* Floating Mobile Card */}
        <rect x="218" y="64" width="74" height="114" rx="12" fill="#ffffff" stroke="#a5b4fc" strokeWidth="1.5" />
        <circle cx="255" cy="96" r="16" fill="#10b981" fillOpacity="0.18" />
        <path d="M248 96 l5 5 l10 -10" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="232" y="124" width="46" height="7" rx="3.5" fill="#334155" fillOpacity="0.7" />
        <rect x="236" y="138" width="38" height="6" rx="3" fill="#94a3b8" fillOpacity="0.55" />
      </svg>
    );
  }

  if (productId === 'iums') {
    return (
      <svg viewBox="0 0 320 200" className="ms-thumb-svg" aria-hidden="true">
        <defs>
          <linearGradient id="msIumsGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#ffedd5" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#msIumsGrad)" />
        <circle cx="68" cy="154" r="64" fill="#f59e0b" fillOpacity="0.14" />
        {/* Multi-Campus SSO Portal Card */}
        <rect x="30" y="26" width="260" height="148" rx="14" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
        <rect x="48" y="42" width="88" height="12" rx="6" fill="#d97706" fillOpacity="0.85" />
        <rect x="230" y="42" width="42" height="16" rx="8" fill="#fef3c7" />
        {/* Smooth Cutoff Trend Line */}
        <path
          d="M48 134 C88 128, 114 90, 158 98 C202 106, 224 68, 272 64"
          fill="none"
          stroke="#d97706"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="158" cy="98" r="6" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
        <circle cx="272" cy="64" r="6" fill="#d97706" />
        {/* Campus Badges Row */}
        <rect x="48" y="144" width="66" height="16" rx="8" fill="#fef3c7" />
        <rect x="122" y="144" width="76" height="16" rx="8" fill="#f1f5f9" />
        <rect x="206" y="144" width="66" height="16" rx="8" fill="#ecfdf5" />
      </svg>
    );
  }

  if (productId === 'finance') {
    return (
      <svg viewBox="0 0 320 200" className="ms-thumb-svg" aria-hidden="true">
        <defs>
          <linearGradient id="msFinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#msFinGrad)" />
        <circle cx="268" cy="158" r="62" fill="#059669" fillOpacity="0.14" />
        {/* Ledger Window */}
        <rect x="34" y="28" width="212" height="144" rx="12" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1.5" />
        <rect x="52" y="46" width="84" height="10" rx="5" fill="#059669" fillOpacity="0.85" />
        {/* Growth Bars */}
        <rect x="56" y="122" width="24" height="32" rx="5" fill="#d1fae5" />
        <rect x="92" y="102" width="24" height="52" rx="5" fill="#6ee7b7" />
        <rect x="128" y="84" width="24" height="70" rx="5" fill="#10b981" />
        <rect x="164" y="70" width="24" height="84" rx="5" fill="#059669" />
        {/* Maker-Checker Approval Floating Badge */}
        <rect x="192" y="78" width="96" height="74" rx="12" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
        <circle cx="240" cy="105" r="14" fill="#10b981" fillOpacity="0.16" />
        <path d="M233 105 l5 5 l9 -10" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="212" y="128" width="56" height="8" rx="4" fill="#065f46" fillOpacity="0.7" />
      </svg>
    );
  }

  // HR Bridge thumbnail
  return (
    <svg viewBox="0 0 320 200" className="ms-thumb-svg" aria-hidden="true">
      <defs>
        <linearGradient id="msHrGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ede9fe" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#msHrGrad)" />
      <circle cx="262" cy="48" r="58" fill="#7c3aed" fillOpacity="0.13" />
      {/* Org Post Card */}
      <rect x="34" y="28" width="252" height="144" rx="14" fill="#ffffff" stroke="#ddd6fe" strokeWidth="1.5" />
      {/* Top Employee Node */}
      <circle cx="160" cy="64" r="18" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2" />
      <circle cx="160" cy="60" r="5" fill="#7c3aed" />
      <path d="M150 72 c3 -5 17 -5 20 0" fill="#7c3aed" />
      {/* Connector Branch */}
      <path d="M160 84 V100 M92 100 H228 M92 100 V114 M160 100 V114 M228 100 V114" stroke="#c4b5fd" strokeWidth="2" fill="none" />
      {/* 3 Payroll Cards */}
      <rect x="56" y="114" width="72" height="40" rx="8" fill="#f5f3ff" />
      <rect x="136" y="114" width="72" height="40" rx="8" fill="#ecfdf5" />
      <rect x="216" y="114" width="52" height="40" rx="8" fill="#eff6ff" />
      <rect x="66" y="128" width="52" height="6" rx="3" fill="#7c3aed" fillOpacity="0.45" />
      <rect x="146" y="128" width="52" height="6" rx="3" fill="#059669" fillOpacity="0.55" />
      <rect x="224" y="128" width="36" height="6" rx="3" fill="#2563eb" fillOpacity="0.45" />
    </svg>
  );
}

export default function ProductShowcaseStrip({
  products,
  onOpenProduct,
}: ProductShowcaseStripProps) {
  const { t } = useTranslation();
  const suites = products.slice(0, 4);

  return (
    <section aria-label={t('msShowcase.heading')} className="ms-section">
      <div className="ms-container">
        <FadeUp>
          <div className="ms-header">
            <h2 className="ms-heading">{t('msShowcase.heading')}</h2>
            <p className="ms-subtitle">{t('msShowcase.subtitle')}</p>
          </div>
        </FadeUp>

        <div className="ms-grid">
          {suites.map((product, idx) => {
            const thumbVars = {
              '--thumb-bg': THUMB_BG_MAP[product.id] ?? '#eef4ff',
            } as CSSProperties;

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
                className="ms-card"
              >
                <div className="ms-thumb" style={thumbVars}>
                  <MicrosoftCardThumbnail productId={product.id} />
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
