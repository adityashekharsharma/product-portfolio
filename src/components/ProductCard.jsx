import { motion } from 'framer-motion';

/* Crisp mini UI mockups inside each Bento card (inspired by ss-2) */
function FinanceMockup() {
  return (
    <div
      className="rounded-2xl p-4 sm:p-5 border text-left"
      style={{
        backgroundColor: 'rgba(255,255,255,0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        color: '#0a0a0c',
      }}
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
          <span className="text-xs font-bold tracking-tight">Treasury &amp; Voucher Batch #884</span>
        </div>
        <span className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
          GST + TDS Synced
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5 mb-3">
        {[
          { k: 'Daily Txns', v: '50K+' },
          { k: 'Reports', v: '120+' },
          { k: 'Accuracy', v: '99.9%' },
        ].map((item) => (
          <div key={item.k} className="p-2.5 rounded-xl bg-neutral-100">
            <div className="text-[10px] font-mono-tag uppercase text-neutral-500">{item.k}</div>
            <div className="text-sm font-bold text-neutral-900" style={{ fontFamily: 'Syne, sans-serif' }}>
              {item.v}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-[11px] font-semibold">
          Approve Ledger
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-700 text-[11px] font-semibold">
          Export Audit PDF
        </span>
      </div>
    </div>
  );
}

function HrmsMockup() {
  return (
    <div
      className="rounded-2xl p-4 sm:p-5 border text-left"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tag text-[10px] uppercase tracking-wider font-semibold text-emerald-600">
          Monthly Payroll Run
        </span>
        <span className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">
          100% Processed
        </span>
      </div>
      <div className="space-y-2">
        {[
          { label: 'Salary Disbursed', val: '10,480 Staff' },
          { label: 'Digital Service Books', val: '30+ Modules' },
          { label: 'Orgs Connected', val: '50+ Units' },
        ].map((r) => (
          <div
            key={r.label}
            className="px-3 py-2 rounded-xl flex items-center justify-between text-xs"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <span className="font-medium" style={{ color: 'var(--ink-secondary)' }}>
              {r.label}
            </span>
            <span className="font-mono-tag font-semibold" style={{ color: 'var(--ink)' }}>
              {r.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function IumsMockup() {
  const layers = [
    { label: 'Single Sign-On Gateway (OAuth2 / SAML)', tag: '25K+ Users', status: 'Active' },
    { label: 'Granular Role-Based Access Control', tag: '40+ Apps', status: 'Enforced' },
    { label: 'Multi-Factor Auth & Session Audit Trail', tag: '99.9% SLA', status: 'Verified' },
  ];
  return (
    <div className="space-y-2.5">
      {layers.map((item, idx) => (
        <div
          key={item.label}
          className="rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border transition-transform duration-300"
          style={{
            backgroundColor: idx === 1 ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.88)',
            borderColor: 'rgba(255,255,255,0.2)',
            color: '#0a0a0c',
            transform: `translateX(${idx === 1 ? '6px' : '0px'})`,
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span className="text-xs font-semibold truncate">{item.label}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono-tag text-[10px] text-neutral-500 hidden sm:inline">
              {item.tag}
            </span>
            <span className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
              {item.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductCard({ product, index, isSingle, onOpenProduct }) {
  const isFinance = product.id === 'finance';
  const isHrms = product.id === 'hrms';
  const isIums = product.id === 'iums';

  // Bento span & visual contrast rules (matching ss-2)
  const spanClass = isSingle
    ? 'lg:col-span-12'
    : isFinance
    ? 'lg:col-span-7'
    : isHrms
    ? 'lg:col-span-5'
    : 'lg:col-span-12';

  const isDarkBento = isFinance || isIums;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`${spanClass} h-full`}
    >
      <div
        className={`rounded-[28px] p-7 sm:p-8 h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
          isDarkBento ? 'text-white' : 'card-box'
        }`}
        style={
          isDarkBento
            ? {
                background: isFinance
                  ? 'linear-gradient(155deg, #0b0e1c 0%, #131936 65%, #090b12 100%)'
                  : 'linear-gradient(135deg, #0d111a 0%, #191d2b 60%, #090b10 100%)',
                border: '1px solid rgba(255,255,255,0.09)',
                boxShadow: '0 24px 56px -20px rgba(10, 12, 24, 0.35)',
              }
            : {
                background: 'linear-gradient(160deg, var(--surface) 0%, var(--surface-card) 100%)',
              }
        }
      >
        {isIums ? (
          /* Wide Horizontal Split Bento for IUMSystem */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono-tag text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 font-semibold">
                  {product.shortName} · Live Demo
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2.5">
                {product.name}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {product.description}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenProduct?.(product.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold transition-opacity hover:opacity-85 cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <span>Full Details</span>
                  <i className="pi pi-arrow-right text-[10px]" />
                </button>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-mono-tag uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Launch Live</span>
                  <i className="pi pi-arrow-up-right text-[10px]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <IumsMockup />
            </div>
          </div>
        ) : (
          /* Top Visual Mockup + Bottom Editorial Copy (ss-2 pattern) */
          <>
            <div className="mb-7">
              {isFinance ? <FinanceMockup /> : <HrmsMockup />}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="font-mono-tag text-[10px] uppercase tracking-widest font-semibold px-2.5 py-0.5 rounded-full"
                    style={
                      isDarkBento
                        ? { backgroundColor: 'rgba(129,131,244,0.18)', color: '#a5b4fc' }
                        : { backgroundColor: 'rgba(5,150,105,0.12)', color: 'var(--green)' }
                    }
                  >
                    {product.shortName} · Live Demo
                  </span>
                </div>
                <h3
                  className="text-2xl font-bold mb-1.5"
                  style={{ color: isDarkBento ? '#ffffff' : 'var(--ink)' }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-md"
                  style={{ color: isDarkBento ? '#a3a8c3' : 'var(--ink-muted)' }}
                >
                  {product.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenProduct?.(product.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold cursor-pointer transition-opacity hover:opacity-85"
                  style={
                    isDarkBento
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
                  <span>Details</span>
                  <i className="pi pi-arrow-right text-[10px]" />
                </button>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold shrink-0 transition-transform hover:scale-105 ${
                    isDarkBento ? 'bg-white text-black' : 'btn-primary-pill'
                  }`}
                >
                  <span>Open Live</span>
                  <i className="pi pi-arrow-up-right text-[10px]" />
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
