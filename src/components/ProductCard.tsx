import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './ProductCard.css';

interface ProductVideoMedia {
  webm?: string;
  mp4?: string;
  poster?: string;
}

/**
 * Drop web-optimized screen recordings into public/videos/ and map them here.
 * When empty for a product, ProductDemoVideo renders an interactive DOM workflow preview synced with module chapters.
 */
const PRODUCT_VIDEO_SOURCES: Record<string, ProductVideoMedia | undefined> = {
  'school-erp': {
    mp4: '/videos/school-demo.mp4',
    poster: '/videos/school-poster.jpg',
  },
  iums: {
    mp4: '/videos/iums-demo.mp4',
    poster: '/videos/iums-poster.jpg',
  },
  finance: {
    mp4: '/videos/finance-demo.mp4',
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

function stripMarkdownBold(text: string): string {
  return text.replace(/\*\*/g, '');
}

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
  const { i18n } = useTranslation();
  const isHindi = Boolean(i18n.language?.startsWith('hi'));
  const prefersReducedMotion = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapRef, { amount: 0.2 });
  const [isPlaying, setIsPlaying] = useState(true);

  const customVideo = PRODUCT_VIDEO_SOURCES[product.id];
  const hasRealVideo = Boolean(customVideo?.webm || customVideo?.mp4);
  const chapters = moduleTitles.slice(0, 4);
  const currentTitle = chapters[activeChapterIdx] ?? product.shortName;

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
    return (
      <div ref={wrapRef} className="pcard-native-wrap">
        <video
          key={product.id}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          poster={customVideo.poster}
          aria-label={`${product.shortName} walkthrough video`}
          className="pcard-video-native"
        >
          {customVideo.webm && <source src={customVideo.webm} type="video/webm" />}
          {customVideo.mp4 && <source src={customVideo.mp4} type="video/mp4" />}
        </video>
      </div>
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
                      {isHindi ? 'लाइव सिंक' : 'Live Sync'}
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
                                    {isHindi ? 'सक्रिय' : 'Active'}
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
                      {isPlaying
                        ? isHindi
                          ? 'रोकें'
                          : 'Pause'
                        : isHindi
                          ? 'चलाएं'
                          : 'Play'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pcard-track-row" aria-label="Video chapters">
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
  onOpenProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductCard({
  product,
  index,
  isHighlighted = false,
  onOpenProduct,
  onRequestDemo,
}: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const isHindi = Boolean(i18n.language?.startsWith('hi'));
  const prefersReducedMotion = useReducedMotion();
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [videoChapterIdx, setVideoChapterIdx] = useState(0);

  const bezelTheme = SUITE_BEZELS[product.id] ?? {
    bezelBg: 'rgba(37, 99, 235, 0.07)',
    border: 'rgba(37, 99, 235, 0.22)',
    accent: product.color,
  };

  const modulesList = product.modules.slice(0, 4);
  const moduleTitles = modulesList.map((m) => m.title);
  const activeModule = modulesList[activeModIdx] ?? modulesList[0];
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
        {/* Column A: Editorial Info + Non-Shifting 2×2 Module Selector */}
        <div className="pcard-info-col">
          <div className="pcard-badges">
            <span className="pcard-index-pill">
              0{index + 1} · {product.shortName}
            </span>
            {product.stats[0] && (
              <span className="pcard-stat-pill">{product.stats[0].value}</span>
            )}
          </div>

          <h3 className="pcard-title">{product.name}</h3>
          <p className="pcard-desc">{product.tagline}</p>

          {/* Interactive 2×2 Module Tabs + Fixed-Height Detail Box (Zero Page Jump) */}
          <div className="pcard-modules-header">
            <span className="pcard-modules-label">
              {isHindi ? 'प्रमुख मॉड्यूल्स' : 'Modules Included'}
            </span>
            <span className="pcard-modules-hint">
              {isHindi ? 'देखने के लिए क्लिक करें' : 'Select to preview'}
            </span>
          </div>

          <div className="pcard-modules-tabs">
            {modulesList.map((mod, mIdx) => {
              const isSelected = mIdx === activeModIdx;
              return (
                <button
                  key={mod.title}
                  type="button"
                  onClick={() => {
                    setActiveModIdx(mIdx);
                    setVideoChapterIdx(mIdx);
                  }}
                  className={`pcard-mod-btn ${isSelected ? 'pcard-mod-btn--active' : ''}`}
                >
                  <span className="pcard-mod-num">0{mIdx + 1}</span>
                  <span className="pcard-mod-title">{mod.title}</span>
                </button>
              );
            })}
          </div>

          {activeModule && (
            <div className="pcard-mod-detail-box">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeModule.title}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pcard-mod-summary"
                >
                  {stripMarkdownBold(activeModule.desc)}
                </motion.p>
              </AnimatePresence>
            </div>
          )}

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
              onClick={() => onOpenProduct(product.id)}
              className="pcard-btn-secondary"
            >
              <span>{t('productCard.exploreDetails')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
          </div>
        </div>

        {/* Column B: Widescreen Video Preview */}
        <div className="pcard-media-col">
          <ProductDemoVideo
            product={product}
            moduleTitles={moduleTitles}
            accentColor={bezelTheme.accent}
            activeChapterIdx={videoChapterIdx}
            onSelectChapter={setVideoChapterIdx}
          />
        </div>
      </div>
    </motion.article>
  );
}
