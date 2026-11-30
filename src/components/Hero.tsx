import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import './Hero.css';

interface HeroWord {
  text: string;
  color: string;
}

const HERO_WORDS: HeroWord[] = [
  { text: 'education', color: '#4f46e5' },
  { text: 'university', color: '#b45309' },
  { text: 'finance', color: '#047857' },
  { text: 'workforce', color: '#6d28d9' },
];

interface FloatingPill {
  id: string;
  label: string;
  icon: string;
  bg: string;
  text: string;
  pos: string;
  delay: number;
  clickable: boolean;
}

const FLOATING_PILLS: FloatingPill[] = [
  { id: 'school-erp', label: 'Education', icon: 'pi-building-columns', bg: '#eef0ff', text: '#3730a3', pos: 'left-[7%] top-[19%]', delay: 0, clickable: true },
  { id: 'iums', label: 'Campus Ops', icon: 'pi-graduation-cap', bg: '#fef3c7', text: '#92400e', pos: 'left-[11%] top-[54%]', delay: 0.4, clickable: true },
  { id: 'mobile', label: 'Mobile Ready', icon: 'pi-mobile', bg: '#e0f2fe', text: '#075985', pos: 'left-[8%] bottom-[16%]', delay: 0.8, clickable: false },
  { id: 'finance', label: 'Live Budgets', icon: 'pi-wallet', bg: '#d1fae5', text: '#065f46', pos: 'right-[7%] top-[19%]', delay: 0.2, clickable: true },
  { id: 'hr-bridge', label: 'Workforce', icon: 'pi-users', bg: '#ffe4e6', text: '#9f1239', pos: 'right-[11%] top-[54%]', delay: 0.6, clickable: true },
  { id: 'ai', label: 'Smart Audits', icon: 'pi-sparkles', bg: '#f3e8ff', text: '#6b21a8', pos: 'right-[8%] bottom-[16%]', delay: 1.0, clickable: false },
];

function DynamicHeroWord() {
  const [idx, setIdx] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % HERO_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  const current = HERO_WORDS[idx];

  return (
    <span className="inline-block relative align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={current.text}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic"
          style={{ color: current.color }}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface HeroProps {
  onOpenProduct: (id: string) => void;
}

export default function Hero({ onOpenProduct }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[82vh] flex items-center justify-center pt-32 pb-24 px-6 overflow-hidden"
    >
      <div className="hero-ambient-gradient pointer-events-none absolute inset-0" />
      <div className="hero-dot-matrix pointer-events-none absolute inset-0" />

      {/* Visible ambient dots, small rings & architectural markers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="font-mono-tag absolute left-[5%] top-[14%] text-sm font-bold opacity-60" style={{ color: 'var(--ink-secondary)' }}>+</span>
        <span className="font-mono-tag absolute right-[5%] top-[14%] text-sm font-bold opacity-60" style={{ color: 'var(--ink-secondary)' }}>+</span>
        <span className="font-mono-tag absolute left-[5%] bottom-[12%] text-sm font-bold opacity-60" style={{ color: 'var(--ink-secondary)' }}>+</span>
        <span className="font-mono-tag absolute right-[5%] bottom-[12%] text-sm font-bold opacity-60" style={{ color: 'var(--ink-secondary)' }}>+</span>

        <span className="absolute left-[22%] top-[18%] w-2.5 h-2.5 rounded-full bg-indigo-500/45" />
        <span className="absolute right-[22%] top-[20%] w-3 h-3 rounded-full border-2 border-emerald-500/45" />
        <span className="absolute left-[24%] bottom-[20%] w-3 h-3 rounded-full border-2 border-amber-500/45" />
        <span className="absolute right-[24%] bottom-[18%] w-2.5 h-2.5 rounded-full bg-violet-500/45" />
        <span className="absolute left-[4%] top-[44%] w-2 h-2 rounded-full bg-sky-500/50" />
        <span className="absolute right-[4%] top-[44%] w-2 h-2 rounded-full bg-rose-500/50" />
      </div>

      {/* Concentric Circular Rings + orbiting accent dots */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
          className="relative w-85 h-85 sm:w-120 sm:h-120 rounded-full border"
          style={{ borderColor: 'var(--border-strong)', opacity: 0.75 }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500/70 shadow-sm" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-500/70 shadow-sm" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 115, repeat: Infinity, ease: 'linear' }}
          className="absolute w-135 h-135 sm:w-175 sm:h-175 rounded-full border border-dashed"
          style={{ borderColor: 'var(--border-strong)', opacity: 0.6 }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-500/65" />
          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-sky-500/65" />
        </motion.div>
        <div
          className="absolute w-190 h-190 sm:w-235 sm:h-235 rounded-full border opacity-55"
          style={{ borderColor: 'var(--border-strong)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Floating Soft-Tinted Pill Chips */}
        <div className="hidden lg:block">
          {FLOATING_PILLS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => item.clickable && onOpenProduct(item.id)}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.55, delay: item.delay * 0.3 },
                scale: { duration: 0.55, delay: item.delay * 0.3 },
                y: { duration: 4.5 + item.delay, repeat: Infinity, ease: 'easeInOut' },
              }}
              className={`absolute ${item.pos} z-20 px-3.5 py-2 rounded-full flex items-center gap-2 shadow-sm border border-black/5 ${
                item.clickable ? 'cursor-pointer hover:scale-105 transition-transform' : 'cursor-default'
              }`}
              style={{ backgroundColor: item.bg, color: item.text }}
            >
              <i className={`pi ${item.icon} text-xs`} />
              <span className="text-xs font-semibold tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Centered Editorial Headline + CTAs */}
        <div className="max-w-4xl mx-auto text-center">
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
            for <DynamicHeroWord /> operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-9"
            style={{ color: 'var(--ink-muted)' }}
          >
            Bringing governance, education, finance, and workforce management into one dependable
            ecosystem — designed for public bodies, institutions, and businesses of every scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-xl text-sm font-semibold btn-primary-pill flex items-center gap-2 cursor-pointer"
            >
              <span>Explore the Suite</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-xl text-sm font-semibold btn-secondary-pill flex items-center gap-2 cursor-pointer"
            >
              <span>Book a Demo</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
