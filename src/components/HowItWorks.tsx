import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';

interface PillarStyle {
  icon: string;
  color: string;
  backdrop: string;
}

const PILLAR_STYLES: PillarStyle[] = [
  {
    icon: 'pi-box',
    color: '#d97706',
    backdrop: 'linear-gradient(145deg, #1e1b4b 0%, #312e81 55%, #4c1d95 100%)',
  },
  {
    icon: 'pi-link',
    color: '#059669',
    backdrop: 'linear-gradient(145deg, #064e3b 0%, #0f766e 55%, #1e3a8a 100%)',
  },
  {
    icon: 'pi-verified',
    color: '#5b5ef4',
    backdrop: 'linear-gradient(145deg, #1e293b 0%, #3730a3 55%, #2563eb 100%)',
  },
];

interface PillarText {
  num: string;
  tag: string;
  title: string;
  description: string;
  chips: string[];
}

function ShowcaseStage({ activeIdx, isHindi }: { activeIdx: number; isHindi: boolean }) {
  if (activeIdx === 0) {
    const modules = isHindi
      ? [
          { name: 'स्कूल ERP', stat: '4 कार्य क्षेत्र', color: '#818cf8' },
          { name: 'यूनिवर्सिटी IUMS', stat: '52+ मॉड्यूल्स', color: '#fbbf24' },
          { name: 'बजट और फाइनेंस', stat: 'GST + TDS', color: '#34d399' },
          { name: 'HR ब्रिज', stat: '23 मॉड्यूल्स', color: '#c084fc' },
        ]
      : [
          { name: 'School ERP', stat: '4 Functional Areas', color: '#818cf8' },
          { name: 'University IUMS', stat: '52+ Modules', color: '#fbbf24' },
          { name: 'Budget & Finance', stat: 'GST + TDS Ready', color: '#34d399' },
          { name: 'HR Bridge', stat: '23 Modules', color: '#c084fc' },
        ];

    return (
      <div className="space-y-3 w-full">
        <div className="flex items-center justify-between text-xs text-white/70 font-mono-tag mb-1">
          <span>{isHindi ? 'स्वतंत्र मॉड्यूल डिप्लॉयमेंट' : 'MODULAR DEPLOYMENT'}</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[10px]">
            ● {isHindi ? 'तैयार' : 'READY'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {modules.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="rounded-xl bg-white/95 p-3.5 shadow-lg text-slate-900"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                <span className="text-[10px] font-semibold text-emerald-600">Active</span>
              </div>
              <div className="text-xs font-bold truncate">{m.name}</div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">{m.stat}</div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (activeIdx === 1) {
    const flowNodes = isHindi
      ? [
          { label: 'स्कूल / यूनिवर्सिटी', sub: 'हाज़िरी और फीस डेटा', icon: 'pi-building' },
          { label: 'बजट और फाइनेंस', sub: 'ऑटो वाउचर व लेजर', icon: 'pi-wallet' },
          { label: 'HR और पेरोल', sub: 'सैलरी व GPF सिंक', icon: 'pi-users' },
        ]
      : [
          { label: 'Education Portal', sub: 'Attendance & Fee Entries', icon: 'pi-building' },
          { label: 'Budget & Finance', sub: 'Auto Vouchers & Ledgers', icon: 'pi-wallet' },
          { label: 'HR & Payroll', sub: 'Salary & GPF Sync', icon: 'pi-users' },
        ];

    return (
      <div className="w-full space-y-2.5">
        <div className="flex items-center justify-between text-xs text-white/70 font-mono-tag mb-1">
          <span>{isHindi ? 'एकीकृत डेटा प्रवाह' : 'UNIFIED DATA FLOW'}</span>
          <span className="px-2 py-0.5 rounded-full bg-sky-400/20 text-sky-200 text-[10px]">
            SSO · LIVE SYNC
          </span>
        </div>
        {flowNodes.map((node, i) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: i * 0.12 }}
            className="relative rounded-xl bg-white/95 px-4 py-3 shadow-lg flex items-center justify-between text-slate-900"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <i className={`pi ${node.icon} text-xs`} />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">{node.label}</div>
                <div className="text-[11px] text-slate-500 truncate">{node.sub}</div>
              </div>
            </div>
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.8, delay: i * 0.3, repeat: Infinity }}
              className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"
            />
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-xs text-white/70 font-mono-tag mb-1">
        <span>{isHindi ? 'ऑडिट और कम्प्लायंस' : 'AUDIT & COMPLIANCE'}</span>
        <span className="px-2 py-0.5 rounded-full bg-indigo-400/25 text-indigo-100 text-[10px]">
          GFR · GST · TDS
        </span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-xl bg-white/95 p-4 shadow-lg text-slate-900 space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">
            {isHindi ? 'मेकर-चेकर और OTP लॉग' : 'Maker-Checker & OTP Log'}
          </span>
          <span className="text-[11px] font-semibold text-indigo-600">100% Verified</span>
        </div>
        <div className="space-y-2">
          {[
            { label: isHindi ? 'बजट व पेमेंट अप्रूवल' : 'Budget & Payment Approval', pct: '100%' },
            { label: isHindi ? 'GST / TDS रिटर्न रेडी' : 'GST / TDS Return Ready', pct: '98%' },
            { label: isHindi ? 'टाइमस्टैम्प ऑडिट ट्रेल' : 'Timestamped Audit Trail', pct: '100%' },
          ].map((row, idx) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-[11px] font-medium text-slate-600">
                <span>{row.label}</span>
                <span className="font-bold text-slate-900">{row.pct}</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  initial={{ width: '25%' }}
                  animate={{ width: row.pct }}
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  className="h-full rounded-full bg-indigo-600"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function HowItWorks() {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language?.startsWith('hi');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  const pillarTexts = t('howItWorks.pillars', { returnObjects: true }) as PillarText[];
  const pillars = PILLAR_STYLES.map((style, idx) => ({
    ...style,
    ...(pillarTexts[idx] ?? { num: `0${idx + 1}`, tag: '', title: '', description: '', chips: [] }),
  }));

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % pillars.length), 3800);
    return () => clearInterval(id);
  }, [paused, pillars.length]);

  const activePillar = pillars[activeIdx] ?? pillars[0];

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
                {t('howItWorks.badge')}
              </span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                {t('howItWorks.titleLine1')}
                <br />
                {t('howItWorks.titleLine2')}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {t('howItWorks.subtitle')}
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Split Interactive Showcase (Ref-Video-2 / Ref-Video-3 Style) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: Animated Visual Stage */}
          <div
            className="lg:col-span-5 rounded-3xl p-6 sm:p-8 flex items-center justify-center relative overflow-hidden min-h-[320px] shadow-xl transition-all duration-500"
            style={{ background: activePillar?.backdrop }}
          >
            <div
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="w-full relative z-10"
              >
                <ShowcaseStage activeIdx={activeIdx} isHindi={Boolean(isHindi)} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: 3 Interactive Step Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {pillars.map((p, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="card-box w-full text-left rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer relative overflow-hidden"
                  style={{
                    borderColor: isActive ? `${p.color}70` : 'var(--border)',
                    boxShadow: isActive ? `0 16px 32px -18px ${p.color}55` : undefined,
                    opacity: isActive ? 1 : 0.78,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors"
                      style={{
                        backgroundColor: isActive ? p.color : `${p.color}18`,
                        color: isActive ? '#ffffff' : p.color,
                      }}
                    >
                      <i className={`pi ${p.icon} text-sm`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="font-mono-tag text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: p.color }}
                        >
                          {p.num} · {p.tag}
                        </span>
                        {isActive && (
                          <span
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ backgroundColor: p.color }}
                          />
                        )}
                      </div>

                      <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--ink)' }}>
                        {p.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                        {p.description}
                      </p>

                      {isActive && p.chips?.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="flex flex-wrap gap-1.5 mt-3"
                        >
                          {p.chips.map((chip) => (
                            <span
                              key={chip}
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                              style={{
                                backgroundColor: `${p.color}14`,
                                color: 'var(--ink)',
                              }}
                            >
                              {chip}
                            </span>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
