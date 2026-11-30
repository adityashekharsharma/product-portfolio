import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FadeUp } from './animations';

interface PillarItem {
  num: string;
  tag: string;
  title: string;
  description: string;
  chips: string[];
  icon: string;
  color: string;
  textColor: string;
}

const pillars: PillarItem[] = [
  {
    num: '01',
    tag: 'Modular',
    title: 'Use Standalone Platforms',
    description:
      'Every product works independently. Deploy only School ERP, IUMS, Budget & Finance, or HR Bridge based on your exact need.',
    chips: ['Zero Bloat', 'Fast Rollout', 'Department-Ready'],
    icon: 'pi-box',
    color: '#d97706',
    textColor: '#92400e',
  },
  {
    num: '02',
    tag: 'Connected',
    title: 'Integrate Into One System',
    description:
      'Need Finance synced with HR payroll, banking, or Tally? Connect platforms seamlessly under unified role-based access.',
    chips: ['HR + Finance Sync', 'Tally & Bank API', 'Unified SSO'],
    icon: 'pi-link',
    color: '#059669',
    textColor: '#065f46',
  },
  {
    num: '03',
    tag: 'Compliant',
    title: 'Audit & Governance Ready',
    description:
      'Built for Indian institutional norms with maker-checker approvals, OTP verification, and tamper-evident change logs.',
    chips: ['GST, TDS & GFR', 'Maker-Checker', 'Full Audit Trail'],
    icon: 'pi-verified',
    color: '#5b5ef4',
    textColor: '#3730a3',
  },
];

export default function HowItWorks() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % pillars.length), 3200);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="how-it-works" className="relative py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto surface-box rounded-4xl p-7 sm:p-10 md:p-14 relative overflow-hidden">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <span
                className="mono-badge mb-4"
                style={{
                  backgroundColor: 'rgba(217, 119, 6, 0.10)',
                  color: '#92400e',
                  borderColor: 'rgba(217, 119, 6, 0.24)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                Flexible Architecture
              </span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                Use them independently,
                <br />
                or unified as one.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Each platform is built to run standalone for a single department — or integrate
                together into one connected enterprise system.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Interactive Selector Pills */}
        <div className="hidden md:grid grid-cols-3 gap-5 mb-4 px-6 items-center relative">
          <div
            className="absolute left-[16%] right-[16%] top-1/2 -translate-y-1/2 h-px"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />
          {pillars.map((p, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div key={p.num} className="flex justify-center relative z-10">
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="px-3.5 py-1 rounded-full font-mono-tag text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                  style={{
                    backgroundColor: isActive ? p.color : 'var(--surface-card)',
                    color: isActive ? '#ffffff' : 'var(--ink-muted)',
                    border: `1px solid ${isActive ? p.color : 'var(--border-strong)'}`,
                    boxShadow: isActive ? `0 6px 18px -4px ${p.color}66` : 'none',
                  }}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                  <span>{p.tag}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* 3 Interactive Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {pillars.map((p, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                animate={{
                  y: isActive ? -6 : 0,
                  scale: isActive ? 1.015 : 1,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="card-box rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden cursor-pointer"
                style={{
                  borderColor: isActive ? `${p.color}55` : 'var(--border)',
                  boxShadow: isActive
                    ? `0 22px 48px -18px ${p.color}2e`
                    : 'var(--shadow-card)',
                }}
              >
                <motion.div
                  className="absolute top-0 inset-x-0 h-1"
                  animate={{ opacity: isActive ? 1 : 0.25, scaleX: isActive ? 1 : 0.4 }}
                  transition={{ duration: 0.35 }}
                  style={{ backgroundColor: p.color, transformOrigin: 'left' }}
                />

                <div>
                  <div className="flex items-center justify-between mb-5 pt-1">
                    <span
                      className="font-mono-tag text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: isActive ? `${p.color}18` : 'var(--surface)',
                        color: isActive ? p.textColor : 'var(--ink-secondary)',
                        border: `1px solid ${isActive ? `${p.color}40` : 'var(--border)'}`,
                      }}
                    >
                      {p.num} · {p.tag}
                    </span>
                    <motion.div
                      animate={{ rotate: isActive ? 8 : 0, scale: isActive ? 1.08 : 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${p.color}18`, color: p.color }}
                    >
                      <i className={`pi ${p.icon} text-sm`} />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold mb-2.5" style={{ color: 'var(--ink)' }}>
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--ink-muted)' }}>
                    {p.description}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap gap-1.5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {p.chips.map((chip) => (
                    <span
                      key={chip}
                      className="font-mono-tag text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: isActive ? `${p.color}16` : 'var(--surface)',
                        color: isActive ? p.textColor : 'var(--ink-secondary)',
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
