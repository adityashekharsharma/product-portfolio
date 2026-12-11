import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function ScrollToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState<boolean>(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SVG circle geometry (radius 20, circumference ~125.66)
  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t('scrollTop.label')}
          title={t('scrollTop.title')}
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.85 }}
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-6 right-6 z-50 w-13 h-13 rounded-full flex items-center justify-center shadow-xl cursor-pointer"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-strong)',
          }}
        >
          {/* Live Scroll Progress SVG Ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 52 52"
          >
            <circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{
                pathLength: smoothProgress,
              }}
            />
          </svg>

          {/* Animated Arrow */}
          <span
            className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{ color: 'var(--ink)' }}
          >
            <i className="pi pi-arrow-up text-xs font-bold" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
