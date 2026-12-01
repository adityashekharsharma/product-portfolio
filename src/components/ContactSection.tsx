import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FadeUp } from './animations';
import type { CompanyInfo } from '../types/product';
import './ContactSection.css';

interface ContactFormState {
  name: string;
  email: string;
  organization: string;
  product: string;
}

interface ContactSectionProps {
  company: CompanyInfo;
  selectedProduct: string;
}

export default function ContactSection({ selectedProduct }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    organization: '',
    product: selectedProduct && selectedProduct !== 'Full Suite' ? selectedProduct : '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.organization.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({
      name: '',
      email: '',
      organization: '',
      product: '',
    });
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 px-6 border-t overflow-hidden contact-section-wash rounded-b-[28px] md:rounded-b-[40px]"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Clean Editorial Copy + Dot Grid (ss-2 style) */}
        <div className="lg:col-span-5">
          <FadeUp>
            <span
              className="mono-badge mb-5"
              style={{
                backgroundColor: 'rgba(124, 58, 237, 0.10)',
                color: '#5b21b6',
                borderColor: 'rgba(124, 58, 237, 0.24)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
              Get Started
            </span>

            <h2
              className="text-4xl sm:text-5xl font-bold leading-[1.08] mb-5"
              style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
            >
              Ready to see it in
              <br />
              action?
            </h2>

            <p className="text-base leading-relaxed max-w-md mb-8" style={{ color: 'var(--ink-muted)' }}>
              Tell us which product you&apos;re looking at, and our team will walk you through a live setup.
            </p>

            {/* Subtle 6x3 dot grid */}
            <div className="contact-dot-grid w-24 h-10 opacity-75" />
          </FadeUp>
        </div>

        {/* Right: Minimal 2x2 Floating Form Card (ss-2 style) */}
        <div className="lg:col-span-7">
          <FadeUp delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="card-box rounded-[28px] p-7 sm:p-10 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  aria-label="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <input
                  type="email"
                  required
                  aria-label="Work Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Work Email *"
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  aria-label="Institution Name"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder="Institution Name *"
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <div className="relative">
                  <select
                    aria-label="Select Interest"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="contact-input appearance-none w-full pl-4 pr-10 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                    style={{
                      color: form.product ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    <option value="">Select Interest</option>
                    <option value="Full Suite">Full Enterprise Suite</option>
                    <option value="School Education Management System">
                      School Education Management System
                    </option>
                    <option value="Integrated University Management System (IUMS)">
                      Integrated University Management System (IUMS)
                    </option>
                    <option value="Budget & Finance Management Platform">
                      Budget &amp; Finance Management Platform
                    </option>
                    <option value="HR Bridge (HR & Payroll Management)">
                      HR Bridge (HR &amp; Payroll Management)
                    </option>
                  </select>
                  <i
                    className="pi pi-chevron-down text-xs pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--ink-muted)' }}
                  />
                </div>
              </div>

              <div className="pt-2">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-full flex items-center justify-center gap-2.5 text-sm font-semibold"
                    style={{
                      backgroundColor: 'rgba(5,150,105,0.12)',
                      border: '1px solid rgba(5,150,105,0.3)',
                      color: 'var(--green)',
                    }}
                  >
                    <i className="pi pi-check-circle text-base" />
                    <span>Demo request received! Our team will reach out shortly.</span>
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-4 px-8 rounded-full text-sm font-semibold btn-primary-pill flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Demo</span>
                    <i className="pi pi-arrow-right text-xs" />
                  </button>
                )}
              </div>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
