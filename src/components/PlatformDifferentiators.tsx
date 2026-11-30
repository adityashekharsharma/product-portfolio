import { FadeUp } from './animations';

interface ComparisonRow {
  feature: string;
  legacy: string;
  coresuite: string;
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: 'AI Anomaly & Forecast Engine',
    legacy: 'Manual Excel checks',
    coresuite: 'Built-in AI Alerts & Forecasting',
  },
  {
    feature: 'Mobile Approvals & Access',
    legacy: 'Desktop-only portals',
    coresuite: '100% Mobile-Responsive & On-the-Go',
  },
  {
    feature: 'Cross-Department Sync',
    legacy: 'Siloed vendors & CSVs',
    coresuite: 'Unified Education, Finance, HR & SSO',
  },
  {
    feature: 'Indian Statutory Compliance',
    legacy: 'Heavy custom plugins',
    coresuite: 'GST, TDS & GFR Out-of-the-Box',
  },
];

export default function PlatformDifferentiators() {
  return (
    <section
      className="relative py-20 md:py-24 px-6 border-y section-wash-lavender"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="mono-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                AI-Ready · Mobile-Compatible
              </span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                Smarter decisions on desktop
                <span style={{ color: 'var(--accent)' }}> &amp; mobile.</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Every CoreSuite application ships with built-in AI anomaly detection and a
                responsive mobile interface — so officers, faculty, HR heads, and admins can
                review, approve, and audit from anywhere.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Highlighted Featured AI Card */}
                <div
                  className="rounded-2xl p-5 text-white relative overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    background: 'linear-gradient(145deg, #0b0e1c 0%, #171d3d 65%, #090b12 100%)',
                    border: '1px solid rgba(129, 140, 248, 0.25)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(129, 140, 248, 0.22)', color: '#a5b4fc' }}
                    >
                      <i className="pi pi-sparkles text-sm" />
                    </div>
                    <span className="font-mono-tag text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200 font-semibold">
                      Core AI
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    Built-in AI Intelligence
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200">
                    Auto-flags duplicate invoices, payroll variances, and unusual access logins
                    before issues happen.
                  </p>
                </div>

                {/* Mobile Card */}
                <div className="card-box rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(5,150,105,0.14)', color: '#047857' }}
                    >
                      <i className="pi pi-mobile text-sm" />
                    </div>
                    <span
                      className="font-mono-tag text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full font-semibold"
                      style={{ backgroundColor: 'rgba(5,150,105,0.12)', color: '#065f46' }}
                    >
                      Mobile
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: 'var(--ink)' }}>
                    Mobile-Ready Everywhere
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Dedicated mobile apps &amp; responsive portals for field attendance, payslips, and
                    1-tap approvals.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="card-box rounded-3xl p-6 sm:p-8">
                <div
                  className="flex items-center justify-between gap-4 pb-5 mb-5 border-b"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <span
                      className="mono-badge mb-2"
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.10)',
                        color: '#065f46',
                        borderColor: 'rgba(16, 185, 129, 0.24)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      How We Differ
                    </span>
                    <h3 className="text-xl font-bold mt-1" style={{ color: 'var(--ink)' }}>
                      CoreSuite vs Legacy ERPs
                    </h3>
                  </div>
                  <span className="mono-badge">Desktop + Mobile</span>
                </div>

                <div className="space-y-3">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.feature}
                      className="p-3.5 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div className="sm:col-span-5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
                        {row.feature}
                      </div>
                      <div
                        className="sm:col-span-3 text-[11px] line-through"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {row.legacy}
                      </div>
                      <div
                        className="sm:col-span-4 text-[11px] font-semibold flex items-center gap-1.5"
                        style={{ color: '#047857' }}
                      >
                        <i className="pi pi-check-circle text-[10px]" />
                        <span>{row.coresuite}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
