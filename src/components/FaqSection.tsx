import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  const faqs = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <FadeUp>
          <div className="faq-grid">
            {/* Left Column: Sticky Editorial Header & Contact CTA */}
            <div className="faq-left-col">
              <span className="mono-badge faq-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                {t('faq.badge')}
              </span>
              <h2 className="faq-heading">{t('faq.title')}</h2>
              <p className="faq-subtitle">{t('faq.subtitle')}</p>
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary-pill faq-cta-btn"
              >
                <span>{t('faq.cta')}</span>
                <i className="pi pi-arrow-right text-xs" />
              </button>
            </div>

            {/* Right Column: Single-Stack FAQ Accordions */}
            <div className="faq-list">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.question}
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
                  </div>
                );
              })}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
