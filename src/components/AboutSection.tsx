import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from './animations';
import './AboutSection.css';

interface ReasonItem {
  icon: string;
  title: string;
  description: string;
}

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

const reasons: ReasonItem[] = [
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
    description: 'Dedicated mobile apps & responsive portals for field attendance, approvals, and live dashboards.',
  },
  {
    icon: 'pi-database',
    title: 'Zero-Silo Unified Data',
    description: 'Education, University, Finance, and HR systems share data directly, without manual CSV exports.',
  },
  {
    icon: 'pi-shield',
    title: 'Single Sign-On & Role Access',
    description: 'Centralized authentication with OTP verification, MFA security, and role-level governance.',
  },
  {
    icon: 'pi-users',
    title: 'Dedicated Rollout Team',
    description: 'End-to-end onboarding, data migration, staff training, and 24/7 SLA support included.',
  },
];

const testimonials: TestimonialItem[] = [
  {
    quote:
      'Before Saral, our finance ledgers and payroll lived in separate sheets. Month-end reconciliation that took days now wraps up before evening.',
    author: 'Finance Leadership',
    role: 'Infrastructure PSU · Multi-Office Deployment',
  },
  {
    quote:
      'Managing 10,000+ employee service books and monthly payroll across regional offices used to mean juggling three vendors. HR Bridge brought it all into one place.',
    author: 'HR & Payroll Team',
    role: 'Public Sector Undertaking · 23-Module Rollout',
  },
  {
    quote:
      'With IUMS, we rolled out single sign-on and role-based permissions across every university portal and affiliated college in under two weeks.',
    author: 'Registrar & IT Office',
    role: 'State University · Campus & Affiliation Suite',
  },
];

export default function AboutSection() {
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const prevQuote = () => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % testimonials.length);

  return (
    <section id="about" className="relative pt-20 pb-14 md:pt-28 md:pb-16 px-6">
      <div className="max-w-7xl mx-auto space-y-16 md:space-y-20">
        <FadeUp>
          <div className="about-dark-block rounded-4xl px-7 py-14 sm:px-12 sm:py-16 md:px-16 md:py-20 text-white relative overflow-hidden">
            <div className="relative z-10 text-center max-w-2xl mx-auto mb-16">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white"
                style={{ letterSpacing: '-0.025em' }}
              >
                6 Reasons why Teams
                <br />
                Trust Saral
              </h2>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {reasons.map((r, idx) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="text-center flex flex-col items-center"
                >
                  <div className="about-reason-icon w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                    <i className={`pi ${r.icon} text-base`} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{r.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300/80 max-w-xs">
                    {r.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="surface-box rounded-4xl p-7 sm:p-10 md:p-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side (ss-1 style) */}
            <div className="lg:col-span-5">
              <span
                className="font-mono-tag inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-5"
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.10)',
                  color: 'var(--green)',
                  border: '1px solid rgba(16, 185, 129, 0.22)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>What Clients Say</span>
              </span>
              <h3
                className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                Built for teams that can&apos;t afford downtime.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed mb-7" style={{ color: 'var(--ink-muted)' }}>
                Schools, universities, finance teams, and HR departments use Saral to get daily work
                done without chasing multiple vendors.
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-full text-xs font-semibold btn-primary-pill inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Talk to Our Team</span>
                <i className="pi pi-arrow-right text-[10px]" />
              </button>
            </div>

            {/* Right Side Floating Card + Orb + Overlapping Quote Badge & Arrows (ss-1 style) */}
            <div className="lg:col-span-7 relative pt-4 pb-6">
              {/* Soft lavender circular aura behind top-right */}
              <div className="testimonial-orb pointer-events-none absolute -top-6 -right-6 w-44 h-44 rounded-full" />

              <div className="card-box rounded-[28px] p-8 sm:p-10 relative">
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
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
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
                        <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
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
              </div>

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
  );
}
