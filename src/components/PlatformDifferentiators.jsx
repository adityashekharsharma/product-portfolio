import { FadeUp } from './animations';

const comparisonRows = [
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
    coresuite: 'Unified Finance + HR + SSO Layer',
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
      className="relative py-20 md:py-24 px-6 border-y"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: AI + Mobile Compatibility Showcase */}
            <div className="lg:col-span-6 space-y-6">
              <span className="mono-badge">AI-Ready · Mobile-Compatible</span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
              >
                Smarter decisions on desktop
                <span style={{ color: 'var(--accent)' }}> &amp; mobile.</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Every CoreSuite application ships with built-in AI anomaly detection and a
                responsive mobile interface — so finance officers, HR heads, and admins can review,
                approve, and audit from anywhere.
              </p>

              {/* Two Highlight Cards: AI + Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="card-box rounded-2xl p-5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <i className="pi pi-sparkles text-sm" />
                  </div>
                  <h3 className="text-base font-bold mb-1" style={{ color: 'var(--ink)' }}>
                    Built-in AI Intelligence
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    Auto-flags duplicate invoices, payroll variances, and unusual access logins
                    before issues happen.
                  </p>
                </div>

                <div className="card-box rounded-2xl p-5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: 'rgba(5,150,105,0.12)', color: 'var(--green)' }}
                  >
                    <i className="pi pi-mobile text-sm" />
                  </div>
                  <h3 className="text-base font-bold mb-1" style={{ color: 'var(--ink)' }}>
                    Mobile-Ready Everywhere
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    Approve vouchers, check payslips, and verify MFA requests seamlessly on phones
                    and tablets.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Competitor Edge Comparison Card */}
            <div className="lg:col-span-6">
              <div className="card-box rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <span className="font-mono-tag text-[10px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                      How We Differ
                    </span>
                    <h3 className="text-xl font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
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
                      <div className="sm:col-span-3 text-[11px] line-through opacity-65" style={{ color: 'var(--ink-muted)' }}>
                        {row.legacy}
                      </div>
                      <div className="sm:col-span-4 text-[11px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--green)' }}>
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
