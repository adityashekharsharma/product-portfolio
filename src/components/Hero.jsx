import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const HERO_WORDS = [
  { text: 'enterprise', color: '#5b5ef4' },
  { text: 'financial', color: '#8183f4' },
  { text: 'workforce', color: '#059669' },
  { text: 'identity', color: '#d97706' },
];

function DynamicHeroWord() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % HERO_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  const current = HERO_WORDS[idx];

  return (
    <span className="inline-block relative align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={current.text}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
          style={{ color: current.color }}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const PREVIEW_TABS = [
  {
    id: 'finance',
    label: 'FinancePro',
    badge: 'FINANCE & BUDGETING',
    url: 'https://financeproduct.tserver.co.in/',
    accent: '#5b5ef4',
    headline: 'Real-time Treasury, Ledgers & GST/TDS',
    metrics: [
      { label: 'Daily Vouchers', value: '₹42.8 Cr', delta: '+14.2%' },
      { label: 'Budget Utilized', value: '78.4%', delta: 'On Track' },
      { label: 'Compliance Score', value: '99.9%', delta: 'Audit Ready' },
    ],
    rows: [
      { dept: 'Capital Works — Phase II', ref: 'FIN-2026-884', amount: '₹1,24,50,000', status: 'Approved' },
      { dept: 'GST & TDS Statutory Batch', ref: 'TAX-2026-312', amount: '₹18,90,400', status: 'Filed' },
      { dept: 'Vendor Settlement Cycle', ref: 'PAY-2026-905', amount: '₹64,12,000', status: 'Cleared' },
    ],
  },
  {
    id: 'hrms',
    label: 'HRMSuite',
    badge: 'WORKFORCE & PAYROLL',
    url: 'https://nhai-demo.tserver.co.in/User/AdminDashBoardpages.aspx',
    accent: '#059669',
    headline: 'Complete Employee Lifecycle & Payroll Engine',
    metrics: [
      { label: 'Active Workforce', value: '10,480', delta: '50+ Units' },
      { label: 'Payroll Disbursed', value: '100%', delta: 'Zero Delay' },
      { label: 'Leave & Attendance', value: '96.2%', delta: 'Synced' },
    ],
    rows: [
      { dept: 'Monthly Payroll Run — HQ & Regional', ref: 'PAY-NOV-26', amount: '10,480 Staff', status: 'Processed' },
      { dept: 'Digital Service Book Updates', ref: 'HR-SVC-441', amount: '318 Records', status: 'Verified' },
      { dept: 'Annual Appraisal Cycle', ref: 'APR-2026-Q4', amount: '94% Complete', status: 'Active' },
    ],
  },
  {
    id: 'iums',
    label: 'IUMSystem',
    badge: 'IDENTITY & ACCESS',
    url: 'https://ums-app.tserver.co.in',
    accent: '#d97706',
    headline: 'Unified Single Sign-On & Role Governance',
    metrics: [
      { label: 'Provisioned Users', value: '25,200+', delta: 'SSO Active' },
      { label: 'Connected Apps', value: '42 Apps', delta: 'Zero Trust' },
      { label: 'Auth Uptime', value: '99.95%', delta: 'MFA Enforced' },
    ],
    rows: [
      { dept: 'SSO Token Gateway (OAuth2 / SAML)', ref: 'AUTH-CORE', amount: '1.2M Req/Day', status: 'Healthy' },
      { dept: 'Role-Based Access Matrix', ref: 'RBAC-SYNC', amount: '184 Roles', status: 'Enforced' },
      { dept: 'Security Audit Trail', ref: 'LOG-STREAM', amount: 'Immutable', status: 'Monitored' },
    ],
  },
];

export default function Hero({ productCount }) {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(PREVIEW_TABS[0]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Subtle AfterNow-inspired scale expansion on scroll
  const cardScale = useTransform(scrollYProgress, [0, 0.55], [0.97, 1.02]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 overflow-hidden editorial-grid"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Editorial Intro */}
        <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 flex justify-center"
          >
            <span className="mono-badge">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Enterprise Software Suite · {productCount} Integrated Products
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.06] mb-6"
            style={{ color: 'var(--ink)', letterSpacing: '-0.04em' }}
          >
            Partners in your
            <br />
            <DynamicHeroWord /> operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ color: 'var(--ink-muted)' }}
          >
            One unified software ecosystem for Finance, HRMS, and Identity (IUMS) — engineered for
            government bodies, PSUs, and large enterprises.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-full text-sm font-semibold btn-primary-pill flex items-center gap-2 cursor-pointer"
            >
              <span>Explore All Products</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
            <a
              href="https://financeproduct.tserver.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full text-sm font-semibold btn-secondary-pill flex items-center gap-2"
            >
              <i className="pi pi-play-circle text-sm" />
              <span>Launch Live Demo</span>
            </a>
          </motion.div>
        </div>

        {/* Centered Interactive Product Preview Card (MailMind + AfterNow Hybrid) */}
        <motion.div
          style={{ scale: cardScale }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="card-box rounded-3xl overflow-hidden max-w-5xl mx-auto"
        >
          {/* Browser / App Top Chrome */}
          <div
            className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 border-b"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              <span className="font-mono-tag text-[11px] ml-3 hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
                app.coresuite.in / {activeTab.id}
              </span>
            </div>

            {/* Interactive Product Switcher Tabs */}
            <div className="flex items-center gap-1.5">
              {PREVIEW_TABS.map((tab) => {
                const isSelected = activeTab.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--pill-bg)' : 'transparent',
                      color: isSelected ? 'var(--pill-ink)' : 'var(--ink-muted)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Preview Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-6 md:p-8"
              style={{ backgroundColor: 'var(--surface-card)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span
                    className="font-mono-tag text-[11px] uppercase tracking-wider font-semibold"
                    style={{ color: activeTab.accent }}
                  >
                    {activeTab.badge}
                  </span>
                  <h3
                    className="text-xl md:text-2xl font-bold mt-1"
                    style={{ color: 'var(--ink)' }}
                  >
                    {activeTab.headline}
                  </h3>
                </div>
                <a
                  href={activeTab.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold shrink-0 transition-transform hover:scale-105"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <span>Open Live App</span>
                  <i className="pi pi-arrow-up-right text-[10px]" />
                </a>
              </div>

              {/* 3 Live Metric Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {activeTab.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-2xl"
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        {m.label}
                      </span>
                      <span
                        className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${activeTab.accent}1a`,
                          color: activeTab.accent,
                        }}
                      >
                        {m.delta}
                      </span>
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: 'var(--ink)', fontFamily: 'Syne, sans-serif' }}
                    >
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Activity Table */}
              <div
                className="rounded-2xl overflow-hidden border"
                style={{ borderColor: 'var(--border)' }}
              >
                {activeTab.rows.map((row, idx) => (
                  <div
                    key={row.ref}
                    className={`px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm ${
                      idx < activeTab.rows.length - 1 ? 'border-b' : ''
                    }`}
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: activeTab.accent }}
                      />
                      <span className="font-medium" style={{ color: 'var(--ink)' }}>
                        {row.dept}
                      </span>
                      <span className="font-mono-tag text-xs hidden md:inline" style={{ color: 'var(--ink-muted)' }}>
                        {row.ref}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono-tag text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                        {row.amount}
                      </span>
                      <span
                        className="font-mono-tag text-[11px] px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--surface)',
                          color: 'var(--ink-secondary)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
