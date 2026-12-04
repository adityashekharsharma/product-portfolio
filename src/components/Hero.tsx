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
    <span className="inline-flex items-baseline overflow-hidden align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic pr-1.5 text-sky-100"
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
      <svg viewBox="0 0 180 44" className="w-full h-11 mt-4 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="rampayIumsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 36 C28 34, 46 18, 72 24 C98 30, 118 12, 146 16 C162 18, 172 10, 180 8 L180 44 L0 44 Z"
          fill="url(#rampayIumsGrad)"
        />
        <path
          d="M0 36 C28 34, 46 18, 72 24 C98 30, 118 12, 146 16 C162 18, 172 10, 180 8"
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
      <div className="mt-4 flex items-end gap-1.5 h-11" aria-hidden="true">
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
      <div className="mt-4 pt-2 space-y-2" aria-hidden="true">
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
    <div className="mt-4 flex items-center gap-2 pt-2" aria-hidden="true">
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
      <div className="hero-rampay-banner relative w-full pt-24 sm:pt-28 px-4 sm:px-8 pb-0 rounded-b-[28px] md:rounded-b-[40px] overflow-hidden">
        {/* Full Stepped Translucent White Card Pattern (Rampay-style skyline behind bottom cards) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Left cascade */}
          <div className="hero-rampay-block absolute left-[1%] bottom-0 w-36 h-44 rounded-t-3xl opacity-50 hidden sm:block" />
          <div className="hero-rampay-block absolute left-[8%] bottom-0 w-40 h-60 rounded-t-3xl opacity-70 hidden md:block" />
          <div className="hero-rampay-block absolute left-[17%] bottom-0 w-44 h-72 rounded-t-3xl opacity-55 hidden lg:block" />
          <div className="hero-rampay-block absolute left-[28%] bottom-0 w-40 h-52 rounded-t-3xl opacity-35 hidden xl:block" />

          {/* Right cascade */}
          <div className="hero-rampay-block absolute right-[1%] bottom-0 w-36 h-44 rounded-t-3xl opacity-50 hidden sm:block" />
          <div className="hero-rampay-block absolute right-[8%] bottom-0 w-40 h-60 rounded-t-3xl opacity-70 hidden md:block" />
          <div className="hero-rampay-block absolute right-[17%] bottom-0 w-44 h-72 rounded-t-3xl opacity-55 hidden lg:block" />
          <div className="hero-rampay-block absolute right-[28%] bottom-0 w-40 h-52 rounded-t-3xl opacity-35 hidden xl:block" />
        </div>

        {/* Clean Centered Headline + Subtitle + Single Pill CTA */}
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.14] mb-4 text-white"
            style={{ letterSpacing: '0em' }}
          >
            {t('hero.titlePrefix')}
            <br />
            <DynamicHeroWord product={currentProduct} /> {t('hero.titleSuffix')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6 text-white/85"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex justify-center mb-10 sm:mb-12"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3 rounded-full text-sm font-semibold bg-white text-slate-900 hover:bg-blue-50 shadow-lg shadow-blue-950/20 inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t('hero.exploreCta')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
          </motion.div>
        </div>

        {/* 4 Clean Minimal Visual Cards Peeking Up from the Bottom (Rampay Style) */}
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end pb-6 lg:pb-0">
          {heroCards.map((product, idx) => {
            const stat = product.stats[0];
            const archClass = idx === 1 || idx === 2 ? 'lg:translate-y-0' : 'lg:translate-y-4';

            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`hero-rampay-card group text-left rounded-2xl lg:rounded-t-2xl lg:rounded-b-none p-5 hover:-translate-y-1 cursor-pointer ${archClass}`}
              >
                <div className="flex items-center gap-2 mb-3">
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

                <div className="text-xl font-bold text-slate-900 leading-tight">
                  {stat?.value ?? product.shortName}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                  {stat?.label ?? product.category}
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
