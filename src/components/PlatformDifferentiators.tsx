import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';

interface ComparisonRow {
  feature: string;
  legacy: string;
  saral: string;
}

export default function PlatformDifferentiators() {
  const { t } = useTranslation();
  const comparisonRows = t('differentiators.rows', { returnObjects: true }) as ComparisonRow[];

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
                {t('differentiators.badge')}
              </span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                {t('differentiators.titlePrefix')}
                <span style={{ color: 'var(--accent)' }}>{t('differentiators.titleHighlight')}</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t('differentiators.subtitle')}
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
                      {t('differentiators.aiBadge')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    {t('differentiators.aiTitle')}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {t('differentiators.aiDesc')}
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
                      {t('differentiators.mobileBadge')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: 'var(--ink)' }}>
                    {t('differentiators.mobileTitle')}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {t('differentiators.mobileDesc')}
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
                      {t('differentiators.tableBadge')}
                    </span>
                    <h3 className="text-xl font-bold mt-1" style={{ color: 'var(--ink)' }}>
                      {t('differentiators.tableTitle')}
                    </h3>
                  </div>
                  <span className="mono-badge">{t('differentiators.tableChip')}</span>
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
                        <span>{row.saral}</span>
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
