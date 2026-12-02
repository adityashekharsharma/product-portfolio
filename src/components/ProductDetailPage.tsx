import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Counter } from './animations';
import type { Product } from '../types/product';
import './ProductDetailPage.css';

function renderBoldInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold" style={{ color: 'var(--ink)' }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

interface ProductPlan {
  name: string;
  audience: string;
  annualNote: string;
  multiyearNote: string;
  variant: 'light' | 'dark';
  features: string[];
}

interface DeviceShowcaseProps {
  product: Product;
}

function DeviceShowcase({ product }: DeviceShowcaseProps) {
  const { t } = useTranslation();
  const mobileCard = t(`detail.mobileCard.${product.id}`, { returnObjects: true }) as {
    title: string;
    sub: string;
    badge: string;
  };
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
              <span className="font-mono-tag text-[11px] uppercase tracking-wider text-slate-300">
                {product.category} · {t('detail.overviewLabel')}
              </span>
              <span className="font-mono-tag text-[11px] text-emerald-400 uppercase">
                {t('detail.statusActive')}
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
                  <span className="text-xs font-medium text-slate-200 leading-snug">{feat}</span>
                </div>
                <span className="font-mono-tag text-[10px] text-emerald-400 uppercase shrink-0">
                  {idx === 0 ? t('detail.statusActive') : t('detail.statusReady')}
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
        className="detail-mobile-frame hidden sm:block absolute -bottom-2 right-0 w-56 rounded-3xl p-4 shadow-2xl"
      >
        <div
          className="w-10 h-1 rounded-full mx-auto mb-3 opacity-25"
          style={{ backgroundColor: 'var(--ink)' }}
        />
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono-tag text-[11px] uppercase font-bold" style={{ color: product.color }}>
            {t('detail.mobileAppTitle')}
          </span>
          <i className="pi pi-mobile text-xs" style={{ color: 'var(--ink-muted)' }} />
        </div>
        <div
          className="p-3 rounded-xl mb-2.5"
          style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <div className="text-xs font-bold mb-1" style={{ color: 'var(--ink)' }}>
            {mobileCard.title}
          </div>
          <div className="text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
            {mobileCard.sub}
          </div>
        </div>
        <div
          className="py-2 px-2.5 rounded-lg text-center font-mono-tag text-[11px] font-semibold uppercase"
          style={{ backgroundColor: product.color, color: '#ffffff' }}
        >
          {mobileCard.badge}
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
  const { t } = useTranslation();
  const [activeModIdx, setActiveModIdx] = useState<number>(0);
  const [billingCycle, setBillingCycle] = useState<'annual' | 'multiyear'>('annual');
  const otherProducts = allProducts.filter((p) => p.id !== product.id);
  const activeMod = product.modules[activeModIdx] ?? product.modules[0];
  const hasLink = Boolean(product.link && product.link !== '#');
  const plans = (t(`detail.plans.${product.id}`, { returnObjects: true }) as ProductPlan[]) || [];
  const oversightKey = product.id === 'school-erp' || product.id === 'iums' ? product.id : 'default';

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
            <span>{t('detail.backToProducts')}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono-tag text-[10px] uppercase tracking-wider hidden sm:inline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('detail.switchProduct')}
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
            <div className="mb-5">
              <span
                className="font-mono-tag text-[11px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 shadow-xs"
                style={{
                  backgroundColor: product.color,
                  color: '#ffffff',
                  boxShadow: `0 8px 20px -8px ${product.color}`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                {t('detail.productOverview')}
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl font-bold mb-4 leading-[1.08]"
              style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
            >
              {product.name}
            </h1>

            <p
              className="text-[15px] sm:text-base font-semibold tracking-wide mb-3"
              style={{ color: `color-mix(in srgb, ${product.color} 78%, #0f172a)` }}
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
                  <span>{t('detail.exploreNow')}</span>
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
                <span>{t('detail.scheduleWalkthrough')}</span>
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
              <span className="mono-badge mb-3">{t('detail.interactiveExplorer')}</span>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
              >
                {t('detail.coreModulesTitle', { name: product.shortName })}
              </h2>
            </div>
            <p className="text-sm max-w-sm" style={{ color: 'var(--ink-muted)' }}>
              {t('detail.coreModulesSub')}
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
                        {t('detail.moduleLabel')} 0{activeModIdx + 1}
                      </span>
                      <span className="font-mono-tag text-[11px] uppercase" style={{ color: 'var(--green)' }}>
                        {t('detail.productionReady')}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2.5" style={{ color: 'var(--ink)' }}>
                      {activeMod.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed mb-4" style={{ color: 'var(--ink-muted)' }}>
                      {renderBoldInline(activeMod.desc)}
                    </p>
                  </div>

                  <div
                    className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <span className="font-mono-tag text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {t(`detail.moduleFooterNotes.${product.id}`, {
                        defaultValue: 'Role-based access · Full audit trail',
                      })}
                    </span>
                    {hasLink ? (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group font-mono-tag text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                        style={{ color: product.color }}
                      >
                        <span>{t('detail.exploreNow')}</span>
                        <i
                          className="pi pi-arrow-up-right text-[13px] font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ WebkitTextStroke: '0.5px currentColor' }}
                        />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestDemo(product.name)}
                        className="group font-mono-tag text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                        style={{ color: product.color }}
                      >
                        <span>{t('detail.requestWalkthrough')}</span>
                        <i
                          className="pi pi-arrow-right text-[13px] font-bold transition-transform duration-200 group-hover:translate-x-1"
                          style={{ WebkitTextStroke: '0.5px currentColor' }}
                        />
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
                <span>{t('detail.liveOversight')}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                {t(`detail.oversight.${oversightKey}.title`)}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t(`detail.oversight.${oversightKey}.desc`, { name: product.shortName })}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.aiCapabilities.map((ai, idx) => {
                const isPrimary = idx === 0;
                return (
                  <div
                    key={ai.title}
                    className={`p-6 rounded-2xl ${
                      isPrimary
                        ? 'bg-white text-[#111214] shadow-xl'
                        : 'bg-white/6 border border-white/12 text-white'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                      style={
                        isPrimary
                          ? { backgroundColor: product.colorLight, color: product.color }
                          : { backgroundColor: 'rgba(129, 140, 248, 0.16)', color: '#a5b4fc' }
                      }
                    >
                      <i className={`pi ${isPrimary ? 'pi-sparkles' : 'pi-bell'} text-sm`} />
                    </div>
                    <h4
                      className={`font-sans text-[17px] font-bold tracking-tight mb-2 ${
                        isPrimary ? 'text-[#111214]' : 'text-white'
                      }`}
                    >
                      {ai.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isPrimary ? 'text-[#424349]' : 'text-slate-300'
                      }`}
                    >
                      {ai.desc}
                    </p>
                  </div>
                );
              })}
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
                  className="font-sans text-xs uppercase tracking-wider font-bold block mb-0.5"
                  style={{ color: 'var(--green)' }}
                >
                  {t('detail.mobileLabel')}
                </span>
                <h3 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  {t('detail.mobileTitle')}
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
                  className="font-sans text-xs uppercase tracking-wider font-bold block mb-0.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('detail.benefitsLabel')}
                </span>
                <h3 className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  {t('detail.benefitsTitle')}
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

        {/* Deployment & Licensing Plans */}
        <div className="surface-box rounded-4xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="mono-badge mb-3">{t('detail.plansBadge')}</span>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
              >
                {t('detail.plansTitle')}
              </h2>
            </div>

            <div
              className="p-1 rounded-full inline-flex items-center gap-1 self-start md:self-auto"
              style={{
                backgroundColor: 'var(--surface-card)',
                border: '1px solid var(--border)',
              }}
            >
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: billingCycle === 'annual' ? 'var(--pill-bg)' : 'transparent',
                  color: billingCycle === 'annual' ? 'var(--pill-ink)' : 'var(--ink-muted)',
                }}
              >
                {t('detail.annualBilling')}
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('multiyear')}
                className="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: billingCycle === 'multiyear' ? 'var(--pill-bg)' : 'transparent',
                  color: billingCycle === 'multiyear' ? 'var(--pill-ink)' : 'var(--ink-muted)',
                }}
              >
                {t('detail.multiYearBilling')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {plans.map((plan) => {
              const isDark = plan.variant === 'dark';
              const billingNote = billingCycle === 'annual' ? plan.annualNote : plan.multiyearNote;
              return (
                <div
                  key={plan.name}
                  className="rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: isDark ? '#0c0c14' : 'var(--surface-card)',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid var(--border)',
                    boxShadow: isDark ? 'var(--shadow-lg)' : 'var(--shadow-card)',
                  }}
                >
                  {isDark ? (
                    <div
                      className="pointer-events-none absolute bottom-0 right-0 w-44 h-44"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(255, 255, 255, 0.34) 1.4px, transparent 1.4px)',
                        backgroundSize: '14px 14px',
                        maskImage: 'radial-gradient(circle at 100% 100%, black 22%, transparent 80%)',
                        WebkitMaskImage:
                          'radial-gradient(circle at 100% 100%, black 22%, transparent 80%)',
                      }}
                    />
                  ) : null}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3
                        className="font-sans text-xl font-bold"
                        style={{ color: isDark ? '#ffffff' : 'var(--ink)' }}
                      >
                        {plan.name}
                      </h3>
                      {isDark ? (
                        <span
                          className="font-mono-tag text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs"
                          style={{ backgroundColor: '#ffffff', color: product.color }}
                        >
                          {t('detail.recommended')}
                        </span>
                      ) : null}
                    </div>
                    <p
                      className="text-xs mb-2"
                      style={{ color: isDark ? 'rgba(226, 232, 240, 0.78)' : 'var(--ink-muted)' }}
                    >
                      {plan.audience}
                    </p>
                    <p
                      className="text-xs font-medium mb-6"
                      style={{ color: isDark ? 'rgba(203, 213, 225, 0.85)' : 'var(--ink-secondary)' }}
                    >
                      {billingNote}
                    </p>

                    <button
                      type="button"
                      onClick={() => onRequestDemo(`${product.name} (${plan.name})`)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-mono-tag uppercase tracking-wider font-semibold cursor-pointer mb-6 transition-opacity hover:opacity-90 ${
                        isDark ? 'bg-white text-[#111214]' : 'btn-secondary-pill'
                      }`}
                    >
                      {t('detail.requestQuote')}
                    </button>

                    <ul className="space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px]"
                          style={{
                            color: isDark ? 'rgba(226, 232, 240, 0.9)' : 'var(--ink-secondary)',
                          }}
                        >
                          <i
                            className="pi pi-check text-[10px] mt-1 shrink-0"
                            style={{ color: isDark ? '#a5b4fc' : product.color }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-6 text-center font-mono-tag text-[11px] uppercase tracking-wider"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t('detail.plansFooter')}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
