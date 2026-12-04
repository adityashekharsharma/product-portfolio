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
    <section id="hero" className="relative pt-24 pb-6 overflow-hidden">
      <div className="hero-blue-banner relative w-full pt-12 sm:pt-16 px-4 sm:px-8 pb-8 lg:pb-0 overflow-hidden">
        {/* Decorative architectural glass blocks (Rampay-inspired) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="hero-glass-block absolute -left-8 bottom-10 w-40 h-48 rounded-3xl opacity-65" />
          <div className="hero-glass-block absolute left-24 bottom-28 w-32 h-40 rounded-3xl opacity-45 hidden md:block" />
          <div className="hero-glass-block absolute -right-8 bottom-10 w-40 h-48 rounded-3xl opacity-65" />
          <div className="hero-glass-block absolute right-24 bottom-28 w-32 h-40 rounded-3xl opacity-45 hidden md:block" />
        </div>

        {/* Center Editorial Headline + CTA */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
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
            className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.12] mb-5 text-white"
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

        {/* Bottom 4 Self-Explanatory Product Preview Cards (Full container width, all 4 visible) */}
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {heroCards.map((product, idx) => {
            const stat = product.stats[0];
            const isHighlighted = currentProduct?.id === product.id;

            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.22 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hero-preview-card group text-left rounded-2xl lg:rounded-t-2xl lg:rounded-b-none p-5 flex flex-col justify-between cursor-pointer"
                style={{
                  outline: isHighlighted ? `2px solid ${product.color}` : 'none',
                  outlineOffset: '-2px',
                }}
              >
                <div>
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
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: `${product.color}14`, color: product.color }}
                    >
                      {stat?.value ?? product.category}
                    </span>
                  </div>

                  {/* Self-explanatory one-line summary of what this product does */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">
                    {product.tagline}
                  </p>
                </div>

                {/* Key real capabilities so visitor immediately understands what Saral does */}
                <div className="space-y-1.5 pt-2.5 border-t border-slate-100">
                  {product.features.slice(0, 2).map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-1.5 text-[11px] font-medium text-slate-700"
                    >
                      <i
                        className="pi pi-check-circle text-[10px] shrink-0"
                        style={{ color: product.color }}
                      />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
