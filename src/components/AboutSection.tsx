import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp, SplitTextHeading } from './animations';
import './AboutSection.css';

interface ReasonText {
  title: string;
  description: string;
}

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

const REASON_ICONS = [
  'pi-verified',
  'pi-sparkles',
  'pi-mobile',
  'pi-database',
  'pi-shield',
  'pi-users',
];

// Initial center-deck offsets & shuffled deal sequence so the 6 cards fan out into their 3x2 slots
const SHUFFLE_ORIGINS = [
  { x: 185, y: 78, rotate: -9, dealOrder: 4 },
  { x: -8, y: 90, rotate: 4, dealOrder: 1 },
  { x: -185, y: 78, rotate: 9, dealOrder: 3 },
  { x: 185, y: -78, rotate: 7, dealOrder: 2 },
  { x: 10, y: -90, rotate: -5, dealOrder: 0 },
  { x: -185, y: -78, rotate: -8, dealOrder: 5 },
];

export default function AboutSection() {
  const { t } = useTranslation();
  const [quoteIdx, setQuoteIdx] = useState<number>(0);
  const [isQuotePaused, setIsQuotePaused] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();
  const reasonsGridRef = useRef<HTMLDivElement | null>(null);
  const reasonsInView = useInView(reasonsGridRef, { once: true, amount: 0.25 });

  const reasonTexts = t('about.reasons', { returnObjects: true }) as ReasonText[];
  const reasons = REASON_ICONS.map((icon, idx) => ({
    icon,
    ...(reasonTexts[idx] ?? { title: '', description: '' }),
  }));
  const testimonials = t('about.testimonials', { returnObjects: true }) as TestimonialItem[];

  useEffect(() => {
    if (prefersReducedMotion || isQuotePaused || testimonials.length <= 1) return;
    const timer = window.setInterval(() => {
      setQuoteIdx((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isQuotePaused, testimonials.length, quoteIdx]);

  const prevQuote = () => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % testimonials.length);

  return (
    <>
      <section id="about" className="about-section section-wash-lavender relative py-20 md:py-24 px-4 sm:px-8">
        <div className="max-w-[90rem] mx-auto">
          <FadeUp>
            <div className="about-dark-block rounded-4xl px-7 py-14 sm:px-12 sm:py-16 md:px-16 md:py-20 text-white relative overflow-hidden">
              <div className="relative z-10 text-center max-w-2xl mx-auto mb-16">
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white"
                  style={{ letterSpacing: '-0.025em' }}
                >
                  <SplitTextHeading
                    lines={[
                      { text: t('about.reasonsHeadingLine1') },
                      { text: t('about.reasonsHeadingLine2') },
                    ]}
                  />
                </h2>
              </div>

              <div
                ref={reasonsGridRef}
                className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
              >
                {reasons.map((r, idx) => {
                  const origin = SHUFFLE_ORIGINS[idx % SHUFFLE_ORIGINS.length];
                  return (
                    <motion.div
                      key={r.title}
                      initial={
                        prefersReducedMotion
                          ? false
                          : {
                              opacity: 0,
                              x: origin.x,
                              y: origin.y,
                              rotate: origin.rotate,
                              scale: 0.86,
                            }
                      }
                      animate={
                        prefersReducedMotion || reasonsInView
                          ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
                          : {
                              opacity: 0,
                              x: origin.x,
                              y: origin.y,
                              rotate: origin.rotate,
                              scale: 0.86,
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              type: 'spring',
                              stiffness: 165,
                              damping: 18,
                              mass: 0.9,
                              delay: origin.dealOrder * 0.085,
                            }
                      }
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      className="text-center flex flex-col items-center rounded-2xl px-4 py-5 transition-colors duration-200 hover:bg-white/[0.04]"
                    >
                      <div className="about-reason-icon w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                        <i className={`pi ${r.icon} text-base`} />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">{r.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-300/80 max-w-xs">
                        {r.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="relative pt-20 pb-8 md:pt-24 md:pb-12 px-4 sm:px-8">
        <div className="max-w-[90rem] mx-auto">
          <FadeUp delay={0.1}>
            <div className="surface-box rounded-4xl p-7 sm:p-10 md:p-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side (ss-1 style) */}
            <div className="lg:col-span-5">
              <span
                className="font-mono-tag inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold uppercase tracking-widest mb-5"
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.10)',
                  color: 'var(--green)',
                  border: '1px solid rgba(16, 185, 129, 0.22)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{t('about.testimonialsBadge')}</span>
              </span>
              <h3
                className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                <SplitTextHeading lines={[{ text: t('about.testimonialsTitle') }]} />
              </h3>
              <p className="text-sm sm:text-base leading-relaxed mb-7" style={{ color: 'var(--ink-muted)' }}>
                {t('about.testimonialsSubtitle')}
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-full text-sm font-semibold btn-primary-pill inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{t('about.testimonialsCta')}</span>
                <i className="pi pi-arrow-right text-[10px]" />
              </button>
            </div>

            {/* Right Side Floating Card + Orb + Overlapping Quote Badge & Arrows (ss-1 style) */}
            <div
              className="lg:col-span-7 relative pt-4 pb-6"
              onMouseEnter={() => setIsQuotePaused(true)}
              onMouseLeave={() => setIsQuotePaused(false)}
              onFocusCapture={() => setIsQuotePaused(true)}
              onBlurCapture={() => setIsQuotePaused(false)}
            >
              {/* Soft lavender circular aura behind top-right */}
              <div className="testimonial-orb pointer-events-none absolute -top-6 -right-6 w-44 h-44 rounded-full" />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="card-box rounded-[28px] p-8 sm:p-10 relative"
              >
                {/* Floating top-left quote badge */}
                <div className="testimonial-quote-badge absolute -top-4 left-7 w-9 h-9 rounded-full flex items-center justify-center font-serif text-xl font-bold leading-none">
                  &ldquo;
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={quoteIdx}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      className="text-base sm:text-lg font-medium leading-relaxed mb-7 pt-2"
                      style={{ color: 'var(--ink)' }}
                    >
                      &ldquo;{testimonials[quoteIdx].quote}&rdquo;
                    </p>

                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                        style={{
                          background: 'linear-gradient(135deg, #5b5ef4, #059669)',
                          color: '#ffffff',
                        }}
                      >
                        {testimonials[quoteIdx].author
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <div className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                          {testimonials[quoteIdx].author}
                        </div>
                        <div className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                          {testimonials[quoteIdx].role}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Overlapping bottom-right arrows */}
                <div className="absolute -bottom-4 right-7 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevQuote}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      color: 'var(--ink)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <i className="pi pi-chevron-left text-xs" />
                  </button>
                  <button
                    type="button"
                    onClick={nextQuote}
                    aria-label="Next testimonial"
                    className="w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      color: 'var(--ink)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <i className="pi pi-chevron-right text-xs" />
                  </button>
                </div>
              </motion.div>

              {/* 3 Pagination Dots centered below card */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.author}
                    type="button"
                    onClick={() => setQuoteIdx(idx)}
                    aria-label={`Show testimonial ${idx + 1}`}
                    className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: quoteIdx === idx ? 18 : 8,
                      backgroundColor: quoteIdx === idx ? 'var(--pill-bg)' : 'var(--border-strong)',
                    }}
                  />
                ))}
              </div>
            </div>
            </div>
          </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
