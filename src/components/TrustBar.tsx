import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SplitTextHeading } from './animations';
import './TrustBar.css';

/** Tracks horizontal overflow for mobile tab controls. */
function useHorizontalScrollRow(depsKey: string) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setHasOverflow(el.scrollWidth - el.clientWidth > 4);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(sync);
    const el = ref.current;
    if (!el) return () => window.cancelAnimationFrame(rafId);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
    ro?.observe(el);
    window.addEventListener('resize', sync);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [sync, depsKey]);

  return { ref, hasOverflow, sync };
}

interface SectorTokenMeta {
  icon: string;
  color: string;
  clusterIdx: number;
}

interface ClusterCopy {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  accent: string;
  icon: string;
}

interface TopMetric {
  value: string;
  label: string;
}

interface WorkflowRowItem {
  title: string;
  detail?: string;
  badge: string;
  color: string;
  icon: string;
}

const SECTOR_META: SectorTokenMeta[] = [
  { icon: 'pi-graduation-cap', color: '#4f46e5', clusterIdx: 0 },
  { icon: 'pi-building-columns', color: '#d97706', clusterIdx: 0 },
  { icon: 'pi-globe', color: '#059669', clusterIdx: 1 },
  { icon: 'pi-wallet', color: '#0284c7', clusterIdx: 2 },
  { icon: 'pi-users', color: '#7c3aed', clusterIdx: 2 },
  { icon: 'pi-briefcase', color: '#0d9488', clusterIdx: 1 },
  { icon: 'pi-verified', color: '#16a34a', clusterIdx: 1 },
  { icon: 'pi-box', color: '#2563eb', clusterIdx: 3 },
  { icon: 'pi-shield', color: '#e11d48', clusterIdx: 3 },
  { icon: 'pi-check-circle', color: '#ea580c', clusterIdx: 3 },
  { icon: 'pi-map-marker', color: '#0891b2', clusterIdx: 3 },
  { icon: 'pi-star', color: '#ca8a04', clusterIdx: 0 },
  { icon: 'pi-building', color: '#6366f1', clusterIdx: 3 },
  { icon: 'pi-chart-line', color: '#db2777', clusterIdx: 2 },
];

const CYCLE_DURATION_MS = 4800;

const WINDOW_DOTS = [
  { cls: 'trust-dot-rose', delay: 0 },
  { cls: 'trust-dot-amber', delay: 0.22 },
  { cls: 'trust-dot-emerald', delay: 0.44 },
];

function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState<number>(targetNum ?? 0);

  useEffect(() => {
    if (targetNum === null || prefersReducedMotion || !inView) return;

    const controls = animate(0, targetNum, {
      duration: targetNum > 20 ? 1.25 : 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayNum(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, targetNum]);

  if (targetNum === null) {
    return (
      <div ref={ref} className="trust-metric-value">
        {value}
      </div>
    );
  }

  const shown = prefersReducedMotion || !inView ? targetNum : displayNum;

  return (
    <div ref={ref} className="trust-metric-value">
      {shown}
      {suffix && <span className="trust-metric-plus">{suffix}</span>}
    </div>
  );
}

function WorkflowRowList({ items }: { items: WorkflowRowItem[] }) {
  return (
    <div className="trust-row-list">
      {items.map((item, idx) => {
        const rowVars = {
          '--item-color': item.color,
          '--item-icon-bg': `${item.color}16`,
          '--item-badge-bg': `${item.color}14`,
        } as CSSProperties;

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.34, delay: idx * 0.08 }}
            className="trust-row-card"
            style={rowVars}
          >
            <div className="trust-row-main">
              <span className="trust-row-icon" aria-hidden="true">
                <i className={`pi ${item.icon}`} />
              </span>
              <div className="trust-row-text">
                <div className="trust-row-title">{item.title}</div>
                {item.detail && <div className="trust-row-subtitle">{item.detail}</div>}
              </div>
            </div>
            <span className="trust-row-badge">{item.badge}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Interactive workflow scene matching the active sector cluster.
 * Uses pure semantic classes from TrustBar.css for easy visual customization.
 */
function DomainWorkflowScene({
  clusterId,
  accent,
  isHindi,
}: {
  clusterId: string;
  accent: string;
  isHindi: boolean;
}) {
  if (clusterId === 'education') {
    const steps = isHindi
      ? ['छात्र आवेदन', 'शुल्क व परीक्षा', 'डिजिटल परिणाम']
      : ['Student Entry', 'Fee & Exam', 'Result Ready'];
    const suites: WorkflowRowItem[] = isHindi
      ? [
          { title: 'स्कूल मैनेजमेंट सिस्टम', detail: 'हाज़िरी, टाइमटेबल व फीस', badge: '98+ मॉड्यूल', color: '#4f46e5', icon: 'pi-graduation-cap' },
          { title: 'University Management', detail: 'एडमिशन, परीक्षा व डिग्री', badge: '55+ मॉड्यूल', color: '#d97706', icon: 'pi-building-columns' },
          { title: 'खेल परिषद', detail: 'खिलाड़ी पंजीकरण व चयन', badge: 'ऑनलाइन', color: '#059669', icon: 'pi-star' },
        ]
      : [
          { title: 'School Management System', detail: 'Attendance, Timetable & Fees', badge: '98+ Modules', color: '#4f46e5', icon: 'pi-graduation-cap' },
          { title: 'University Management', detail: 'Admissions, Exams & Degrees', badge: '55+ Modules', color: '#d97706', icon: 'pi-building-columns' },
          { title: 'Sports Councils', detail: 'Player Trials & Selection', badge: 'Unified', color: '#059669', icon: 'pi-star' },
        ];

    return (
      <div className="trust-scene-stack">
        <div className="trust-steps-grid">
          {steps.map((step, i) => {
            const isFinal = i === 2;
            const stepVars = {
              '--step-border': `${accent}55`,
              '--step-bg': `${accent}10`,
            } as CSSProperties;

            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className={`trust-step-pill ${isFinal ? 'trust-step-pill--active' : ''}`}
                style={isFinal ? stepVars : undefined}
              >
                <span
                  className="trust-step-dot"
                  style={{ backgroundColor: isFinal ? '#10b981' : accent }}
                />
                <span className="trust-step-label">{step}</span>
              </motion.div>
            );
          })}
        </div>

        <WorkflowRowList items={suites} />
      </div>
    );
  }

  if (clusterId === 'agri') {
    const stages: WorkflowRowItem[] = isHindi
      ? [
          { title: 'सीड ट्रैकिंग', detail: 'लॉट प्रमाणन, लैब जांच व खेत तक वितरण', badge: 'बीज से खेत तक', color: '#059669', icon: 'pi-verified' },
          { title: 'वन और ई-नर्सरी', detail: 'पौध स्टॉक, जियो-टैग रोपण व नर्सरी रिकॉर्ड', badge: 'GPS लोकेशन', color: '#0d9488', icon: 'pi-map-marker' },
          { title: 'सहकारी डेयरी', detail: 'दुग्ध संग्रहण, फैट जांच व किसान भुगतान', badge: 'दैनिक संग्रहण', color: '#0284c7', icon: 'pi-sync' },
        ]
      : [
          { title: 'Seed Traceability', detail: 'Lot certification, lab checks & farm distribution', badge: 'Batch Tracked', color: '#059669', icon: 'pi-verified' },
          { title: 'Forest & e-Nursery', detail: 'Sapling stock, geo-tagged plantation & beat logs', badge: 'GPS Mapped', color: '#0d9488', icon: 'pi-map-marker' },
          { title: 'Cooperative Dairy', detail: 'Milk society intake, fat testing & farmer payouts', badge: 'Daily Collection', color: '#0284c7', icon: 'pi-sync' },
        ];

    return <WorkflowRowList items={stages} />;
  }

  if (clusterId === 'finance') {
    const flowNodes: WorkflowRowItem[] = isHindi
      ? [
          { title: 'Budget & Finance', detail: 'बिल व डुप्लीकेट जांच', badge: '64+ मॉड्यूल', color: '#0284c7', icon: 'pi-wallet' },
          { title: 'मेकर → चेकर अप्रूवल', detail: 'हर एंट्री का पूरा ऑडिट ट्रेल', badge: 'ऑडिट रेडी', color: '#10b981', icon: 'pi-check-circle' },
          { title: 'HR Bridge', detail: 'हाज़िरी से सीधा मासिक वेतन', badge: '25+ मॉड्यूल', color: '#7c3aed', icon: 'pi-users' },
        ]
      : [
          { title: 'Budget & Finance', detail: 'Vouchers & Duplicate Bill Check', badge: '64+ Modules', color: '#0284c7', icon: 'pi-wallet' },
          { title: 'Maker → Checker Flow', detail: 'Step-by-step approval trail', badge: 'Audit Ready', color: '#10b981', icon: 'pi-check-circle' },
          { title: 'HR Bridge', detail: 'Attendance-linked monthly salary', badge: '25+ Modules', color: '#7c3aed', icon: 'pi-users' },
        ];

    return <WorkflowRowList items={flowNodes} />;
  }

  const governanceChecks: WorkflowRowItem[] = isHindi
    ? [
        { title: 'ई-वर्क परमिट सिस्टम', badge: 'सुरक्षा स्वीकृति', color: '#ea580c', icon: 'pi-check-circle' },
        { title: 'विधिक केस प्रबंधन', badge: 'सुनवाई अलर्ट', color: '#e11d48', icon: 'pi-shield' },
        { title: 'संपत्ति व जियो ट्रैकिंग', badge: 'लाइव लोकेशन', color: '#2563eb', icon: 'pi-box' },
      ]
    : [
        { title: 'e-Work Permit System', badge: 'Safety Verified', color: '#ea580c', icon: 'pi-check-circle' },
        { title: 'Legal Case Management', badge: 'Hearing Alerts', color: '#e11d48', icon: 'pi-shield' },
        { title: 'Asset & Geo Tracking', badge: 'Live Location', color: '#2563eb', icon: 'pi-box' },
      ];

  return <WorkflowRowList items={governanceChecks} />;
}

export default function TrustBar() {
  const { t, i18n } = useTranslation();
  const isHindi = Boolean(i18n.language?.startsWith('hi'));
  const prefersReducedMotion = useReducedMotion();
  const [activeCluster, setActiveCluster] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectorNames = t('trustBar.sectors', { returnObjects: true }) as string[];
  const clusters = t('trustBar.clusters', { returnObjects: true }) as ClusterCopy[];
  const metrics = t('trustBar.metrics', { returnObjects: true }) as TopMetric[];

  const safeClusters = Array.isArray(clusters) ? clusters : [];
  const safeMetrics = Array.isArray(metrics) ? metrics : [];
  const safeSectors = Array.isArray(sectorNames) ? sectorNames : [];

  useEffect(() => {
    if (prefersReducedMotion || isPaused || safeClusters.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveCluster((prev) => (prev + 1) % safeClusters.length);
    }, CYCLE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, safeClusters.length]);

  const currentCluster = safeClusters[activeCluster];

  const activeClusterSectors = safeSectors
    .map((name, idx) => ({ name, meta: SECTOR_META[idx % SECTOR_META.length] }))
    .filter((entry) => entry.meta.clusterIdx === activeCluster);

  const tabsRow = useHorizontalScrollRow(`${isHindi}-${safeClusters.length}`);

  // Keep active cluster pill horizontally visible & centered on mobile without clipping its edges
  useEffect(() => {
    const container = tabsRow.ref.current;
    if (!container || container.scrollWidth <= container.clientWidth + 4) return;
    const activeBtn = container.children[activeCluster] as HTMLElement | undefined;
    if (!activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const leftPadding = Math.max(0, (container.clientWidth - btnRect.width) / 2);
    const targetLeft = container.scrollLeft + (btnRect.left - containerRect.left) - leftPadding;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

    container.scrollTo({
      left: Math.min(maxScroll, Math.max(0, targetLeft)),
      behavior: 'smooth',
    });
  }, [activeCluster, tabsRow.ref]);

  const liveBadgeStyle = currentCluster
    ? ({
        '--badge-accent': currentCluster.accent,
        '--badge-bg': `${currentCluster.accent}14`,
      } as CSSProperties)
    : undefined;

  return (
    <section
      id="sectors"
      aria-label={t('trustBar.headingLine1')}
      className="trust-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="trust-container">
        {/* Top Row: Editorial Heading + Count-Up Tabular Metrics */}
        <div className="trust-top-row">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="trust-eyebrow"
            >
              <span className="trust-eyebrow-dot" />
              <span>{t('trustBar.eyebrow')}</span>
            </motion.div>

            <h2 className="heading">
              <SplitTextHeading
                lines={[
                  { text: t('trustBar.headingLine1') },
                  { text: t('trustBar.headingLine2'), className: 'blue-text' },
                ]}
              />
            </h2>
          </div>

          <div className="trust-metrics-band">
            {safeMetrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="trust-metric-cell"
              >
                <AnimatedMetricValue value={metric.value} />
                <div className="trust-metric-label">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Animated Full-Width Horizontal Rule Draw */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="trust-row-divider"
        />

        {/* Bottom Stage: Domain Switcher (Left) + Live Visual Workflow Preview (Right) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="trust-stage"
        >
          {/* Left: Domain Selector Tabs & Spotlight Copy */}
          <div>
            <div className="trust-tabs-shell">
              {tabsRow.hasOverflow && (
                <button
                  type="button"
                  onClick={() => setActiveCluster((prev) => Math.max(0, prev - 1))}
                  disabled={activeCluster <= 0}
                  aria-label={isHindi ? 'पिछला डोमेन चुनें' : 'Previous domain'}
                  className="trust-scroll-nav trust-scroll-nav--light"
                >
                  <i className="pi pi-chevron-left" aria-hidden="true" />
                </button>
              )}

              <div
                ref={tabsRow.ref}
                onScroll={tabsRow.sync}
                className="trust-tabs"
                role="tablist"
                aria-label={t('trustBar.eyebrow')}
              >
                {safeClusters.map((cluster, idx) => {
                  const isActive = idx === activeCluster;
                  return (
                    <button
                      key={cluster.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCluster(idx)}
                      className={`trust-tab-btn ${isActive ? 'trust-tab-btn--active' : ''}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="trustClusterPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="trust-tab-pill"
                        />
                      )}
                      <span className="trust-tab-text">{cluster.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              {tabsRow.hasOverflow && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveCluster((prev) => Math.min(safeClusters.length - 1, prev + 1))
                  }
                  disabled={activeCluster >= safeClusters.length - 1}
                  aria-label={isHindi ? 'अगला डोमेन चुनें' : 'Next domain'}
                  className="trust-scroll-nav trust-scroll-nav--light"
                >
                  <i className="pi pi-chevron-right" aria-hidden="true" />
                </button>
              )}
            </div>

            {currentCluster && (
              <div className="trust-spotlight-box">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCluster.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(3px)' }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="trust-spotlight-title">{currentCluster.title}</h3>
                    <p className="trust-spotlight-desc">{currentCluster.description}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="trust-progress-track" aria-hidden="true">
                  <motion.div
                    key={`progress-${currentCluster.id}-${isPaused ? 'paused' : 'run'}`}
                    className="trust-progress-bar"
                    style={{ backgroundColor: currentCluster.accent }}
                    initial={{ width: isPaused ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={
                      isPaused || prefersReducedMotion
                        ? { duration: 0.2 }
                        : { duration: CYCLE_DURATION_MS / 1000, ease: 'linear' }
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Domain Workflow Preview Stage */}
          {currentCluster && (
            <div className="trust-visual-stage">
              <div className="trust-visual-window">
                <div className="trust-visual-topbar">
                  <div className="trust-topbar-left">
                    <div className="trust-visual-dots" aria-hidden="true">
                      {WINDOW_DOTS.map((dot) => (
                        <motion.span
                          key={dot.cls}
                          className={`trust-visual-dot ${dot.cls}`}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: [0, -3.5, 0],
                                  scale: [1, 1.18, 1],
                                  opacity: [0.65, 1, 0.65],
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  duration: 1.5,
                                  repeat: Infinity,
                                  repeatDelay: 0.9,
                                  delay: dot.delay,
                                  ease: 'easeInOut',
                                }
                          }
                        />
                      ))}
                    </div>
                    <span className="trust-topbar-title">{currentCluster.tabLabel}</span>
                  </div>
                  <span className="trust-live-badge" style={liveBadgeStyle}>
                    <span className="trust-live-dot" aria-hidden="true" />
                    {isHindi ? 'लाइव वर्कफ़्लो' : 'Live Workflow'}
                  </span>
                </div>

                <div className="trust-visual-body">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentCluster.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <DomainWorkflowScene
                        clusterId={currentCluster.id}
                        accent={currentCluster.accent}
                        isHindi={isHindi}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Clean active sector pills beneath visual frame (Mobile: continuous auto-marquee; Tablet+: wrap) */}
              <div className="trust-stage-footer">
                <div
                  key={currentCluster.id}
                  className="trust-footer-track"
                  style={
                    {
                      '--footer-marquee-duration': `${Math.max(14, activeClusterSectors.length * 4)}s`,
                    } as CSSProperties
                  }
                >
                  <div className="trust-footer-group">
                    {activeClusterSectors.map((sector) => (
                      <span key={sector.name} className="trust-stage-chip">
                        <i
                          className={`pi ${sector.meta.icon} trust-chip-icon`}
                          style={{ color: sector.meta.color }}
                        />
                        <span>{sector.name}</span>
                      </span>
                    ))}
                  </div>
                  <div className="trust-footer-group trust-footer-group--dup" aria-hidden="true">
                    {activeClusterSectors.map((sector) => (
                      <span key={`${sector.name}-dup`} className="trust-stage-chip">
                        <i
                          className={`pi ${sector.meta.icon} trust-chip-icon`}
                          style={{ color: sector.meta.color }}
                        />
                        <span>{sector.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
