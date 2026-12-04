import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './Hero.css';

const HERO_WORD_COLORS: Record<string, string> = {
  'school-erp': '#7dd3fc',
  iums: '#fde047',
  finance: '#6ee7b7',
  'hr-bridge': '#fed7aa',
};

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  const { t } = useTranslation();
  if (!product) return null;
  const word = t(`hero.words.${product.id}`, { defaultValue: product.shortName.toLowerCase() });
  const wordColor = HERO_WORD_COLORS[product.id] ?? '#fde047';

  return (
    <span className="inline-flex items-baseline overflow-hidden align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block pr-1.5"
          style={{ color: wordColor }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function MinimalCardGraphic({ productId, color }: { productId: string; color: string }) {
  if (productId === 'iums') {
    return (
      <svg viewBox="0 0 180 40" className="w-full h-10 mt-3.5 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="rampayIumsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 32 C28 30, 46 16, 72 22 C98 28, 118 10, 146 14 C162 16, 172 8, 180 6 L180 40 L0 40 Z"
          fill="url(#rampayIumsGrad)"
        />
        <path
          d="M0 32 C28 30, 46 16, 72 22 C98 28, 118 10, 146 14 C162 16, 172 8, 180 6"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (productId === 'finance') {
    return (
      <div className="mt-3.5 flex items-end gap-1.5 h-10" aria-hidden="true">
        {[40, 66, 52, 84, 70, 96].map((h, i) => (
          <span
            key={h}
            className="flex-1 rounded-t-md"
            style={{
              height: `${h}%`,
              backgroundColor: i >= 4 ? color : `${color}30`,
            }}
          />
        ))}
      </div>
    );
  }

  if (productId === 'hr-bridge') {
    return (
      <div className="mt-3.5 pt-2 space-y-2" aria-hidden="true">
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full w-4/5 rounded-full" style={{ backgroundColor: color }} />
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full w-3/5 rounded-full"
            style={{ backgroundColor: `${color}55` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3.5 flex items-center gap-2 pt-2" aria-hidden="true">
      <span
        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold"
        style={{ backgroundColor: `${color}14`, color }}
      >
        4 Mobile Apps
      </span>
      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700">
        Paperless
      </span>
    </div>
  );
}

interface HeroProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export default function Hero({ products, onOpenProduct }: HeroProps) {
  const { t } = useTranslation();
  const [headlineIdx, setHeadlineIdx] = useState<number>(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const id = setInterval(() => setHeadlineIdx((i) => (i + 1) % products.length), 2600);
    return () => clearInterval(id);
  }, [products.length]);

  const currentProduct = products[headlineIdx % products.length];
  const heroCards = products.slice(0, 4);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="hero-rampay-banner relative w-full pt-28 sm:pt-32 pb-12 sm:pb-14 px-4 sm:px-6 overflow-hidden">
        {/* Subtle Architectural Grid */}
        <div className="hero-subtle-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* Clean Centered Modern Sans-Serif Headline + Subtitle + Dual CTAs */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-white/12 text-blue-100 border border-white/20 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t('hero.badge')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.14] tracking-tight mb-5 text-white"
          >
            {t('hero.titlePrefix')}
            <br />
            <DynamicHeroWord product={currentProduct} /> {t('hero.titleSuffix')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-8 text-blue-100/90"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3 rounded-full text-sm font-semibold bg-white text-slate-900 hover:bg-blue-50 shadow-lg shadow-blue-950/25 inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t('hero.exploreCta')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3 rounded-full text-sm font-semibold bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t('hero.bookCta')}</span>
            </button>
          </motion.div>
        </div>

        {/* 4 Floating Full-Width Cards Aligned to max-w-7xl (matching Navbar width) */}
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {heroCards.map((product, idx) => {
            const stat = product.stats[0];
            const isHighlighted = currentProduct?.id === product.id;

            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.18 + idx * 0.06 },
                  y: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                }}
                className="hero-rampay-card group w-full text-left rounded-2xl p-5 flex flex-col justify-between cursor-pointer"
                style={{
                  outline: isHighlighted ? `2px solid ${product.color}` : 'none',
                  outlineOffset: '-2px',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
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
                    <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-slate-900 text-slate-500 group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                      <i className="pi pi-arrow-up-right text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </span>
                  </div>

                  <div className="text-xl font-bold text-slate-900 leading-tight">
                    {stat?.value ?? product.shortName}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                    {stat?.label ?? product.category}
                  </div>
                </div>

                <MinimalCardGraphic productId={product.id} color={product.color} />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
