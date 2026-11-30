import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/* ── Fade-up on scroll ──────────────────────────────────────────── */
export function FadeUp({ children, delay = 0, className = '', from = 40 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: from }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: .8, delay, ease: [.22,1,.36,1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Fade-in from side ──────────────────────────────────────────── */
export function FadeFrom({ children, dir = 'left', delay = 0, className = '' }) {
  const x = dir === 'left' ? -50 : 50;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: .85, delay, ease: [.22,1,.36,1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger container ──────────────────────────────────────────── */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: .1, delayChildren: .05 } },
};
export const staggerChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22,1,.36,1] } },
};

/* ── Animated counter ───────────────────────────────────────────── */
export function Counter({ value, duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const num   = parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: .4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t0 = Date.now();
    const id = setInterval(() => {
      const p = Math.min((Date.now()-t0)/1000/duration, 1);
      const e = 1 - Math.pow(1-p, 3);
      setCount(Math.floor(e * num));
      if (p >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [inView, num, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}
