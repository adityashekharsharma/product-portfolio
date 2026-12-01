import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Counter } from './animations';
import type { Product } from '../types/product';
import './ProductDetailPage.css';

interface DeviceShowcaseProps {
  product: Product;
}

function DeviceShowcase({ product }: DeviceShowcaseProps) {
  return (
    <div className="relative pt-2 pb-8 sm:pr-6">
      <div className="detail-desktop-frame rounded-3xl p-5 sm:p-6 text-white relative overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono-tag text-[10px] text-slate-400">
            {product.shortName} · Workspace
          </span>
          <span
            className="font-mono-tag text-[9px] px-2 py-0.5 rounded-full uppercase"
            style={{ backgroundColor: `${product.color}30`, color: '#ffffff' }}
          >
            Live
          </span>
        </div>

        <div className="space-y-3 mb-4">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-mono-tag text-[9px] uppercase tracking-wider text-slate-400">
                {product.category} · Live Telemetry
              </span>
              <span className="font-mono-tag text-[9px] text-emerald-400 uppercase">
                Synced
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 items-end h-10">
              {[48, 66, 58, 82, 74, 92, 86].map((pct, i) => (
                <div
                  key={i}
                  className="rounded-t-sm transition-all"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: i === 5 ? product.color : 'rgba(255, 255, 255, 0.16)',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {product.features.slice(0, 4).map((feat, idx) => (
              <div
                key={feat}
                className="px-3.5 py-2.5 rounded-xl bg-white/4 border border-white/10 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: product.color }}
                  />
                  <span className="text-xs font-medium text-slate-200 truncate">{feat}</span>
                </div>
                <span className="font-mono-tag text-[9px] text-emerald-400 uppercase shrink-0">
                  {idx === 0 ? 'Active' : 'Ready'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="detail-mobile-frame hidden sm:block absolute -bottom-2 right-0 w-48 rounded-3xl p-3.5 shadow-2xl"
      >
        <div
          className="w-10 h-1 rounded-full mx-auto mb-3 opacity-25"
          style={{ backgroundColor: 'var(--ink)' }}
        />
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono-tag text-[9px] uppercase font-bold" style={{ color: product.color }}>
            Mobile View
          </span>
          <i className="pi pi-mobile text-[10px]" style={{ color: 'var(--ink-muted)' }} />
        </div>
        <div
          className="p-2.5 rounded-xl mb-2"
          style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <div className="text-[10px] font-bold mb-0.5 truncate" style={{ color: 'var(--ink)' }}>
            {product.shortName}
          </div>
          <div className="text-[9px]" style={{ color: 'var(--ink-muted)' }}>
            1-Tap Approvals Ready
          </div>
        </div>
        <div
          className="py-1.5 rounded-lg text-center font-mono-tag text-[9px] font-semibold uppercase"
          style={{ backgroundColor: product.color, color: '#ffffff' }}
        >
          Approve Now ✓
        </div>
      </motion.div>
    </div>
  );
}

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onSelectProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductDetailPage({
  product,
  allProducts,
  onBack,
  onSelectProduct,
  onRequestDemo,
}: ProductDetailPageProps) {
  const [activeModIdx, setActiveModIdx] = useState<number>(0);
  const otherProducts = allProducts.filter((p) => p.id !== product.id);
  const activeMod = product.modules[activeModIdx] ?? product.modules[0];
  const hasLink = Boolean(product.link && product.link !== '#');

  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pt-28 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold btn-secondary-pill cursor-pointer"
          >
            <i className="pi pi-arrow-left text-[10px]" />
            <span>Back to All Products</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono-tag text-[10px] uppercase tracking-wider hidden sm:inline"
              style={{ color: 'var(--ink-muted)' }}
            >
              Switch Product:
            </span>
            {otherProducts.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => {
                  setActiveModIdx(0);
                  onSelectProduct(other.id);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono-tag uppercase tracking-wider transition-colors cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                {other.shortName} →
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span
                className="font-mono-tag text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ backgroundColor: `${product.color}18`, color: product.color }}
              >
                {product.shortName}
              </span>
              <span className="mono-badge">AI-Ready · Mobile-Compatible</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl font-bold mb-4 leading-[1.08]"
              style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
            >
              {product.name}
            </h1>

            <p
              className="text-[15px] sm:text-base font-semibold tracking-wide mb-3"
              style={{ color: product.color }}
            >
              {product.tagline}
            </p>

            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--ink-muted)' }}>
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              {hasLink ? (
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold btn-primary-pill inline-flex items-center gap-2"
                >
                  <span>Explore Now</span>
                  <i className="pi pi-arrow-up-right text-[11px]" />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => onRequestDemo(product.name)}
                className={`px-7 py-3.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold inline-flex items-center gap-2 cursor-pointer ${
                  hasLink ? 'btn-secondary-pill' : 'btn-primary-pill'
                }`}
              >
                <span>Schedule Walkthrough</span>
                <i className="pi pi-calendar text-[11px]" />
              </button>
            </div>

            <div
              className="grid grid-cols-3 gap-4 pt-6 border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              {product.stats.map((s) => (
                <div key={s.label}>
                  <div
                    className="text-lg sm:text-xl font-bold whitespace-nowrap"
                    style={{ color: 'var(--ink)' }}
                  >
                    <Counter value={s.value} />
                  </div>
                  <div
                    className="font-mono-tag text-[10px] uppercase tracking-wider mt-0.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <DeviceShowcase product={product} />
          </div>
        </div>

        <div className="surface-box rounded-4xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <span className="mono-badge mb-3">Interactive Module Explorer</span>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
              >
                Core modules inside {product.shortName}
              </h2>
            </div>
            <p className="text-sm max-w-sm" style={{ color: 'var(--ink-muted)' }}>
              Click any module below to inspect how it streamlines day-to-day enterprise workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              {product.modules.map((mod, idx) => {
                const isSelected = activeModIdx === idx;
                return (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => setActiveModIdx(idx)}
                    className="w-full text-left p-4 rounded-2xl transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--pill-bg)' : 'var(--surface-card)',
                      color: isSelected ? 'var(--pill-ink)' : 'var(--ink)',
                      border: `1px solid ${isSelected ? 'transparent' : 'var(--border)'}`,
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-tag text-xs font-semibold opacity-65 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-bold truncate">{mod.title}</span>
                    </div>
                    <i className="pi pi-chevron-right text-[10px] shrink-0 opacity-70" />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMod.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="card-box rounded-3xl p-5 sm:p-6 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <span
                        className="font-mono-tag text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full"
                        style={{ backgroundColor: `${product.color}18`, color: product.color }}
                      >
                        Module 0{activeModIdx + 1}
                      </span>
                      <span className="font-mono-tag text-[11px] uppercase" style={{ color: 'var(--green)' }}>
                        ● Production Ready
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2.5" style={{ color: 'var(--ink)' }}>
                      {activeMod.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed mb-4" style={{ color: 'var(--ink-muted)' }}>
                      {activeMod.desc}
                    </p>
                  </div>

                  <div
                    className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <span className="font-mono-tag text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      Role-based access · Full audit trail
                    </span>
                    {hasLink ? (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tag text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
                        style={{ color: product.color }}
                      >
                        <span>Explore Now</span>
                        <i className="pi pi-arrow-up-right text-[10px]" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestDemo(product.name)}
                        className="font-mono-tag text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                        style={{ color: product.color }}
                      >
                        <span>Request Walkthrough</span>
                        <i className="pi pi-arrow-right text-[10px]" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="detail-ai-banner rounded-4xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono-tag text-[11px] uppercase tracking-widest mb-4">
                <i className="pi pi-sparkles text-xs" />
                <span>Built-in AI Intelligence</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                Smarter checks, built right in.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {product.shortName} continuously monitors your data to catch errors, anomalies, and
                risks automatically before they reach approval.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.aiCapabilities.map((ai) => (
                <div key={ai.title} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <i className="pi pi-bolt text-indigo-300 text-base mb-3 block" />
                  <h4 className="text-base font-bold text-white mb-2">{ai.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{ai.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="card-box rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgba(5,150,105,0.12)', color: 'var(--green)' }}
              >
                <i className="pi pi-mobile text-base" />
              </div>
              <div>
                <span
                  className="font-mono-tag text-[10px] uppercase tracking-widest font-semibold block"
                  style={{ color: 'var(--green)' }}
                >
                  Cross-Device Ready
                </span>
                <h3 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  Mobile Compatibility
                </h3>
              </div>
            </div>
            <ul className="space-y-3">
              {product.mobileFeatures.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-3 text-sm p-3 rounded-xl"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
                >
                  <i className="pi pi-check-circle text-xs mt-1 shrink-0" style={{ color: 'var(--green)' }} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-box rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <i className="pi pi-verified text-base" />
              </div>
              <div>
                <span
                  className="font-mono-tag text-[10px] uppercase tracking-widest font-semibold block"
                  style={{ color: 'var(--accent)' }}
                >
                  Competitive Advantage
                </span>
                <h3 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  Why Better Than Competitors
                </h3>
              </div>
            </div>
            <ul className="space-y-3">
              {product.competitorEdge.map((edge) => (
                <li
                  key={edge}
                  className="flex items-start gap-3 text-sm p-3 rounded-xl"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
                >
                  <i className="pi pi-bolt text-xs mt-1 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>{edge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
