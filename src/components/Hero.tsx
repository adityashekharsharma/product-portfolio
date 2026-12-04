import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './Hero.css';

const HERO_WORD_GRADIENTS: Record<string, string> = {
  'school-erp': 'linear-gradient(90deg, #1a73e8 0%, #3b82f6 55%, #0ea5e9 100%)',
  iums: 'linear-gradient(90deg, #ea8600 0%, #f59e0b 55%, #fbbf24 100%)',
  finance: 'linear-gradient(90deg, #0d9488 0%, #10b981 55%, #34d399 100%)',
  'hr-bridge': 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 55%, #8b5cf6 100%)',
};

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  const { t } = useTranslation();
  if (!product) return null;
  const word = t(`hero.words.${product.id}`, { defaultValue: product.shortName.toLowerCase() });
  const gradient = HERO_WORD_GRADIENTS[product.id] ?? HERO_WORD_GRADIENTS['school-erp'];

  return (
    <span className="inline-flex items-baseline overflow-hidden align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic pr-2 bg-clip-text text-transparent"
          style={{
            backgroundImage: gradient,
          }}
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

const HERO_GRID_TILES = [
  // Far left & mid-left
  { col: -13, row: 1, duration: 4.8, delay: 0.3 },
  { col: -11, row: 3, duration: 5.6, delay: 1.5 },
  { col: -10, row: 2, duration: 5.2, delay: 0.7 },
  { col: -9, row: 5, duration: 6.1, delay: 2.2 },
  { col: -8, row: 1, duration: 5.4, delay: 1.0 },
  { col: -7, row: 4, duration: 6.4, delay: 2.8 },
  { col: -6, row: 2, duration: 5.0, delay: 0.4 },
  { col: -5, row: 6, duration: 5.8, delay: 1.9 },
  // Center-left & center-right
  { col: -3, row: 1, duration: 5.5, delay: 1.2 },
  { col: -2, row: 3, duration: 6.2, delay: 2.5 },
  { col: 1, row: 2, duration: 5.3, delay: 0.6 },
  { col: 3, row: 1, duration: 5.9, delay: 1.8 },
  { col: 4, row: 4, duration: 6.5, delay: 3.0 },
  // Mid-right & far right
  { col: 6, row: 2, duration: 5.1, delay: 0.9 },
  { col: 7, row: 5, duration: 6.0, delay: 2.1 },
  { col: 8, row: 1, duration: 5.7, delay: 1.3 },
  { col: 9, row: 3, duration: 6.3, delay: 2.7 },
  { col: 10, row: 6, duration: 5.4, delay: 0.5 },
  { col: 11, row: 2, duration: 5.8, delay: 1.6 },
  { col: 13, row: 4, duration: 5.2, delay: 2.4 },
];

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
      <div className="hero-rampay-banner relative w-full pt-32 sm:pt-36 px-4 sm:px-8 pb-0 overflow-hidden">
        {/* Finovia-style light boxy grid pattern + softly animated grid tiles */}
        <div className="hero-boxy-grid pointer-events-none absolute inset-0" aria-hidden="true">
          {HERO_GRID_TILES.map((tile) => (
            <motion.div
              key={`${tile.col}-${tile.row}`}
              animate={{ opacity: [0, 0.95, 0] }}
              transition={{
                duration: tile.duration,
                delay: tile.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hero-grid-tile absolute w-[64px] h-[64px]"
              style={{
                left: `calc(50% - 32px + ${tile.col * 64}px)`,
                top: `${tile.row * 64}px`,
              }}
            />
          ))}
        </div>

        {/* Clean Centered Headline + Subtitle + Single Pill CTA */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.2] mb-6"
            style={{ color: 'var(--ink)', letterSpacing: '0.01em' }}
          >
            {t('hero.titlePrefix')}
            <br />
            <DynamicHeroWord product={currentProduct} /> {t('hero.titleSuffix')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-8"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex justify-center mb-14 sm:mb-16"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3 rounded-full text-sm font-semibold bg-[#1a73e8] text-white hover:bg-[#1557b0] shadow-lg shadow-blue-600/25 inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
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
              <div key={product.id} className={archClass}>
                <motion.button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.2 + idx * 0.07 },
                    y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="hero-rampay-card group w-full text-left rounded-2xl lg:rounded-t-2xl lg:rounded-b-none p-5 cursor-pointer"
                >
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

                  <MinimalCardGraphic productId={product.id} color={product.color} />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
