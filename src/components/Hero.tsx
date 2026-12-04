import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './Hero.css';

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  const { t } = useTranslation();
  if (!product) return null;
  const word = t(`hero.words.${product.id}`, { defaultValue: product.shortName.toLowerCase() });

  return (
    <span className="inline-block relative align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic pr-1.5 text-sky-200"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function MiniCardVisual({ productId, color }: { productId: string; color: string }) {
  if (productId === 'iums') {
    return (
      <svg viewBox="0 0 180 46" className="w-full h-11 mt-2.5 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="iumsSparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M0 36 C28 36, 40 18, 65 24 C90 30, 105 12, 130 16 C152 20, 165 8, 180 10 L180 46 L0 46 Z"
          fill="url(#iumsSparkGrad)"
        />
        <motion.path
          d="M0 36 C28 36, 40 18, 65 24 C90 30, 105 12, 130 16 C152 20, 165 8, 180 10"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: 0.3, opacity: 0.6 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  if (productId === 'finance') {
    return (
      <div className="mt-3 flex items-end gap-1.5 h-10" aria-hidden="true">
        {[42, 68, 54, 86, 72, 96].map((pct, i) => (
          <motion.span
            key={pct}
            initial={{ scaleY: 0.4 }}
            animate={{ scaleY: [0.78, 1, 0.85, 1] }}
            transition={{ duration: 3.2, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
            className="flex-1 rounded-t-md origin-bottom"
            style={{
              height: `${pct}%`,
              backgroundColor: i >= 4 ? color : `${color}38`,
            }}
          />
        ))}
      </div>
    );
  }

  if (productId === 'hr-bridge') {
    return (
      <div className="mt-3 space-y-1.5" aria-hidden="true">
        <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
          <span>Payroll &amp; Staff Sync</span>
          <span style={{ color }}>99.4%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <motion.div
            initial={{ width: '40%' }}
            animate={{ width: '92%' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
          />
        </div>
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-medium text-slate-500">GPF, Leave &amp; RTI Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-1.5" aria-hidden="true">
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-lg bg-indigo-50/90 px-2 py-1.5">
          <div className="text-[9px] font-semibold text-indigo-500 uppercase">Apps</div>
          <div className="text-xs font-bold text-slate-900">4 Mobile</div>
        </div>
        <div className="rounded-lg bg-emerald-50/90 px-2 py-1.5">
          <div className="text-[9px] font-semibold text-emerald-600 uppercase">Mode</div>
          <div className="text-xs font-bold text-slate-900">Paperless</div>
        </div>
      </div>
    </div>
  );
}

interface HeroProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export default function Hero({ products, onOpenProduct }: HeroProps) {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language?.startsWith('hi');
  const [headlineIdx, setHeadlineIdx] = useState<number>(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const id = setInterval(() => setHeadlineIdx((i) => (i + 1) % products.length), 2400);
    return () => clearInterval(id);
  }, [products.length]);

  const currentProduct = products[headlineIdx % products.length];
  const heroCards = products.slice(0, 4);

  return (
    <section id="hero" className="relative pt-24 pb-8 px-4 sm:px-6 overflow-hidden">
      <div className="hero-blue-banner relative max-w-7xl mx-auto rounded-[28px] md:rounded-[36px] pt-12 sm:pt-16 px-5 sm:px-10 pb-0 overflow-hidden">
        {/* Decorative architectural glass blocks (Rampay-inspired) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="hero-glass-block absolute -left-8 bottom-10 w-36 h-44 rounded-3xl opacity-65" />
          <div className="hero-glass-block absolute left-20 bottom-28 w-28 h-36 rounded-3xl opacity-45 hidden md:block" />
          <div className="hero-glass-block absolute -right-8 bottom-10 w-36 h-44 rounded-3xl opacity-65" />
          <div className="hero-glass-block absolute right-20 bottom-28 w-28 h-36 rounded-3xl opacity-45 hidden md:block" />
        </div>

        {/* Center Editorial Headline + CTA */}
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-white/15 text-white border border-white/25 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-200" />
              {t('hero.badge')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.12] mb-5 text-white"
            style={{ letterSpacing: '0em' }}
          >
            {t('hero.titlePrefix')}
            <br />
            {!isHindi && t('hero.titleFor') ? `${t('hero.titleFor')} ` : ''}
            <DynamicHeroWord product={currentProduct} />{' '}
            {t('hero.titleSuffix').trimStart()}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-7 text-blue-50/90"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10 sm:mb-12"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 rounded-full text-sm font-semibold bg-white text-slate-900 hover:bg-blue-50 shadow-lg shadow-blue-950/20 flex items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t('hero.exploreCta')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 rounded-full text-sm font-semibold bg-white/12 text-white border border-white/30 hover:bg-white/20 backdrop-blur-md flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t('hero.bookCta')}</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom 4 Aligned Product Preview Cards (All 4 Saral Platforms visible together) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end pb-6 lg:pb-0">
          {heroCards.map((product, idx) => {
            const stat = product.stats[0];
            const isHighlighted = currentProduct?.id === product.id;
            const archOffset = idx === 1 || idx === 2 ? 'lg:-translate-y-3' : 'lg:translate-y-2';

            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.25 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`hero-preview-card group text-left rounded-2xl lg:rounded-t-2xl lg:rounded-b-none p-4 sm:p-5 cursor-pointer ${archOffset}`}
                style={{
                  outline: isHighlighted ? `2px solid ${product.color}` : 'none',
                  outlineOffset: '-2px',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${product.color}18`, color: product.color }}
                    >
                      <i className={`pi ${product.icon} text-xs`} />
                    </span>
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {product.shortName}
                    </span>
                  </div>
                  <i className="pi pi-arrow-up-right text-[11px] text-slate-400 group-hover:text-slate-900 transition-colors shrink-0" />
                </div>

                <div
                  className="text-xl font-bold leading-tight tracking-tight"
                  style={{ color: product.color }}
                >
                  {stat?.value ?? product.shortName}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                  {stat?.label ?? product.category}
                </div>

                <MiniCardVisual productId={product.id} color={product.color} />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
