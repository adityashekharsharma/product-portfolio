import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, type MouseEvent } from 'react';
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic pr-1.5 text-sky-300"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function LivePlatformSimulator({
  product,
  isHindi,
  onOpenProduct,
}: {
  product: Product;
  isHindi: boolean;
  onOpenProduct: (id: string) => void;
}) {
  const stats = product.stats.slice(0, 3);

  return (
    <div className="hero-simulator-shell rounded-3xl p-5 sm:p-6 relative overflow-hidden">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${product.color}28`, color: '#ffffff' }}
          >
            <i className={`pi ${product.icon} text-[11px]`} />
          </span>
          <span className="text-xs font-semibold text-white truncate">{product.name}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
        >
          <span>{isHindi ? 'डिटेल देखें' : 'Open Details'}</span>
          <i className="pi pi-arrow-up-right text-[10px]" />
        </button>
      </div>

      {/* Animated Product View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          {/* 3 Live KPI Tiles */}
          <div className="grid grid-cols-3 gap-2.5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5"
              >
                <div className="text-sm sm:text-base font-bold text-white truncate">{s.value}</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 truncate mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Visualization + Module Feed */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Animated Chart / Workflow Panel */}
            <div className="sm:col-span-7 rounded-2xl bg-white/[0.05] border border-white/10 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono-tag uppercase tracking-wider text-slate-300">
                  {isHindi ? 'लाइव मॉनिटरिंग' : 'LIVE TELEMETRY'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {isHindi ? 'सक्रिय' : 'Active'}
                </span>
              </div>

              {product.id === 'iums' ? (
                <svg viewBox="0 0 220 76" className="w-full h-20 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroIumsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 62 C36 60, 56 32, 92 40 C128 48, 152 16, 220 12 L220 76 L0 76 Z"
                    fill="url(#heroIumsGrad)"
                  />
                  <motion.path
                    d="M0 62 C36 60, 56 32, 92 40 C128 48, 152 16, 220 12"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.2 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                </svg>
              ) : product.id === 'finance' ? (
                <div className="flex items-end gap-2 h-20 pt-2" aria-hidden="true">
                  {[38, 62, 48, 82, 68, 95, 88].map((h, i) => (
                    <motion.div
                      key={`${h}-${i}`}
                      initial={{ scaleY: 0.2 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="flex-1 rounded-t-md origin-bottom"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i >= 4 ? '#34d399' : 'rgba(52, 211, 153, 0.32)',
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5 py-1">
                  {product.modules.slice(0, 3).map((m, i) => (
                    <div key={m.title} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-200 font-medium truncate pr-2">{m.title}</span>
                        <span className="text-sky-300 font-semibold shrink-0">
                          {98 - i * 2}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: '15%' }}
                          animate={{ width: `${98 - i * 4}%` }}
                          transition={{ duration: 0.65, delay: i * 0.1 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: product.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Key Features Checklist */}
            <div className="sm:col-span-5 rounded-2xl bg-white/[0.05] border border-white/10 p-4 flex flex-col justify-between">
              <div className="text-[11px] font-mono-tag uppercase tracking-wider text-slate-300 mb-2.5">
                {isHindi ? 'मुख्य सुविधाएं' : 'KEY CAPABILITIES'}
              </div>
              <div className="space-y-2">
                {product.features.slice(0, 4).map((feat) => (
                  <div key={feat} className="flex items-start gap-2 text-[11px] text-slate-100">
                    <i
                      className="pi pi-check-circle text-[11px] mt-0.5 shrink-0"
                      style={{ color: '#38bdf8' }}
                    />
                    <span className="leading-snug line-clamp-2">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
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
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);
  const [spot, setSpot] = useState<{ x: number; y: number }>({ x: 65, y: 35 });

  useEffect(() => {
    if (paused || products.length <= 1) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % products.length), 3400);
    return () => clearInterval(id);
  }, [paused, products.length]);

  const currentProduct = products[activeIdx % products.length] ?? products[0];
  const heroCards = products.slice(0, 4);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section id="hero" className="relative pt-20 pb-4 overflow-hidden">
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="hero-obsidian-stage relative w-full pt-10 sm:pt-12 pb-10 px-4 sm:px-8 overflow-hidden"
      >
        {/* Perspective architectural grid + interactive cursor spotlight */}
        <div className="hero-perspective-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          aria-hidden="true"
          style={{
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.14), transparent 60%)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Split Command Center Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-9">
            {/* Left: Crystal-Clear Editorial Copy + Interactive Product Switcher */}
            <div className="lg:col-span-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-white/10 text-sky-200 border border-white/15 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t('hero.badge')}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-3xl sm:text-4xl md:text-[46px] lg:text-[50px] leading-[1.12] mb-4 text-white"
                style={{ letterSpacing: '0em' }}
              >
                {t('hero.titlePrefix')}{' '}
                <DynamicHeroWord product={currentProduct} />{' '}
                {t('hero.titleSuffix')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="text-sm sm:text-base max-w-xl leading-relaxed mb-6 text-slate-300"
              >
                {t('hero.subtitle')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="px-6 py-3 rounded-full text-sm font-semibold bg-white text-slate-950 hover:bg-sky-50 shadow-lg shadow-black/25 flex items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{t('hero.exploreCta')}</span>
                  <i className="pi pi-arrow-right text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="px-6 py-3 rounded-full text-sm font-semibold bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{t('hero.bookCta')}</span>
                </button>
              </motion.div>
            </div>

            {/* Right: Live Interactive Product Simulator */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              {currentProduct && (
                <LivePlatformSimulator
                  product={currentProduct}
                  isHindi={Boolean(isHindi)}
                  onOpenProduct={onOpenProduct}
                />
              )}
            </motion.div>
          </div>

          {/* Bottom 4 Self-Explanatory Product Dock Cards (Click/Hover switches Simulator, Double action opens Detail) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {heroCards.map((product, idx) => {
              const isSelected = currentProduct?.id === product.id;
              const stat = product.stats[0];

              return (
                <button
                  key={product.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => onOpenProduct(product.id)}
                  className="hero-dock-card group text-left rounded-2xl p-4 flex flex-col justify-between cursor-pointer"
                  style={{
                    borderColor: isSelected ? `${product.color}` : 'rgba(255, 255, 255, 0.11)',
                    backgroundColor: isSelected
                      ? 'rgba(255, 255, 255, 0.11)'
                      : 'rgba(255, 255, 255, 0.04)',
                    boxShadow: isSelected ? `0 12px 30px -12px ${product.color}66` : 'none',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${product.color}30`, color: '#ffffff' }}
                      >
                        <i className={`pi ${product.icon} text-xs`} />
                      </span>
                      <span className="text-xs font-bold text-white truncate">
                        {product.shortName}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-sky-200 shrink-0">
                      {stat?.value ?? product.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-2.5">
                    {product.tagline}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-semibold text-sky-300 pt-2 border-t border-white/10">
                    <span className="truncate pr-2">{product.features[0]}</span>
                    <i className="pi pi-arrow-right text-[10px] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
