import { motion } from 'framer-motion';
import { FadeUp } from './animations';

const steps = [
  {
    step: 'Step 1',
    title: 'Centralize Identity (IUMS)',
    description:
      'Onboard departments, define role-based permissions, and enable Single Sign-On across every application.',
    chips: ['SSO Enabled', 'RBAC Matrix', 'MFA Ready'],
    icon: 'pi-shield',
    color: '#d97706',
  },
  {
    step: 'Step 2',
    title: 'Automate HR & Payroll (HRMS)',
    description:
      'Manage employee lifecycles, digital service books, attendance, and monthly salary runs in one place.',
    chips: ['Payroll Engine', 'Service Books', 'Leave Sync'],
    icon: 'pi-users',
    color: '#059669',
  },
  {
    step: 'Step 3',
    title: 'Unify Finance & Compliance',
    description:
      'Sync payroll postings, ledgers, budgets, and GST/TDS filings in FinancePro with complete audit readiness.',
    chips: ['Auto Ledgers', 'GST / TDS', 'Audit Ready'],
    icon: 'pi-wallet',
    color: '#5b5ef4',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 md:py-24 px-4 sm:px-6">
      {/* MailMind-style warm surface rounded container */}
      <div className="max-w-6xl mx-auto surface-box rounded-[32px] p-7 sm:p-10 md:p-14">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="mono-badge mb-4">Workflow Architecture</span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
              >
                Connected operations,
                <br />
                built without silos.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Deploy any single product on day one, or run the entire suite together on one shared
                data layer — zero duplicate entry, complete auditability.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* 3 Crisp White Step Cards inside the Surface Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="card-box rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="font-mono-tag text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {s.step}
                  </span>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${s.color}16`, color: s.color }}
                  >
                    <i className={`pi ${s.icon} text-sm`} />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2.5" style={{ color: 'var(--ink)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--ink-muted)' }}>
                  {s.description}
                </p>
              </div>

              {/* Mini UI Action Chips (like MailMind step cards) */}
              <div
                className="pt-4 border-t flex flex-wrap gap-1.5"
                style={{ borderColor: 'var(--border)' }}
              >
                {s.chips.map((chip) => (
                  <span
                    key={chip}
                    className="font-mono-tag text-[10px] px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
