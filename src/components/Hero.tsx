import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './Hero.css';

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  const { t } = useTranslation();
  if (!product) return null;
  const word = t(`hero.words.${product.id}`, { defaultValue: product.shortName.toLowerCase() });

  return (
    <span className="inline-flex items-baseline overflow-hidden align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic pr-1.5"
          style={{ color: product.color }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ProductScreenPreview({
  product,
  isHindi,
  onOpenProduct,
}: {
  product: Product;
  isHindi: boolean;
  onOpenProduct: (id: string) => void;
}) {
  const renderScreenBody = () => {
    if (product.id === 'iums') {
      const rows = isHindi
        ? [
            { program: 'B.Tech कंप्यूटर साइंस', seats: '120 / 120', status: 'काउंसलिंग पूर्ण' },
            { program: 'MBA फाइनेंस व एनालिटिक्स', seats: '58 / 60', status: 'राउंड 2 सक्रिय' },
            { program: 'B.Sc (ऑनर्स) डेटा साइंस', seats: '84 / 90', status: 'वेरिफिकेशन जारी' },
          ]
        : [
            { program: 'B.Tech Computer Science', seats: '120 / 120', status: 'Filled' },
            { program: 'MBA Finance & Analytics', seats: '58 / 60', status: 'Round 2 Open' },
            { program: 'B.Sc (Hons) Data Science', seats: '84 / 90', status: 'Verifying' },
          ];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {product.stats.slice(0, 3).map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
                  {s.value}
                </div>
                <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            <div
              className="px-3.5 py-2 text-[11px] font-semibold flex justify-between"
              style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-muted)' }}
            >
              <span>{isHindi ? 'कोर्स और सीट मैट्रिक्स' : 'Program & Seat Matrix'}</span>
              <span>{isHindi ? 'स्टेटस' : 'Status'}</span>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {rows.map((r) => (
                <div
                  key={r.program}
                  className="px-3.5 py-2.5 flex items-center justify-between text-xs"
                >
                  <span className="font-medium truncate pr-2" style={{ color: 'var(--ink)' }}>
                    {r.program}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono-tag text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {r.seats}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ backgroundColor: `${product.color}18`, color: product.color }}
                    >
                      {r.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (product.id === 'finance') {
      const vouchers = isHindi
        ? [
            { id: 'VCH-2048', head: 'GST व TDS कम्प्लायंस भुगतान', amount: '₹4,82,000', state: 'अप्रूव्ड' },
            { id: 'VCH-2049', head: 'विभागीय इन्वेंटरी खरीद (PO-88)', amount: '₹1,95,400', state: 'चेकर पेंडिंग' },
            { id: 'VCH-2050', head: 'बैंक रिकॉन्सिलिएशन — मुख्य खाता', amount: '₹12,40,000', state: 'मिलान पूर्ण' },
          ]
        : [
            { id: 'VCH-2048', head: 'GST & TDS Compliance Payout', amount: '₹4,82,000', state: 'Approved' },
            { id: 'VCH-2049', head: 'Department Inventory PO-88', amount: '₹1,95,400', state: 'Checker Queue' },
            { id: 'VCH-2050', head: 'Bank Reconciliation — Main A/C', amount: '₹12,40,000', state: 'Reconciled' },
          ];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {product.stats.slice(0, 3).map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
                  {s.value}
                </div>
                <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            <div
              className="px-3.5 py-2 text-[11px] font-semibold flex justify-between"
              style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-muted)' }}
            >
              <span>{isHindi ? 'मेकर-चेकर वाउचर रजिस्टर' : 'Maker-Checker Voucher Queue'}</span>
              <span>{isHindi ? 'राशि' : 'Amount'}</span>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {vouchers.map((v) => (
                <div key={v.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs gap-2">
                  <div className="min-w-0">
                    <span className="font-mono-tag text-[10px] mr-2" style={{ color: product.color }}>
                      {v.id}
                    </span>
                    <span className="font-medium truncate" style={{ color: 'var(--ink)' }}>
                      {v.head}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {v.amount}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ backgroundColor: `${product.color}18`, color: product.color }}
                    >
                      {v.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (product.id === 'hr-bridge') {
      const items = isHindi
        ? [
            { name: 'मासिक सैलरी और GPF रन', dept: 'सभी विभाग', badge: 'प्रोसेस्ड' },
            { name: 'स्वीकृत बनाम कार्यरत पद', dept: 'स्थापना शाखा', badge: 'अपडेटेड' },
            { name: 'RTI, शिकायत व लीगल केस', dept: 'गवर्नेंस डेस्क', badge: 'ट्रैक्ड' },
          ]
        : [
            { name: 'Monthly Payroll & GPF Run', dept: 'All Departments', badge: 'Processed' },
            { name: 'Sanctioned vs. Working Posts', dept: 'Establishment', badge: 'Updated' },
            { name: 'RTI, Grievances & Legal Cases', dept: 'Governance Desk', badge: 'Tracked' },
          ];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {product.stats.slice(0, 3).map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
                  {s.value}
                </div>
                <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            <div
              className="px-3.5 py-2 text-[11px] font-semibold flex justify-between"
              style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-muted)' }}
            >
              <span>{isHindi ? 'HR और पेरोल वर्कस्पेस' : 'HR & Payroll Workspace'}</span>
              <span>{isHindi ? 'स्थिति' : 'Status'}</span>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {items.map((item) => (
                <div key={item.name} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <div className="min-w-0 pr-2">
                    <div className="font-medium truncate" style={{ color: 'var(--ink)' }}>
                      {item.name}
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {item.dept}
                    </div>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0"
                    style={{ backgroundColor: `${product.color}18`, color: product.color }}
                  >
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Default: School ERP
    const schoolRows = isHindi
      ? [
          { area: 'स्कूल सेटअप और ई-पेमेंट', detail: 'मैपिंग, DSC अप्रूवल व फंड्स', badge: 'डिजिटल' },
          { area: 'कर्मचारी और E-Attendance', detail: 'GPS/फेस हाज़िरी व ई-सर्विस बुक', badge: '4 ऐप्स' },
          { area: 'छात्र, योजनाएं और परीक्षा', detail: 'एडमिशन, TC व OTP-लॉक्ड रिज़ल्ट', badge: 'पेपरलेस' },
        ]
      : [
          { area: 'School Setup & E-Payments', detail: 'Mapping, DSC & direct payouts', badge: 'Digital' },
          { area: 'Staff & E-Attendance', detail: 'GPS/Face apps & E-Service Book', badge: '4 Apps' },
          { area: 'Students, Schemes & Exams', detail: 'Admissions, TC & OTP results', badge: 'Paperless' },
        ];

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {product.stats.slice(0, 3).map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-3"
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
                {s.value}
              </div>
              <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: '1px solid var(--border)' }}
        >
          <div
            className="px-3.5 py-2 text-[11px] font-semibold flex justify-between"
            style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-muted)' }}
          >
            <span>{isHindi ? 'मुख्य कार्य क्षेत्र' : 'Core Functional Areas'}</span>
            <span>{isHindi ? 'मोड' : 'Mode'}</span>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {schoolRows.map((row) => (
              <div key={row.area} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <div className="font-medium truncate" style={{ color: 'var(--ink)' }}>
                    {row.area}
                  </div>
                  <div className="text-[10px] truncate" style={{ color: 'var(--ink-muted)' }}>
                    {row.detail}
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0"
                  style={{ backgroundColor: `${product.color}18`, color: product.color }}
                >
                  {row.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="hero-app-frame rounded-2xl sm:rounded-3xl p-4 sm:p-6">
      {/* Clean App Header */}
      <div
        className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${product.color}18`, color: product.color }}
          >
            <i className={`pi ${product.icon} text-sm`} />
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold truncate" style={{ color: 'var(--ink)' }}>
              {product.name}
            </div>
            <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
              {product.tagline}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="px-3 py-1.5 rounded-full text-[11px] font-semibold btn-secondary-pill inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <span>{isHindi ? 'पूरी जानकारी' : 'View Details'}</span>
          <i className="pi pi-arrow-up-right text-[10px]" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderScreenBody()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface HeroProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export default function Hero({ products, onOpenProduct }: HeroProps) {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language?.startsWith('hi');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  useEffect(() => {
    if (paused || products.length <= 1) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % products.length), 3600);
    return () => clearInterval(id);
  }, [paused, products.length]);

  const currentProduct = products[activeIdx % products.length] ?? products[0];
  const heroCards = products.slice(0, 4);

  return (
    <section
      id="hero"
      className="hero-editorial-canvas relative pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-6 overflow-hidden"
    >
      <div
        className="max-w-7xl mx-auto"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
          {/* Left: Clear, Warm, Human-Readable Value Proposition */}
          <div className="lg:col-span-5 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4"
            >
              <span className="mono-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                {t('hero.badge')}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.14] mb-4"
              style={{ color: 'var(--ink)', letterSpacing: '0em' }}
            >
              {t('hero.titlePrefix')}{' '}
              <DynamicHeroWord product={currentProduct} />{' '}
              {t('hero.titleSuffix')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-sm sm:text-base leading-relaxed mb-7"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() =>
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3 rounded-full text-sm font-semibold btn-primary-pill flex items-center gap-2 cursor-pointer"
              >
                <span>{t('hero.exploreCta')}</span>
                <i className="pi pi-arrow-right text-xs" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3 rounded-full text-sm font-semibold btn-secondary-pill flex items-center gap-2 cursor-pointer"
              >
                <span>{t('hero.bookCta')}</span>
              </button>
            </motion.div>
          </div>

          {/* Right: Authentic Live Software Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {currentProduct && (
              <ProductScreenPreview
                product={currentProduct}
                isHindi={Boolean(isHindi)}
                onOpenProduct={onOpenProduct}
              />
            )}
          </motion.div>
        </div>

        {/* Bottom 4 Product Selector Cards (Self-Explanatory, Aligned, Tactile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {heroCards.map((product, idx) => {
            const isSelected = currentProduct?.id === product.id;
            const stat = product.stats[0];

            return (
              <button
                key={product.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => onOpenProduct(product.id)}
                className="card-box group text-left rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  borderColor: isSelected ? product.color : 'var(--border)',
                  boxShadow: isSelected ? `0 12px 28px -14px ${product.color}45` : undefined,
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${product.color}18`, color: product.color }}
                    >
                      <i className={`pi ${product.icon} text-xs`} />
                    </span>
                    <span className="text-xs font-bold truncate" style={{ color: 'var(--ink)' }}>
                      {product.shortName}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                    style={{ backgroundColor: `${product.color}14`, color: product.color }}
                  >
                    {stat?.value ?? product.category}
                  </span>
                </div>

                <p
                  className="text-xs leading-relaxed line-clamp-2 mb-2.5"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {product.tagline}
                </p>

                <div
                  className="flex items-center justify-between text-[11px] font-semibold pt-2 border-t"
                  style={{ borderColor: 'var(--border)', color: product.color }}
                >
                  <span className="truncate pr-2">{product.features[0]}</span>
                  <i className="pi pi-arrow-right text-[10px] group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
