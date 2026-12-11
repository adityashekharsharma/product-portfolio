import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PRODUCT_HIGHLIGHT_ICONS,
  type KeyHighlightCopy,
  type KeyHighlightItem,
  type ModuleGroupCatalog,
} from '../data/productModulesCatalog';
import type { Product } from '../types/product';
import { SplitTextHeading } from './animations';
import './ProductCard.css';

interface ProductVideoMedia {
  webm?: string;
  mp4?: string;
  mobileMp4?: string;
  mobilePoster?: string;
  poster?: string;
}

/**
 * Drop web-optimized screen recordings into public/videos/ and map them here.
 * When empty for a product, ProductDemoVideo renders an interactive DOM workflow preview synced with module chapters.
 */
const PRODUCT_VIDEO_SOURCES: Record<string, ProductVideoMedia | undefined> = {
  'school-erp': {
    mp4: '/videos/school-demo.mp4?v=4',
    poster: '/videos/school-poster.jpg?v=4',
  },
  iums: {
    mp4: '/videos/iums-demo.mp4',
    poster: '/videos/iums-poster.jpg',
  },
  finance: {
    mp4: '/videos/finance-demo.mp4',
    mobileMp4: '/videos/finance-demo-mobile.mp4',
    mobilePoster: '/images/finance-mobile-img.jpg',
    poster: '/videos/finance-poster.jpg',
  },
  'hr-bridge': {
    mp4: '/videos/hr-demo.mp4',
  },
};

const SUITE_BEZELS: Record<string, { bezelBg: string; border: string; accent: string }> = {
  'school-erp': {
    bezelBg: 'rgba(79, 70, 229, 0.07)',
    border: 'rgba(79, 70, 229, 0.22)',
    accent: '#4f46e5',
  },
  iums: {
    bezelBg: 'rgba(217, 119, 6, 0.08)',
    border: 'rgba(217, 119, 6, 0.24)',
    accent: '#d97706',
  },
  finance: {
    bezelBg: 'rgba(5, 150, 105, 0.07)',
    border: 'rgba(5, 150, 105, 0.22)',
    accent: '#059669',
  },
  'hr-bridge': {
    bezelBg: 'rgba(124, 58, 237, 0.07)',
    border: 'rgba(124, 58, 237, 0.22)',
    accent: '#7c3aed',
  },
};

interface ProductDemoVideoProps {
  product: Product;
  moduleTitles: string[];
  accentColor: string;
  activeChapterIdx: number;
  onSelectChapter: (idx: number) => void;
}

const STATIC_BAR_WIDTHS = ['68%', '82%', '54%'];

function ProductDemoVideo({
  product,
  moduleTitles,
  accentColor,
  activeChapterIdx,
  onSelectChapter,
}: ProductDemoVideoProps) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapRef, { amount: 0.2 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [resumeTime, setResumeTime] = useState(0);

  const customVideo = PRODUCT_VIDEO_SOURCES[product.id];
  const hasRealVideo = Boolean(customVideo?.webm || customVideo?.mp4);
  const hasMobileVideo = Boolean(customVideo?.mobileMp4);
  const hasMobilePoster = Boolean(customVideo?.mobilePoster);
  const chapters = moduleTitles.slice(0, 4);
  const currentTitle = chapters[activeChapterIdx] ?? product.shortName;

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen]);

  const openLightbox = () => {
    const visibleVideo = Array.from(wrapRef.current?.querySelectorAll('video') ?? []).find(
      (el) => el.offsetParent !== null
    );
    setResumeTime(visibleVideo?.currentTime ?? 0);
    setIsLightboxOpen(true);
  };

  // Auto-advance interactive chapters calmly when visible & playing
  useEffect(() => {
    if (hasRealVideo || prefersReducedMotion || !isPlaying || !inView || chapters.length === 0) {
      return;
    }

    const id = window.setTimeout(() => {
      onSelectChapter((activeChapterIdx + 1) % chapters.length);
    }, 3600);

    return () => window.clearTimeout(id);
  }, [activeChapterIdx, chapters.length, hasRealVideo, inView, isPlaying, onSelectChapter, prefersReducedMotion]);

  if (hasRealVideo && customVideo) {
    const modalVideoVariants = hasMobileVideo && customVideo.mobileMp4
      ? [
          { id: 'desktop', variantClass: 'pcard-video-variant--desktop', webm: customVideo.webm, mp4: customVideo.mp4, poster: customVideo.poster },
          { id: 'mobile', variantClass: 'pcard-video-variant--mobile', webm: undefined, mp4: customVideo.mobileMp4, poster: undefined },
        ]
      : [
          { id: 'default', variantClass: '', webm: customVideo.webm, mp4: customVideo.mp4, poster: customVideo.poster },
        ];

    const inlineVideoVariants = hasMobilePoster
      ? [
          { id: 'desktop', variantClass: 'pcard-video-variant--desktop', webm: customVideo.webm, mp4: customVideo.mp4, poster: customVideo.poster },
        ]
      : modalVideoVariants;

    const wrapClass = [
      'pcard-native-wrap',
      hasMobilePoster
        ? 'pcard-native-wrap--mobile-poster'
        : hasMobileVideo
          ? 'pcard-native-wrap--has-mobile'
          : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <>
        <div ref={wrapRef} className={wrapClass}>
          {inlineVideoVariants.map((variant) => (
            <video
              key={`${product.id}-${variant.id}`}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              poster={variant.poster}
              aria-label={t('productCard.walkthroughAria', { name: product.shortName })}
              className={`pcard-video-native${variant.variantClass ? ` ${variant.variantClass}` : ''}`}
            >
              {variant.webm && <source src={variant.webm} type="video/webm" />}
              {variant.mp4 && <source src={variant.mp4} type="video/mp4" />}
            </video>
          ))}

          {hasMobilePoster && customVideo.mobilePoster && (
            <button
              type="button"
              onClick={openLightbox}
              aria-label={t('productCard.watchFullView')}
              className="pcard-mobile-preview"
            >
              <img
                src={customVideo.mobilePoster}
                alt={`${product.shortName} preview`}
                loading="lazy"
                className="pcard-mobile-preview-img"
              />
              <span className="pcard-mobile-preview-scrim" aria-hidden="true" />
              <span className="pcard-mobile-preview-center">
                <span className="pcard-play-stage" aria-hidden="true">
                  <span className="pcard-play-ripple" />
                  <span className="pcard-play-ripple pcard-play-ripple--delay" />
                  <span className="pcard-mobile-play-btn">
                    <i className="pi pi-play" />
                  </span>
                </span>
                <span className="pcard-mobile-preview-pill">
                  <i className="pi pi-video" aria-hidden="true" />
                  <span>{t('productCard.watchDemo')}</span>
                </span>
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={openLightbox}
            aria-label={t('productCard.watchFullView')}
            className="pcard-video-expand-btn"
          >
            <i className="pi pi-expand" aria-hidden="true" />
            <span>{t('productCard.fullView')}</span>
          </button>
        </div>

        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {isLightboxOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pcard-lightbox-backdrop"
                  role="dialog"
                  aria-modal="true"
                  aria-label={t('productCard.demoVideoAria', { name: product.shortName })}
                  onClick={() => setIsLightboxOpen(false)}
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`pcard-lightbox-card${hasMobileVideo ? ' pcard-lightbox-card--mobile-video' : ''}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="pcard-lightbox-header">
                      <span className="pcard-lightbox-title">{product.name}</span>
                      <button
                        type="button"
                        onClick={() => setIsLightboxOpen(false)}
                        aria-label={t('productCard.closePreview')}
                        className="pcard-lightbox-close"
                      >
                        <i className="pi pi-times" aria-hidden="true" />
                      </button>
                    </div>
                    {modalVideoVariants.map((variant) => (
                      <video
                        key={`${product.id}-modal-${variant.id}`}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        poster={variant.poster}
                        onLoadedMetadata={(e) => {
                          if (resumeTime > 0 && e.currentTarget.offsetParent !== null) {
                            e.currentTarget.currentTime = resumeTime;
                          }
                        }}
                        className={`pcard-lightbox-video${variant.variantClass ? ` ${variant.variantClass}` : ''}`}
                      >
                        {variant.webm && <source src={variant.webm} type="video/webm" />}
                        {variant.mp4 && <source src={variant.mp4} type="video/mp4" />}
                      </video>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </>
    );
  }

  return (
    <div ref={wrapRef} className="pcard-studio-bezel">
      <div className="pcard-video-window">
        <div className="pcard-video-stage">
              <div className="pcard-mock-screen">
                <div className="pcard-mock-window">
                  <div className="pcard-mock-topbar">
                    <div className="pcard-mock-topbar-left">
                      <div className="pcard-mock-dots" aria-hidden="true">
                        <span className="pcard-mock-dot bg-rose-400" />
                        <span className="pcard-mock-dot bg-amber-400" />
                        <span className="pcard-mock-dot bg-emerald-400" />
                      </div>
                      <span className="pcard-mock-title">{product.shortName}</span>
                    </div>
                    <span className="pcard-mock-sync">
                      {t('productCard.liveSync')}
                    </span>
                  </div>

                  <div className="pcard-mock-body">
                    <div className="pcard-mock-sidebar">
                      {chapters.map((chapterTitle, cIdx) => {
                        const isActive = cIdx === activeChapterIdx;
                        return (
                          <button
                            key={chapterTitle}
                            type="button"
                            onClick={() => onSelectChapter(cIdx)}
                            className={`pcard-mock-nav-item ${
                              isActive ? 'pcard-mock-nav-item--active' : ''
                            }`}
                          >
                            <span
                              className="pcard-mock-nav-dot"
                              style={{ backgroundColor: isActive ? accentColor : '#94a3b8' }}
                            />
                            <span className="pcard-mock-nav-label">{chapterTitle}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pcard-mock-content">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`${product.id}-pane-${activeChapterIdx}`}
                          initial={prefersReducedMotion ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="flex flex-col gap-2.5"
                        >
                          <div className="pcard-mock-banner">{currentTitle}</div>
                          <div className="pcard-mock-rows">
                            {STATIC_BAR_WIDTHS.map((widthVal, rIdx) => {
                              const rotatedWidth =
                                STATIC_BAR_WIDTHS[(rIdx + activeChapterIdx) % STATIC_BAR_WIDTHS.length];
                              return (
                                <div key={`${rIdx}-${widthVal}`} className="pcard-mock-row">
                                  <div
                                    className="pcard-mock-bar"
                                    style={{
                                      width: rotatedWidth,
                                      opacity: rIdx === 0 ? 0.85 : 0.38,
                                    }}
                                  />
                                  <span className="pcard-mock-active-pill">
                                    {t('productCard.activeStatus')}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Player Dock Directly Beneath Screen (Zero Overlay Clutter) */}
            <div className="pcard-player-dock">
              <div className="pcard-player-row">
                <div className="pcard-player-left">
                  <span className="pcard-live-dot" aria-hidden="true" />
                  <span className="pcard-player-caption">
                    0{activeChapterIdx + 1} · {currentTitle}
                  </span>
                </div>

                <div className="pcard-player-controls">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    className="pcard-play-btn"
                  >
                    <i className={`pi ${isPlaying ? 'pi-pause' : 'pi-play'} text-xs`} />
                    <span>
                      {isPlaying ? t('productCard.pause') : t('productCard.play')}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pcard-track-row" aria-label={t('productCard.chaptersAria')}>
                {chapters.map((title, cIdx) => {
                  const isPast = cIdx < activeChapterIdx;
                  const isCurrent = cIdx === activeChapterIdx;

                  return (
                    <button
                      key={title}
                      type="button"
                      title={title}
                      onClick={() => onSelectChapter(cIdx)}
                      className="pcard-chapter-seg"
                    >
                      {isCurrent && isPlaying && inView && !prefersReducedMotion ? (
                        <motion.div
                          key={`fill-${product.id}-${cIdx}`}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 3.6, ease: 'linear' }}
                          className="pcard-chapter-fill"
                          style={{ backgroundColor: accentColor }}
                        />
                      ) : (
                        <div
                          className="pcard-chapter-fill"
                          style={{
                            width: isPast || isCurrent ? '100%' : '0%',
                            backgroundColor: accentColor,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );
    }

interface ProductCardProps {
  product: Product;
  index: number;
  isHighlighted?: boolean;
  onOpenProduct?: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductCard({
  product,
  index,
  isHighlighted = false,
  onRequestDemo,
}: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [activeModIdx, setActiveModIdx] = useState<'all' | number>('all');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [videoChapterIdx, setVideoChapterIdx] = useState(0);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const filterRowRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const hasFilterOverflow = canScrollPrev || canScrollNext;

  const syncFilterScrollState = () => {
    const el = filterRowRef.current;
    if (!el) return;
    const prev = el.scrollLeft > 4;
    const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanScrollPrev(prev);
    setCanScrollNext(next);
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    syncFilterScrollState();
    const rafId = window.requestAnimationFrame(syncFilterScrollState);
    const el = filterRowRef.current;
    if (!el) {
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => syncFilterScrollState());
    observer.observe(el);
    if (el.parentElement) observer.observe(el.parentElement);
    window.addEventListener('resize', syncFilterScrollState);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', syncFilterScrollState);
    };
  }, [i18n.language, product.id, isDrawerOpen]);

  const scrollFilterRow = (dir: -1 | 1) => {
    const el = filterRowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 200, behavior: 'smooth' });
  };

  const toggleModulesDrawer = () => {
    setIsDrawerOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          drawerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 200);
      }
      return next;
    });
  };

  const bezelTheme = SUITE_BEZELS[product.id] ?? {
    bezelBg: 'rgba(37, 99, 235, 0.07)',
    border: 'rgba(37, 99, 235, 0.22)',
    accent: product.color,
  };

  const modulesList = product.modules.slice(0, 4);
  const moduleTitles = modulesList.map((m) => m.title);
  const rawCatalogGroups = t(`moduleCatalog.${product.id}`, {
    ns: 'catalog',
    returnObjects: true,
  });
  const catalogGroups: ModuleGroupCatalog[] = Array.isArray(rawCatalogGroups)
    ? (rawCatalogGroups as ModuleGroupCatalog[])
    : modulesList.map((m) => ({
        shortLabel: m.title,
        items: [{ name: m.title, brief: m.desc.replace(/\*\*/g, '') }],
      }));

  const allSubModules = catalogGroups.flatMap((group) => group.items);
  const rawHighlights = t(`keyHighlights.${product.id}`, {
    ns: 'catalog',
    returnObjects: true,
  });
  const highlightIcons = PRODUCT_HIGHLIGHT_ICONS[product.id] ?? [];
  const highlightsList: KeyHighlightItem[] = Array.isArray(rawHighlights)
    ? (rawHighlights as KeyHighlightCopy[]).map((entry, hIdx) => ({
        icon: highlightIcons[hIdx] ?? 'pi-check',
        title: entry.title,
        detail: entry.detail,
      }))
    : product.features.slice(0, 4).map((feat) => ({
        icon: 'pi-check',
        title: feat,
        detail: '',
      }));

  const isReversed = index % 2 === 1;

  const chapterVars = {
    '--suite-accent': bezelTheme.accent,
    '--suite-soft': `${bezelTheme.accent}14`,
    '--suite-border': bezelTheme.border,
    '--suite-bezel': bezelTheme.bezelBg,
  } as CSSProperties;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={chapterVars}
      className={`pcard-chapter ${isHighlighted ? 'pcard-chapter--highlighted' : ''}`}
    >
      <div className={`pcard-grid ${isReversed ? 'pcard-grid--reversed' : ''}`}>
        {/* Column A: Editorial Info + Unique Key Highlights (Zero Module Duplication) */}
        <div className="pcard-info-col">
          <div className="pcard-badges">
            <span className="pcard-index-pill">
              0{index + 1} · {product.category}
            </span>
            {product.stats[0] && (
              <span className="pcard-stat-pill">{product.stats[0].value}</span>
            )}
          </div>

          <h3 className="pcard-title">
            <SplitTextHeading lines={[{ text: product.name }]} />
          </h3>
          <p className="pcard-desc">{product.tagline}</p>

          <div className="pcard-highlights-header">
            <span className="pcard-modules-label">
              {t('productCard.keyHighlights')}
            </span>
          </div>

          <div className="pcard-highlights-list">
            {highlightsList.map((item, hIdx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: hIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="pcard-highlight-row"
              >
                <span className="pcard-highlight-icon" aria-hidden="true">
                  <i className={`pi ${item.icon}`} />
                </span>
                <div className="pcard-highlight-body">
                  <div className="pcard-highlight-title">{item.title}</div>
                  {item.detail && <div className="pcard-highlight-detail">{item.detail}</div>}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="pcard-actions">
            <button
              type="button"
              onClick={() => onRequestDemo(product.name)}
              className="pcard-btn-primary"
            >
              <span>{t('productCard.requestDemo')}</span>
              <i className="pi pi-calendar text-xs" />
            </button>

            <button
              type="button"
              onClick={toggleModulesDrawer}
              aria-expanded={isDrawerOpen}
              className="pcard-expand-btn"
            >
              <span>
                {isDrawerOpen
                  ? t('productCard.hideModules')
                  : t('productCard.showModulesCount', { count: allSubModules.length })}
              </span>
              <i
                className={`pi ${isDrawerOpen ? 'pi-chevron-up' : 'pi-chevron-down'} text-[10px]`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Column B: Widescreen Video Preview with Smooth Motion Entrance */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.975 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="pcard-media-col"
        >
          <ProductDemoVideo
            product={product}
            moduleTitles={moduleTitles}
            accentColor={bezelTheme.accent}
            activeChapterIdx={videoChapterIdx}
            onSelectChapter={setVideoChapterIdx}
          />
        </motion.div>
      </div>

      {/* Expandable Full-Width Modules Directory (Single Source of Truth — Zero Duplication) */}
      <AnimatePresence initial={false}>
        {isDrawerOpen && (
          <motion.div
            ref={drawerRef}
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pcard-all-drawer"
          >
            <div className="pcard-drawer-topbar">
              <span className="pcard-drawer-heading">
                {t('productCard.completeDirectory', { count: allSubModules.length })}
              </span>

              <div className="pcard-filter-shell">
                {hasFilterOverflow && (
                  <button
                    type="button"
                    onClick={() => scrollFilterRow(-1)}
                    disabled={!canScrollPrev}
                    aria-label={t('productCard.scrollPrev')}
                    className="pcard-filter-nav"
                  >
                    <i className="pi pi-chevron-left text-[11px]" aria-hidden="true" />
                  </button>
                )}

                <div
                  ref={filterRowRef}
                  onScroll={syncFilterScrollState}
                  className="pcard-filter-bar"
                  role="tablist"
                  aria-label={product.shortName}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeModIdx === 'all'}
                    onClick={(e) => {
                      setActiveModIdx('all');
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
                    }}
                    className={`pcard-filter-chip ${
                      activeModIdx === 'all' ? 'pcard-filter-chip--active' : ''
                    }`}
                  >
                    {activeModIdx === 'all' && (
                      <motion.span
                        layoutId={`pcard-filter-bg-${product.id}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="pcard-filter-bg"
                      />
                    )}
                    <span className="pcard-filter-label">
                      {t('productCard.allModulesCount', { count: allSubModules.length })}
                    </span>
                  </button>

                  {catalogGroups.map((group, gIdx) => {
                    const isSelected = activeModIdx === gIdx;
                    return (
                      <button
                        key={group.shortLabel}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={(e) => {
                          setActiveModIdx(gIdx);
                          setVideoChapterIdx(gIdx);
                          e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
                        }}
                        className={`pcard-filter-chip ${isSelected ? 'pcard-filter-chip--active' : ''}`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId={`pcard-filter-bg-${product.id}`}
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="pcard-filter-bg"
                          />
                        )}
                        <span className="pcard-filter-label">
                          {group.shortLabel} ({group.items.length})
                        </span>
                      </button>
                    );
                  })}
                </div>

                {hasFilterOverflow && (
                  <button
                    type="button"
                    onClick={() => scrollFilterRow(1)}
                    disabled={!canScrollNext}
                    aria-label={t('productCard.scrollNext')}
                    className="pcard-filter-nav"
                  >
                    <i className="pi pi-chevron-right text-[11px]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {activeModIdx === 'all' ? (
                <motion.div
                  key={`${product.id}-drawer-all`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="pcard-drawer-grid"
                >
                  {catalogGroups.map((group, gIdx) => (
                    <div key={group.shortLabel} className="pcard-drawer-col">
                      <div className="pcard-drawer-col-head">
                        <span>0{gIdx + 1}</span>
                        <span>·</span>
                        <span>{group.shortLabel}</span>
                      </div>
                      <div className="pcard-drawer-items">
                        {group.items.map((item) => (
                          <div key={item.name}>
                            <div className="pcard-drawer-item-name">{item.name}</div>
                            <div className="pcard-drawer-item-brief">{item.brief}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`${product.id}-drawer-cat-${activeModIdx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="pcard-drawer-single-grid"
                >
                  {(catalogGroups[activeModIdx]?.items ?? []).map((item) => (
                    <div key={item.name} className="pcard-drawer-single-card">
                      <div>
                        <div className="pcard-drawer-item-name">{item.name}</div>
                        <div className="pcard-drawer-item-brief">{item.brief}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
