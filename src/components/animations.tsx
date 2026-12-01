import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: number;
}

export function FadeUp({ children, delay = 0, className = '', from = 40 }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: from }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface FadeFromProps {
  children: ReactNode;
  dir?: 'left' | 'right';
  delay?: number;
  className?: string;
}

export function FadeFrom({ children, dir = 'left', delay = 0, className = '' }: FadeFromProps) {
  const x = dir === 'left' ? -50 : 50;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface CounterProps {
  value: string;
  duration?: number;
}

export function Counter({ value, duration = 1.8 }: CounterProps) {
  const [count, setCount] = useState<number>(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState<boolean>(false);
  const match = value.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numeric = match ? parseFloat(match[1]) : Number.NaN;
  const hasDecimal = match ? match[1].includes('.') : false;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || Number.isNaN(numeric)) return;
    const t0 = Date.now();
    const id = setInterval(() => {
      const p = Math.min((Date.now() - t0) / 1000 / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const val = e * numeric;
      setCount(hasDecimal ? Number(val.toFixed(1)) : Math.floor(val));
      if (p >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [inView, numeric, hasDecimal, duration]);

  if (Number.isNaN(numeric)) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
