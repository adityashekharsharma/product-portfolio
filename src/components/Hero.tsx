import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { Product } from '../types/product';
import './Hero.css';

const HEADLINE_WORD_MAP: Record<string, string> = {
  'school-erp': 'school',
  iums: 'university',
  finance: 'finance',
  'hr-bridge': 'HR & payroll',
};

const VIBRANT_PASTELS: Record<string, { bg: string; border: string }> = {
  'school-erp': { bg: 'rgba(224, 231, 255, 0.55)', border: 'rgba(91, 94, 244, 0.22)' },
  iums: { bg: 'rgba(254, 243, 199, 0.48)', border: 'rgba(217, 119, 6, 0.22)' },
  finance: { bg: 'rgba(209, 250, 229, 0.50)', border: 'rgba(5, 150, 105, 0.22)' },
  'hr-bridge': { bg: 'rgba(237, 233, 254, 0.56)', border: 'rgba(124, 58, 237, 0.22)' },
};

const FALLBACK_PASTELS = [
  { bg: 'rgba(224, 242, 254, 0.55)', border: 'rgba(14, 165, 233, 0.22)' },
  { bg: 'rgba(255, 228, 230, 0.52)', border: 'rgba(244, 63, 94, 0.22)' },
];

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  if (!product) return null;
  const word = HEADLINE_WORD_MAP[product.id] ?? product.shortName.toLowerCase();

  return (
    <span className="inline-block relative align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic"
          style={{ color: product.color }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface FloatingCardProps {
  product: Product;
  cardTheme: { bg: string; border: string };
  positionClass: string;
  floatDelay: number;
  isHighlighted: boolean;
  onOpenProduct: (id: string) => void;
}

function FloatingProductCard({
  product,
  cardTheme,
  positionClass,
  floatDelay,
  isHighlighted,
  onOpenProduct,
}: FloatingCardProps) {
  const stat = product.stats[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{
        opacity: 1,
        y: [0, -6, 0],
        scale: isHighlighted ? 1.035 : 1,
      }}
      transition={{
        opacity: { duration: 0.55, delay: floatDelay * 0.4 },
        scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 5, delay: floatDelay, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`hidden lg:block absolute ${positionClass} z-20`}
      style={{ perspective: '800px' }}
    >
      <AnimatePresence mode="wait">
        <motion.button
          key={product.id}
          type="button"
          onClick={() => onOpenProduct(product.id)}
          initial={{ rotateX: -75, opacity: 0, y: -6 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: 75, opacity: 0, y: 6 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="group w-48 text-left rounded-2xl p-4 backdrop-blur-md cursor-pointer transition-all duration-300 hover:-translate-y-1"
          style={{
            backgroundColor: cardTheme.bg,
            border: `1px solid ${isHighlighted ? product.color : cardTheme.border}`,
            boxShadow: isHighlighted
              ? `0 18px 38px -14px ${product.color}38, inset 0 1px 0 rgba(255, 255, 255, 0.85)`
              : '0 12px 30px -14px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
            color: '#111214',
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-7 h-7 rounded-lg bg-white/90 shadow-xs flex items-center justify-center shrink-0"
                style={{ color: product.color }}
              >
                <i className={`pi ${product.icon} text-xs`} />
              </span>
              <span className="text-xs font-bold text-[#111214] truncate">
                {product.shortName}
              </span>
            </div>
            <i className="pi pi-arrow-up-right text-[11px] text-[#111214]/50 group-hover:text-[#111214] transition-colors shrink-0" />
          </div>

          <div
            className="text-lg font-bold leading-tight tracking-tight truncate"
            style={{ color: product.color }}
          >
            {stat?.value ?? product.shortName}
          </div>
          <div className="text-[11px] font-medium text-[#111214]/70 mt-0.5 leading-snug truncate">
            {stat?.label ?? product.category}
          </div>
        </motion.button>
      </AnimatePresence>
    </motion.div>
  );
}

interface HeroProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export default function Hero({ products, onOpenProduct }: HeroProps) {
  const [headlineIdx, setHeadlineIdx] = useState<number>(0);
  const [cardPageOffset, setCardPageOffset] = useState<number>(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const id = setInterval(() => setHeadlineIdx((i) => (i + 1) % products.length), 2400);
    return () => clearInterval(id);
  }, [products.length]);

  useEffect(() => {
    if (products.length <= 4) return;
    const id = setInterval(() => setCardPageOffset((i) => (i + 4) % products.length), 3600);
    return () => clearInterval(id);
  }, [products.length]);

  const currentProduct = products[headlineIdx % products.length];
  const cardSlots = [
    { pos: 'left-[7%] xl:left-[12%] 2xl:left-[17%] top-[21%]', delay: 0 },
    { pos: 'left-[9%] xl:left-[14%] 2xl:left-[19%] bottom-[18%]', delay: 0.45 },
    { pos: 'right-[7%] xl:right-[12%] 2xl:right-[17%] top-[21%]', delay: 0.25 },
    { pos: 'right-[9%] xl:right-[14%] 2xl:right-[19%] bottom-[18%]', delay: 0.7 },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[82vh] flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden"
    >
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="hero-ambient-gradient pointer-events-none absolute inset-0"
      />
      <div className="hero-dot-matrix pointer-events-none absolute inset-0" />

      {/* Visible ambient dots, small rings & architectural markers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.span
          animate={{ opacity: [0.35, 0.75, 0.35], rotate: [0, 90, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="font-mono-tag absolute left-[5%] top-[14%] text-sm font-bold"
          style={{ color: 'var(--ink-secondary)' }}
        >
          +
        </motion.span>
        <motion.span
          animate={{ opacity: [0.35, 0.75, 0.35], rotate: [0, -90, 0] }}
          transition={{ duration: 9, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="font-mono-tag absolute right-[5%] top-[14%] text-sm font-bold"
          style={{ color: 'var(--ink-secondary)' }}
        >
          +
        </motion.span>
        <motion.span
          animate={{ opacity: [0.35, 0.75, 0.35], rotate: [0, -90, 0] }}
          transition={{ duration: 8.5, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          className="font-mono-tag absolute left-[5%] bottom-[12%] text-sm font-bold"
          style={{ color: 'var(--ink-secondary)' }}
        >
          +
        </motion.span>
        <motion.span
          animate={{ opacity: [0.35, 0.75, 0.35], rotate: [0, 90, 0] }}
          transition={{ duration: 9.5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="font-mono-tag absolute right-[5%] bottom-[12%] text-sm font-bold"
          style={{ color: 'var(--ink-secondary)' }}
        >
          +
        </motion.span>

        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[22%] top-[18%] w-2.5 h-2.5 rounded-full bg-indigo-500/50"
        />
        <motion.span
          animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 5.2, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[22%] top-[20%] w-3 h-3 rounded-full border-2 border-emerald-500/50"
        />
        <motion.span
          animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 5.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[24%] bottom-[20%] w-3 h-3 rounded-full border-2 border-amber-500/50"
        />
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 4.8, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[24%] bottom-[18%] w-2.5 h-2.5 rounded-full bg-violet-500/50"
        />
        <motion.span
          animate={{ y: [0, -8, 0], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[4%] top-[44%] w-2 h-2 rounded-full bg-sky-500/55"
        />
        <motion.span
          animate={{ y: [0, 8, 0], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 6.4, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[4%] top-[44%] w-2 h-2 rounded-full bg-rose-500/55"
        />
      </div>

      {/* Concentric Circular Rings + subtle orbiting dots */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
          className="relative w-85 h-85 sm:w-120 sm:h-120 rounded-full border"
          style={{ borderColor: 'var(--border-strong)', opacity: 0.6 }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500/70 shadow-sm" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-500/70 shadow-sm" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 115, repeat: Infinity, ease: 'linear' }}
          className="absolute w-135 h-135 sm:w-175 sm:h-175 rounded-full border border-dashed"
          style={{ borderColor: 'var(--border-strong)', opacity: 0.45 }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-500/65" />
          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-violet-500/65" />
        </motion.div>
        <div
          className="absolute w-190 h-190 sm:w-235 sm:h-235 rounded-full border opacity-40"
          style={{ borderColor: 'var(--border-strong)' }}
        />
      </div>

      {/* 4 Straight Soft Editorial Cards (flip automatically when >4 products exist) */}
      {cardSlots.map((slot, idx) => {
        const productIndex = (cardPageOffset + idx) % products.length;
        const cardProduct = products[productIndex];
        if (!cardProduct) return null;
        const cardTheme =
          VIBRANT_PASTELS[cardProduct.id] ??
          FALLBACK_PASTELS[productIndex % FALLBACK_PASTELS.length];
        return (
          <FloatingProductCard
            key={slot.pos}
            product={cardProduct}
            cardTheme={cardTheme}
            positionClass={slot.pos}
            floatDelay={slot.delay}
            isHighlighted={currentProduct?.id === cardProduct.id}
            onOpenProduct={onOpenProduct}
          />
        );
      })}

      <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <span className="mono-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            Public Sector · Institutions · Growing Businesses
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.12] mb-6"
          style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
        >
          The unified platform built
          <br />
          for <DynamicHeroWord product={currentProduct} /> operations.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-9"
          style={{ color: 'var(--ink-muted)' }}
        >
          Run schools, universities, finance, and HR on software teams actually enjoy using.
          Built for public bodies, institutions, and growing businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 rounded-xl text-sm font-semibold btn-primary-pill flex items-center gap-2 cursor-pointer"
          >
            <span>Explore the Suite</span>
            <i className="pi pi-arrow-right text-xs" />
          </button>
          <button
            type="button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 rounded-xl text-sm font-semibold btn-secondary-pill flex items-center gap-2 cursor-pointer"
          >
            <span>Book a Demo</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
