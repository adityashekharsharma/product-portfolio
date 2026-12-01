import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from './animations';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Can we start with just one product instead of the full suite?',
    answer:
      'Yes. School ERP, University IUMS, Budget & Finance, and HR Bridge each work independently. You can start with one platform today and connect others later without changing your setup.',
  },
  {
    question: 'Do you support both cloud and on-premise hosting?',
    answer:
      'Yes. Private schools and growing businesses usually pick managed cloud hosting, while universities, PSUs, and government departments can deploy on their own servers or state data centers.',
  },
  {
    question: 'How do we migrate data from Tally, Excel, or an older system?',
    answer:
      'Budget & Finance includes one-click Tally Import and bank statement template mapping. For School ERP, IUMS, and HR Bridge, our onboarding team handles structured Excel and legacy data migration before go-live.',
  },
  {
    question: 'How do billing and procurement work for private vs. government buyers?',
    answer:
      'Private schools and companies can choose annual or multi-year licensing with GST invoices. Public bodies, universities, and PSUs can procure through Purchase Orders (PO), Tenders, or GeM.',
  },
  {
    question: 'Do teams get mobile access, and how long does rollout take?',
    answer:
      'Every platform works smoothly on mobile browsers, and School ERP and IUMS also ship with dedicated Android apps. Standard cloud setups go live in days, with guided training for your staff.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="mono-badge mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                Common Questions
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-[1.1] mb-4"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                Questions teams ask before getting started.
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed mb-7 max-w-md"
                style={{ color: 'var(--ink-muted)' }}
              >
                Clear answers on deployment, data migration, procurement, and support.
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 py-2.5 rounded-full text-xs font-semibold btn-secondary-pill inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Still have a question? Talk to us</span>
                <i className="pi pi-arrow-right text-[10px]" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl transition-colors duration-200 overflow-hidden"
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
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span
                        className="font-sans text-sm sm:text-[15px] font-semibold leading-snug"
                        style={{ color: 'var(--ink)' }}
                      >
                        {item.question}
                      </span>
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200"
                        style={{
                          backgroundColor: isOpen ? 'var(--pill-bg)' : 'var(--surface)',
                          color: isOpen ? 'var(--pill-ink)' : 'var(--ink-muted)',
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        <i className="pi pi-plus text-[10px]" />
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
                          <div
                            className="px-5 pb-5 sm:px-6 text-xs sm:text-sm leading-relaxed"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {item.answer}
                          </div>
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
