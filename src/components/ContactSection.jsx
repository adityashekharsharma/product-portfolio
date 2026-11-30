import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FadeUp } from './animations';

export default function ContactSection({ company, selectedProduct }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    product: selectedProduct || 'Full Suite',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setForm((prev) => ({ ...prev, product: selectedProduct }));
    }
  }, [selectedProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({
      name: '',
      email: '',
      organization: '',
      product: 'Full Suite',
      message: '',
    });
  };

  const inputStyle = {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border-strong)',
    color: 'var(--ink)',
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy + Direct Channels */}
        <div className="lg:col-span-5">
          <FadeUp>
            <span className="mono-badge mb-5">Get In Touch</span>

            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-5"
              style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
            >
              Ready to see it in action?
            </h2>

            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--ink-muted)' }}>
              Book a tailored walkthrough with our product specialists. We&apos;ll map out how
              FinancePro, HRMSuite, and IUMS fit your organization&apos;s exact workflow.
            </p>

            <div className="space-y-3.5">
              <a
                href={`mailto:${company.email}`}
                className="card-box rounded-2xl p-4 flex items-center gap-4"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <i className="pi pi-envelope text-base" />
                </div>
                <div>
                  <div className="font-mono-tag text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    Direct Email
                  </div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {company.email}
                  </div>
                </div>
              </a>

              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="card-box rounded-2xl p-4 flex items-center gap-4"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'rgba(5,150,105,0.12)',
                    color: 'var(--green)',
                  }}
                >
                  <i className="pi pi-globe text-base" />
                </div>
                <div>
                  <div className="font-mono-tag text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    Official Website
                  </div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    tserver.co.in
                  </div>
                </div>
              </a>
            </div>
          </FadeUp>
        </div>

        {/* Right: Interactive Demo Form */}
        <div className="lg:col-span-7">
          <FadeUp delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="card-box rounded-3xl p-7 sm:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono-tag block text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-secondary)' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aditya Sharma"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="font-mono-tag block text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-secondary)' }}>
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@organization.in"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono-tag block text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-secondary)' }}>
                    Organization
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Department / Company"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="font-mono-tag block text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-secondary)' }}>
                    Product Interest
                  </label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                    style={inputStyle}
                  >
                    <option value="Full Suite">Full Enterprise Suite</option>
                    <option value="FinancePro">FinancePro (Finance)</option>
                    <option value="HRMSuite">HRMSuite (HRMS)</option>
                    <option value="IUMSystem">IUMSystem (IUMS)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono-tag block text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your team size or requirements..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40 resize-none"
                  style={inputStyle}
                />
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl flex items-center gap-3 text-sm font-medium"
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
                  className="w-full py-4 px-8 rounded-full text-xs font-semibold font-mono-tag uppercase tracking-wider btn-primary-pill flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Schedule Personalized Demo</span>
                  <i className="pi pi-arrow-right text-[11px]" />
                </button>
              )}
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
