import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp, SplitTextHeading } from './animations';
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
  const { t } = useTranslation(['common', 'products']);
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    organization: '',
    product: selectedProduct && selectedProduct !== 'Full Suite' ? selectedProduct : '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const productOptions = [
    { value: '', label: t('contact.selectInterest') },
    { value: 'Full Suite', label: t('contact.fullSuite') },
    { value: 'School Education Management System', label: t('products:items.school-erp.name') },
    {
      value: 'Integrated University Management System (IUMS)',
      label: t('products:items.iums.name'),
    },
    { value: 'Budget & Finance Management System', label: t('products:items.finance.name') },
    { value: 'HR Bridge (HR & Payroll Management)', label: t('products:items.hr-bridge.name') },
  ];

  const selectedLabel =
    productOptions.find((opt) => opt.value === form.product)?.label ?? t('contact.selectInterest');

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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
      className="relative py-20 md:py-28 px-4 sm:px-8 border-t overflow-x-clip contact-section-wash rounded-b-[28px] md:rounded-b-[40px]"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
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
              {t('contact.badge')}
            </span>

            <h2
              className="text-4xl sm:text-5xl font-bold leading-[1.08] mb-5"
              style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
            >
              <SplitTextHeading
                lines={[
                  { text: t('contact.titleLine1') },
                  { text: t('contact.titleLine2') },
                ]}
              />
            </h2>

            <p className="text-base leading-relaxed max-w-md mb-8" style={{ color: 'var(--ink-muted)' }}>
              {t('contact.subtitle')}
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
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-label="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t('contact.namePlaceholder')}
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-label={t('contact.emailPlaceholder')}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t('contact.emailPlaceholder')}
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  id="contact-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  required
                  aria-label={t('contact.orgPlaceholder')}
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder={t('contact.orgPlaceholder')}
                  className="contact-input w-full px-4 py-3.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    aria-label={t('contact.selectInterest')}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="contact-input w-full pl-4 pr-10 py-3.5 rounded-xl text-sm text-left outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer flex items-center"
                    style={{
                      color: form.product ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    <span className="truncate block w-full">{selectedLabel}</span>
                    <i
                      className={`pi pi-chevron-down text-xs pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        aria-label={t('contact.selectInterest')}
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="navbar-dropdown absolute right-0 top-full mt-2 w-full min-w-[260px] rounded-2xl p-1.5 shadow-2xl z-40"
                      >
                        {productOptions.map((opt) => {
                          const isSelected = form.product === opt.value;
                          return (
                            <button
                              key={opt.value || 'placeholder'}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setForm({ ...form, product: opt.value });
                                setDropdownOpen(false);
                              }}
                              data-selected={isSelected ? 'true' : 'false'}
                              className="contact-dropdown-option w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2.5 cursor-pointer outline-none"
                              style={{
                                color:
                                  opt.value === ''
                                    ? 'var(--ink-muted)'
                                    : isSelected
                                      ? 'var(--ink)'
                                      : 'var(--ink-muted)',
                                fontWeight: isSelected ? 600 : 500,
                              }}
                            >
                              <span className="leading-snug">{opt.label}</span>
                              {isSelected && opt.value !== '' && (
                                <i
                                  className="pi pi-check text-xs shrink-0"
                                  style={{ color: 'var(--accent)' }}
                                />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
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
                    <span>{t('contact.success')}</span>
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-4 px-8 rounded-full text-sm font-semibold btn-primary-pill flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{t('contact.submit')}</span>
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
