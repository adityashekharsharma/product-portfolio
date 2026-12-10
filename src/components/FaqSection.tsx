import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';
import './FaqSection.css';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const { t } = useTranslation();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const faqs = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <div className="faq-grid">
          {/* Left Column: Sticky Editorial Header & Contact CTA (calm entrance so it pairs cleanly with Testimonials) */}
          <FadeUp className="faq-left-col" from={22}>
            <span className="mono-badge faq-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              {t('faq.badge')}
            </span>
            <h2 className="heading faq-heading">{t('faq.title')}</h2>
            <p className="subheading faq-subtitle">{t('faq.subtitle')}</p>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary-pill faq-cta-btn"
            >
              <span>{t('faq.cta')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
          </FadeUp>

          {/* Right Column: Sequential Right-to-Left Staggered FAQ Rows */}
          <div className="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.065,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="faq-item-card"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    border: `1px solid ${isOpen ? 'var(--border-strong)' : 'var(--border)'}`,
                    boxShadow: isOpen ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="faq-item-btn"
                  >
                    <span className="faq-item-question">{item.question}</span>
                    <span
                      className="faq-item-toggle"
                      style={{
                        backgroundColor: isOpen ? 'var(--pill-bg)' : 'var(--surface)',
                        color: isOpen ? 'var(--pill-ink)' : 'var(--ink-muted)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
                    >
                      <i className="pi pi-plus text-xs" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="faq-item-answer">{item.answer}</div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
