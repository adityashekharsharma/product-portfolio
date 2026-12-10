import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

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

export interface SplitHeadingLine {
  text: string;
  className?: string;
}

interface SplitTextHeadingProps {
  lines: SplitHeadingLine[];
  staggerSec?: number;
}

function splitCharUnits(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: 'grapheme' | 'word' | 'sentence' }
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };

  const raw = IntlWithSegmenter.Segmenter
    ? Array.from(
        new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' }).segment(text),
        (s) => s.segment
      )
    : Array.from(text);

  const units: string[] = [];
  for (let i = 0; i < raw.length; i++) {
    let chunk = raw[i];
    // Keep Devanagari conjuncts (halant \u094D) and ZWJ sequences unified as single visual chars
    while ((chunk.endsWith('\u094D') || chunk.endsWith('\u200D')) && i + 1 < raw.length) {
      i += 1;
      chunk += raw[i];
    }
    units.push(chunk);
  }
  return units;
}

function buildStructuredLines(lines: SplitHeadingLine[]) {
  let charIndex = 0;
  const structuredLines = lines.map((line) => {
    const wordStrings = line.text.trim().split(/\s+/).filter(Boolean);
    const words = wordStrings.map((word) => {
      const chars = splitCharUnits(word).map((ch) => {
        const idx = charIndex;
        charIndex += 1;
        return { ch, idx };
      });
      return { word, chars };
    });
    return { className: line.className, words };
  });
  return { structuredLines, totalChars: charIndex };
}

export function SplitTextHeading({ lines, staggerSec }: SplitTextHeadingProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const linesKey = lines.map((l) => `${l.className ?? ''}:${l.text}`).join('\n');

  const { structuredLines, totalChars } = useMemo(
    () => buildStructuredLines(lines),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [linesKey]
  );

  const charStep =
    staggerSec ?? Math.max(0.012, Math.min(0.024, 0.58 / Math.max(totalChars, 1)));

  return (
    <span ref={containerRef} className="split-heading">
      <span className="sr-only">{lines.map((l) => l.text).join(' ')}</span>
      <span aria-hidden="true">
        {structuredLines.map((line, lIdx) => (
          <Fragment key={`${lIdx}-${line.className ?? 'plain'}`}>
            {lIdx > 0 && ' '}
            <span
              className={
                line.className ? `split-heading-line ${line.className}` : 'split-heading-line'
              }
            >
              {line.words.map((wordObj, wIdx) => (
                <Fragment key={`${lIdx}-${wIdx}-${wordObj.word}`}>
                  {wIdx > 0 && ' '}
                  <span className="split-heading-word">
                    {wordObj.chars.map(({ ch, idx }) => (
                      <motion.span
                        key={`${lIdx}-${wIdx}-${idx}`}
                        className="split-heading-char"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={
                          prefersReducedMotion || inView
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 14 }
                        }
                        transition={{
                          duration: 0.42,
                          delay: prefersReducedMotion ? 0 : idx * charStep,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                </Fragment>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
