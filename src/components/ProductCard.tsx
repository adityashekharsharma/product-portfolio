import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { Product } from '../types/product';
import './ProductCard.css';

function SchoolMockup() {
  return (
    <div className="bento-mockup-light rounded-2xl p-5 sm:p-6 border text-left shadow-lg">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-black/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
          <span className="text-xs font-bold tracking-tight">State Education Portal · Sankul Sync</span>
        </div>
        <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
          4 Mobile Apps
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        {['Hamare Shikshak', 'VTP Manpower', 'Outsource App', 'Shramodaya'].map((app) => (
          <div key={app} className="p-2.5 rounded-xl bg-neutral-100 text-xs font-semibold text-neutral-800 truncate">
            📱 {app}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-[11px] font-semibold">
          E-Service Book
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-700 text-[11px] font-semibold">
          Face + GPS Attendance
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-700 text-[11px] font-semibold">
          Classes 9 &amp; 11 Exams
        </span>
      </div>
    </div>
  );
}

function IumsMockup() {
  const layers = [
    { label: 'OIDC Single Sign-On · University & Colleges', status: '52 Modules' },
    { label: 'Counselling, Cutoff Ranks & Exam Analytics', status: 'Live Tracker' },
    { label: 'College Affiliation, LMS & Procurement', status: 'OTP Verified' },
    { label: 'Student & Faculty Mobile Apps', status: 'Live Sync' },
  ];
  return (
    <div className="space-y-2.5">
      {layers.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl px-4 py-3 flex items-center justify-between gap-2 border"
          style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>
              {item.label}
            </span>
          </div>
          <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 font-semibold shrink-0">
            {item.status}
          </span>
        </div>
      ))}
    </div>
  );
}

function FinanceMockup() {
  return (
    <div
      className="bento-mockup-light rounded-2xl p-5 sm:p-6 border text-left shadow-lg"
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
        <span className="font-mono-tag text-[11px] uppercase tracking-wider font-semibold text-emerald-700">
          AI Copilot · 9-Tab Intelligence
        </span>
        <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
          Tally Import
        </span>
      </div>
      <div className="space-y-2.5">
        {[
          { label: 'Accounting, DDO Payments & PO/GRN', val: 'Multi-Office' },
          { label: 'GSTR-1/2/3B, TDS-GST & TDS 194Q', val: 'Compliant' },
          { label: 'Bank Reco, Trial Balance & P&L', val: 'Audit Ready' },
        ].map((r) => (
          <div
            key={r.label}
            className="px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs bg-neutral-100"
          >
            <span className="font-semibold text-neutral-700">{r.label}</span>
            <span className="font-mono-tag font-bold text-neutral-900">{r.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HrBridgeMockup() {
  return (
    <div
      className="rounded-2xl p-5 sm:p-6 border text-left"
      style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-600" />
          <span className="text-xs font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
            HR Bridge · 23 Modules + HR Bridge AI
          </span>
        </div>
        <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-600 font-semibold">
          PSU Ready
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5 mb-3">
        {[
          { k: 'Posts & Staff', v: 'Sanctioned' },
          { k: 'Payroll & GPF', v: 'Automated' },
          { k: 'AI Assistant', v: 'HR Bridge AI' },
        ].map((item) => (
          <div key={item.k} className="p-3 rounded-xl" style={{ backgroundColor: 'var(--surface)' }}>
            <div className="text-[10px] font-mono-tag uppercase" style={{ color: 'var(--ink-muted)' }}>
              {item.k}
            </div>
            <div className="text-sm font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
              {item.v}
            </div>
          </div>
        ))}
      </div>
      <div className="text-xs font-medium px-3 py-2 rounded-xl" style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}>
        ✓ Increments, RTI, Grievances, Estate, Internal Audit &amp; Asset Returns
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  index: number;
  total: number;
  onOpenProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductCard({
  product,
  index,
  total,
  onOpenProduct,
  onRequestDemo,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  // Subtle scale down as the next card climbs over this card
  const targetScale = total > 1 ? Math.max(0.92, 1 - (total - 1 - index) * 0.02) : 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const hasLink = Boolean(product.link && product.link !== '#');
  const isDarkCard = index % 2 === 0;

  const renderMockup = () => {
    if (product.id === 'school-erp') return <SchoolMockup />;
    if (product.id === 'iums') return <IumsMockup />;
    if (product.id === 'finance') return <FinanceMockup />;
    return <HrBridgeMockup />;
  };

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{
        top: `calc(88px + ${index * 22}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale }}
        className={`rounded-[28px] p-6 sm:p-8 md:p-9 transition-shadow duration-300 ${
          isDarkCard
            ? index === 0
              ? 'text-white bento-dark-school'
              : 'text-white bento-dark-hr'
            : 'card-box bento-light-card'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Full Product Story & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className="font-mono-tag text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full"
                  style={
                    isDarkCard
                      ? { backgroundColor: 'rgba(255,255,255,0.12)', color: '#e2e8f0' }
                      : { backgroundColor: `${product.color}18`, color: product.color }
                  }
                >
                  0{index + 1} · {product.shortName}
                </span>
                <span
                  className="font-mono-tag text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full"
                  style={
                    isDarkCard
                      ? { backgroundColor: 'rgba(16,185,129,0.18)', color: '#6ee7b7' }
                      : { backgroundColor: 'rgba(5,150,105,0.12)', color: 'var(--green)' }
                  }
                >
                  {product.status}
                </span>
              </div>

              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 leading-tight"
                style={{ color: isDarkCard ? '#ffffff' : 'var(--ink)' }}
              >
                {product.name}
              </h3>

              <p
                className="text-sm sm:text-base leading-relaxed mb-6"
                style={{ color: isDarkCard ? '#b8bdd6' : 'var(--ink-muted)' }}
              >
                {product.description}
              </p>

              {/* 4 Scannable Capabilities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {product.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-xl"
                    style={
                      isDarkCard
                        ? {
                            backgroundColor: 'rgba(255,255,255,0.06)',
                            color: '#e2e8f0',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }
                        : {
                            backgroundColor: 'var(--surface)',
                            color: 'var(--ink-secondary)',
                            border: '1px solid var(--border)',
                          }
                    }
                  >
                    <i
                      className="pi pi-check-circle text-[11px] shrink-0"
                      style={{ color: isDarkCard ? '#9fa1ff' : product.color }}
                    />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenProduct(product.id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold cursor-pointer transition-opacity hover:opacity-85"
                style={
                  isDarkCard
                    ? {
                        backgroundColor: 'rgba(255,255,255,0.12)',
                        color: '#ffffff',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }
                    : {
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink)',
                        border: '1px solid var(--border-strong)',
                      }
                }
              >
                <span>Explore Details</span>
                <i className="pi pi-arrow-right text-[10px]" />
              </button>

              {hasLink ? (
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold transition-transform hover:scale-105 ${
                    isDarkCard ? 'bg-white text-black' : 'btn-primary-pill'
                  }`}
                >
                  <span>Open Live</span>
                  <i className="pi pi-arrow-up-right text-[10px]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequestDemo(product.name)}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold transition-transform hover:scale-105 cursor-pointer ${
                    isDarkCard ? 'bg-white text-black' : 'btn-primary-pill'
                  }`}
                >
                  <span>Request Demo</span>
                  <i className="pi pi-calendar text-[10px]" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Crisp Product UI Mockup */}
          <div className="lg:col-span-6">{renderMockup()}</div>
        </div>
      </motion.div>
    </div>
  );
}
