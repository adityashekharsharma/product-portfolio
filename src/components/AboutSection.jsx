import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp, Counter } from './animations';

const reasons = [
  {
    icon: 'pi-verified',
    title: 'Compliance-Ready for India',
    description: 'Built from day one for GST, TDS, GFR guidelines, NIC standards, and government audit trails.',
  },
  {
    icon: 'pi-sparkles',
    title: 'AI-Assisted Anomaly Checks',
    description: 'Smart alerts catch duplicate bills, payroll variances, and unusual logins before they escalate.',
  },
  {
    icon: 'pi-mobile',
    title: 'Mobile-Compatible Workflows',
    description: 'Approve vouchers, review leave requests, and inspect live dashboards from any phone or tablet.',
  },
  {
    icon: 'pi-database',
    title: 'Zero-Silo Unified Data',
    description: 'FinancePro, HRMSuite, and IUMSystem share one live database — no manual CSV exports.',
  },
  {
    icon: 'pi-shield',
    title: 'Enterprise SSO & RBAC',
    description: 'Centralized authentication via IUMS with multi-factor security and role-level governance.',
  },
  {
    icon: 'pi-users',
    title: 'Dedicated Rollout Team',
    description: 'End-to-end onboarding, data migration, staff training, and 24/7 SLA support included.',
  },
];

const testimonials = [
  {
    quote:
      'CoreSuite unified our finance ledgers, payroll, and user access into one predictable system. Month-end reconciliation that used to take days now finishes in hours.',
    author: 'Rajeshwar Verma',
    role: 'Chief Finance Officer · State Infrastructure PSU',
  },
  {
    quote:
      'Managing 10,000+ employee service books and monthly payroll across regional offices used to require three separate vendors. HRMSuite replaced all of them seamlessly.',
    author: 'Meenakshi Iyer',
    role: 'Director of Human Resources · Public Sector Undertaking',
  },
  {
    quote:
      'With IUMSystem, we enforced single sign-on and granular role permissions across every internal portal in under two weeks without disrupting daily operations.',
    author: 'Vikramaditya Nair',
    role: 'Head of IT & Security · Autonomous Authority',
  },
];

export default function AboutSection() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  const prevQuote = () => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % testimonials.length);

  return (
    <section id="about" className="relative py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Clean ss-2 style Dark Gradient Block (Uniform width, borderless centered 3x2 icons) */}
        <FadeUp>
          <div
            className="rounded-[32px] px-7 py-14 sm:px-12 sm:py-16 md:px-16 md:py-20 text-white relative overflow-hidden"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(91, 94, 244, 0.22) 0%, transparent 65%), linear-gradient(160deg, #090b14 0%, #0e1326 55%, #070910 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 32px 72px -24px rgba(10, 12, 24, 0.4)',
            }}
          >
            <div className="relative z-10 text-center max-w-2xl mx-auto mb-16">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white"
                style={{ letterSpacing: '-0.03em' }}
              >
                6 Reasons why Teams
                <br />
                Trust CoreSuite
              </h2>
            </div>

            {/* Borderless Centered 3x2 Icon Grid (Matching ss-2) */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mb-16">
              {reasons.map((r, idx) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="text-center flex flex-col items-center"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      color: '#ffffff',
                    }}
                  >
                    <i className={`pi ${r.icon} text-base`} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{r.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300/80 max-w-xs">
                    {r.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Clean Bottom Metric Strip */}
            <div
              className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t"
              style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            >
              {[
                { value: '100+', label: 'Organizations' },
                { value: '50K+', label: 'Active Users' },
                { value: '10+', label: 'Years Experience' },
                { value: '99.9%', label: 'Uptime SLA' },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <div
                    className="text-3xl sm:text-4xl font-bold text-white mb-1"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    <Counter value={m.value} />
                  </div>
                  <div className="font-mono-tag text-[11px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Testimonial / Social Proof Section */}
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="mono-badge mb-4">Customer Impact</span>
              <h3
                className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
                style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
              >
                Teams across India rely on CoreSuite every day.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                From state highway authorities to large public sector finance departments, our
                platforms power daily operations with zero compromise.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="card-box rounded-3xl p-8 sm:p-10 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quoteIdx}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <i
                      className="pi pi-quote-left text-2xl mb-4 block"
                      style={{ color: 'var(--accent)' }}
                    />
                    <p
                      className="text-lg sm:text-xl font-medium leading-relaxed mb-8"
                      style={{ color: 'var(--ink)' }}
                    >
                      &ldquo;{testimonials[quoteIdx].quote}&rdquo;
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between gap-4 pt-5 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                      {testimonials[quoteIdx].author}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {testimonials[quoteIdx].role}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevQuote}
                      aria-label="Previous testimonial"
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--surface)',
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
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--pill-ink)',
                      }}
                    >
                      <i className="pi pi-chevron-right text-xs" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
