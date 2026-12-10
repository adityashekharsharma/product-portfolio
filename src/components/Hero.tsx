import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types/product';
import './Hero.css';

const HERO_WORD_CLASS: Record<string, string> = {
  'school-erp': 'hero-word-school',
  iums: 'hero-word-iums',
  finance: 'hero-word-finance',
  'hr-bridge': 'hero-word-hr',
};

const HERO_CARD_MODULES: Record<string, { en: string[]; hi: string[] }> = {
  'school-erp': {
    en: [
      'CMS Website & Role-Based Access',
      'School Registration & OIS Setup',
      'NOC, Recognition & Fee Regulation',
      'School Mapping, Merger & Closure',
      'Infrastructure, Hostel & Transport',
      'E-Attendance Apps (Online & Offline)',
      'E-Service Book, ACR & Payroll',
      'Admissions, Welfare & Online TC',
      'Class 9 & 11 OTP-Locked Exams',
      'Procurement, Grants & DSC Approvals',
    ],
    hi: [
      'CMS वेबसाइट और रोल-आधारित एक्सेस',
      'स्कूल रजिस्ट्रेशन और OIS सेटअप',
      'NOC, मान्यता और फीस नियमन',
      'स्कूल मैपिंग, मर्जर और विभाजन',
      'इंफ्रास्ट्रक्चर, हॉस्टल और ट्रांसपोर्ट',
      'E-Attendance ऐप्स (ऑनलाइन/ऑफलाइन)',
      'ई-सर्विस बुक, ACR और पेरोल',
      'एडमिशन, योजनाएं और Online TC',
      'कक्षा 9 व 11 OTP-लॉक्ड परीक्षा',
      'खरीद, ग्रांट फंड और DSC अप्रूवल',
    ],
  },
  iums: {
    en: [
      'Single Sign-On & Global Search',
      'Admissions & Seat Counseling',
      'Cutoff & Vacant Seat Analytics',
      'College Affiliation & Inspections',
      'Academic Masters & Course Setup',
      'Student & Faculty Mobile Portals',
      'Hostel & Campus Infrastructure',
      'HR, Finance, Vouchers & Store',
    ],
    hi: [
      'सिंगल लॉगिन और ग्लोबल सर्च',
      'एडमिशन और सीट काउंसलिंग',
      'कटऑफ और खाली सीट एनालिटिक्स',
      'कॉलेज संबद्धता और इंस्पेक्शन',
      'एकेडमिक मास्टर्स और कोर्स सेटअप',
      'छात्र और फैकल्टी मोबाइल पोर्टल',
      'हॉस्टल और कैंपस इंफ्रास्ट्रक्चर',
      'HR, फाइनेंस, वाउचर और स्टोर',
    ],
  },
  finance: {
    en: [
      'Maker & Checker Approvals',
      'Office & Cost Center Ledgers',
      'Receipt, Payment & Journal Vouchers',
      'Department Payment & PO Tracking',
      'Inventory, Stock & Transfers',
      'Bank Reconciliation & Tally Import',
      'GSTR-1/2/3B, TDS 194Q & e-Invoice',
      'Audit Trail & Cash-Flow Alerts',
    ],
    hi: [
      'मेकर और चेकर अप्रूवल वर्कफ़्लो',
      'ऑफिस और कॉस्ट सेंटर लेजर',
      'रसीद, पेमेंट और जर्नल वाउचर',
      'विभागीय पेमेंट और PO ट्रैकिंग',
      'इन्वेंटरी, स्टॉक और ट्रांसफर',
      'बैंक रिकॉन्सिलिएशन व Tally इम्पोर्ट',
      'GSTR-1/2/3B, TDS व e-Invoice',
      'ऑडिट ट्रेल और कैश-फ्लो अलर्ट्स',
    ],
  },
  'hr-bridge': {
    en: [
      'Sanctioned vs. Working Posts',
      'Regular, Contract & Daily Rosters',
      'Automated Monthly Salary Run',
      'GPF, NPS & Pension Ledgers',
      'Increments & Time-Scale Promotion',
      'RTI, Grievances & Legal Cases',
      'Asset Return & Estate Tracking',
      'HR Bridge AI Chat Assistant',
    ],
    hi: [
      'स्वीकृत बनाम कार्यरत पद',
      'रेगुलर, कॉन्ट्रैक्ट व दैनिक रोस्टर',
      'ऑटोमेटेड मासिक सैलरी रन',
      'GPF, NPS और पेंशन लेजर',
      'इंक्रीमेंट और टाइम-स्केल प्रमोशन',
      'RTI, शिकायतें और लीगल केस',
      'एसेट रिटर्न और एस्टेट ट्रैकिंग',
      'HR ब्रिज AI चैट असिस्टेंट',
    ],
  },
};

function DynamicHeroWord({ product }: { product: Product | undefined }) {
  const { t } = useTranslation();
  if (!product) return null;
  const word = t(`hero.words.${product.id}`, { defaultValue: product.shortName.toLowerCase() });
  const wordClass = HERO_WORD_CLASS[product.id] ?? 'hero-word-iums';

  return (
    <motion.span
      layout
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-flex items-baseline justify-center align-baseline"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={product.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block italic pr-1 ${wordClass}`}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

function HoverScrollModules({
  productId,
  color,
  isHovered,
  isHindi,
}: {
  productId: string;
  color: string;
  isHovered: boolean;
  isHindi: boolean;
}) {
  const items = HERO_CARD_MODULES[productId]?.[isHindi ? 'hi' : 'en'] ?? [];
  const loopItems = [...items, ...items];

  return (
    <div className="hero-modules-box relative rounded-xl" aria-hidden="true">
      <motion.div
        animate={isHovered ? { y: ['0%', '-50%'] } : { y: '0%' }}
        transition={
          isHovered
            ? { duration: 11, repeat: Infinity, ease: 'linear' }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        className="divide-y divide-slate-200/80"
      >
        {loopItems.map((mod, idx) => (
          <div
            key={`${mod}-${idx}`}
            className={`hero-module-row ${idx >= items.length ? 'hero-module-row--dup' : ''}`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="truncate">{mod}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const HERO_GRID_TILES = [
  // Far left & mid-left
  { col: -13, row: 1, duration: 4.8, delay: 0.3 },
  { col: -11, row: 3, duration: 5.6, delay: 1.5 },
  { col: -10, row: 2, duration: 5.2, delay: 0.7 },
  { col: -9, row: 5, duration: 6.1, delay: 2.2 },
  { col: -8, row: 1, duration: 5.4, delay: 1.0 },
  { col: -7, row: 4, duration: 6.4, delay: 2.8 },
  { col: -6, row: 2, duration: 5.0, delay: 0.4 },
  { col: -5, row: 6, duration: 5.8, delay: 1.9 },
  // Center-left & center-right
  { col: -3, row: 1, duration: 5.5, delay: 1.2 },
  { col: -2, row: 3, duration: 6.2, delay: 2.5 },
  { col: 1, row: 2, duration: 5.3, delay: 0.6 },
  { col: 3, row: 1, duration: 5.9, delay: 1.8 },
  { col: 4, row: 4, duration: 6.5, delay: 3.0 },
  // Mid-right & far right
  { col: 6, row: 2, duration: 5.1, delay: 0.9 },
  { col: 7, row: 5, duration: 6.0, delay: 2.1 },
  { col: 8, row: 1, duration: 5.7, delay: 1.3 },
  { col: 9, row: 3, duration: 6.3, delay: 2.7 },
  { col: 10, row: 6, duration: 5.4, delay: 0.5 },
  { col: 11, row: 2, duration: 5.8, delay: 1.6 },
  { col: 13, row: 4, duration: 5.2, delay: 2.4 },
];

interface HeroProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export default function Hero({ products, onOpenProduct }: HeroProps) {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language?.startsWith('hi');
  const [headlineIdx, setHeadlineIdx] = useState<number>(0);
  const [chipSteps, setChipSteps] = useState<number[]>([0, 0, 0, 0]);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [spot, setSpot] = useState<{ x: number; y: number }>({ x: 50, y: 35 });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (products.length <= 1 || hoveredCardId) return;
    const id = setInterval(() => setHeadlineIdx((i) => (i + 1) % products.length), 2800);
    return () => clearInterval(id);
  }, [products.length, hoveredCardId]);

  useEffect(() => {
    let slotCursor = 0;
    const id = setInterval(() => {
      const targetSlot = slotCursor % 4;
      setChipSteps((prev) =>
        prev.map((val, idx) => (idx === targetSlot ? (val + 1) % 3 : val))
      );
      slotCursor += 1;
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const currentProduct = products[headlineIdx % products.length];
  const heroCards = products.slice(0, 4);

  const titleBeforeWord = t('hero.titleBeforeWord', { defaultValue: '' });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const floatingChipSlots = isHindi
    ? [
        {
          pos: 'left-[2%] 2xl:left-[6%] top-[19%]',
          delay: 0,
          items: [
            { label: 'पेपरलेस कामकाज', icon: 'pi-check-circle', iconColor: '#059669' },
            { label: 'बिना Excel झंझट', icon: 'pi-sync', iconColor: '#0284c7' },
            { label: 'सिंगल साइन-ऑन (SSO)', icon: 'pi-key', iconColor: '#4f46e5' },
          ],
        },
        {
          pos: 'right-[2%] 2xl:right-[6%] top-[18%]',
          delay: 0.9,
          items: [
            { label: 'AI-आधारित अलर्ट्स', icon: 'pi-sparkles', iconColor: '#4f46e5' },
            { label: 'डुप्लीकेट बिल जांच', icon: 'pi-shield', iconColor: '#059669' },
            { label: 'स्मार्ट बजट अनुमान', icon: 'pi-chart-line', iconColor: '#d97706' },
          ],
        },
        {
          pos: 'left-[3%] 2xl:left-[9%] top-[50%]',
          delay: 0.5,
          items: [
            { label: 'मोबाइल + वेब पोर्टल', icon: 'pi-mobile', iconColor: '#0284c7' },
            { label: 'GPS + फेस हाज़िरी', icon: 'pi-map-marker', iconColor: '#059669' },
            { label: 'तुरंत अप्रूवल इनबॉक्स', icon: 'pi-bolt', iconColor: '#d97706' },
          ],
        },
        {
          pos: 'right-[3%] 2xl:right-[9%] top-[48%]',
          delay: 1.4,
          items: [
            { label: 'भारतीय नियम तैयार', icon: 'pi-verified', iconColor: '#d97706' },
            { label: 'पूरा ऑडिट ट्रेल', icon: 'pi-lock', iconColor: '#4f46e5' },
            { label: '24/7 सपोर्ट टीम', icon: 'pi-headphones', iconColor: '#0284c7' },
          ],
        },
      ]
    : [
        {
          pos: 'left-[2%] 2xl:left-[6%] top-[19%]',
          delay: 0,
          items: [
            { label: 'Paperless Workflows', icon: 'pi-check-circle', iconColor: '#059669' },
            { label: 'Zero Excel Exports', icon: 'pi-sync', iconColor: '#0284c7' },
            { label: 'Single Sign-On (SSO)', icon: 'pi-key', iconColor: '#4f46e5' },
          ],
        },
        {
          pos: 'right-[2%] 2xl:right-[6%] top-[18%]',
          delay: 0.9,
          items: [
            { label: 'AI Error Alerts', icon: 'pi-sparkles', iconColor: '#4f46e5' },
            { label: 'Duplicate Bill Check', icon: 'pi-shield', iconColor: '#059669' },
            { label: 'Smart Forecasting', icon: 'pi-chart-line', iconColor: '#d97706' },
          ],
        },
        {
          pos: 'left-[3%] 2xl:left-[9%] top-[50%]',
          delay: 0.5,
          items: [
            { label: 'Mobile + Web Portal', icon: 'pi-mobile', iconColor: '#0284c7' },
            { label: 'GPS + Face Attendance', icon: 'pi-map-marker', iconColor: '#059669' },
            { label: '1-Tap Approvals', icon: 'pi-bolt', iconColor: '#d97706' },
          ],
        },
        {
          pos: 'right-[3%] 2xl:right-[9%] top-[48%]',
          delay: 1.4,
          items: [
            { label: 'GST, TDS & GFR Ready', icon: 'pi-verified', iconColor: '#d97706' },
            { label: 'Full Audit Trail', icon: 'pi-lock', iconColor: '#4f46e5' },
            { label: '24/7 Rollout Support', icon: 'pi-headphones', iconColor: '#0284c7' },
          ],
        },
      ];

  return (
    <section id="hero" className="relative overflow-hidden">
      <div
        onMouseMove={handleMouseMove}
        className="hero-rampay-banner relative w-full overflow-hidden"
      >
        {/* Soft Breathing Aurora Orbs + Cursor-Following Light */}
        <motion.div
          animate={{ x: [-24, 24, -24], y: [-12, 16, -12], scale: [1, 1.08, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-[12%] w-96 h-96 rounded-full bg-sky-300/20 blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          animate={{ x: [22, -22, 22], y: [14, -14, 14], scale: [1.05, 0.96, 1.05] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-16 right-[10%] w-96 h-96 rounded-full bg-indigo-300/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          aria-hidden="true"
          style={{
            background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, rgba(255, 255, 255, 0.14), transparent 62%)`,
          }}
        />

        {/* Finovia-style light boxy grid pattern + softly animated grid tiles */}
        <div className="hero-boxy-grid pointer-events-none absolute inset-0" aria-hidden="true">
          {HERO_GRID_TILES.map((tile) => (
            <motion.div
              key={`${tile.col}-${tile.row}`}
              animate={{ opacity: [0, 0.95, 0] }}
              transition={{
                duration: tile.duration,
                delay: tile.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hero-grid-tile absolute w-[64px] h-[64px]"
              style={{
                left: `calc(50% - 32px + ${tile.col * 64}px)`,
                top: `${tile.row * 64}px`,
              }}
            />
          ))}
        </div>

        {/* Subtle Floating Glass Pills — pill stays steady while inner feature smoothly morphs */}
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          {floatingChipSlots.map((slot, slotIdx) => {
            const activeItem = slot.items[chipSteps[slotIdx] % slot.items.length];
            return (
              <motion.div
                key={slot.pos}
                layout
                animate={{ y: [0, -6, 0] }}
                transition={{
                  layout: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 5 + slot.delay, delay: slot.delay, repeat: Infinity, ease: 'easeInOut' },
                }}
                className={`hero-floating-chip hidden lg:inline-flex items-center rounded-full font-semibold overflow-hidden absolute ${slot.pos}`}
              >
                <motion.span
                  key={activeItem.label}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-floating-chip-inner"
                >
                  <i className={`pi ${activeItem.icon} text-xs`} style={{ color: activeItem.iconColor }} />
                  <span>{activeItem.label}</span>
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Centered Headline + Subtitle + Single Pill CTA */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="hero-heading font-editorial"
          >
            {t('hero.titlePrefix')}
            <span className="hero-rotating-line">
              {titleBeforeWord && <span>{titleBeforeWord}</span>}
              <DynamicHeroWord product={currentProduct} />
              <span>{t('hero.titleSuffix')}</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="hero-subtitle"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="hero-cta-wrap"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hero-cta-btn"
            >
              <span>{t('hero.exploreCta')}</span>
              <i className="pi pi-arrow-right text-xs" />
            </button>
          </motion.div>
        </div>

        {/* 4 Clean Visual Cards: 1-by-1 3D Card-Flip Cascade from Left */}
        <div
          className="hero-cards-grid relative z-10 mx-auto"
          style={{ perspective: '1200px' }}
        >
          {heroCards.map((product, idx) => {
            const stat = product.stats[0];
            const isCenter = idx === 1 || idx === 2;
            const slotClass = isCenter ? 'hero-card-slot--center' : 'hero-card-slot--edge';
            const isHovered = hoveredCardId === product.id;
            const isActiveSync = currentProduct?.id === product.id;
            const enterDelay = 0.2 + idx * 0.24;

            return (
              <div key={product.id} className={`hero-card-slot ${slotClass}`}>
                <motion.button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  onMouseEnter={() => {
                    setHoveredCardId(product.id);
                    setHeadlineIdx(idx);
                  }}
                  onMouseLeave={() => setHoveredCardId(null)}
                  initial={{
                    opacity: 0,
                    x: -220,
                    y: 40,
                    rotateY: -72,
                    rotateZ: -10,
                    scale: 0.88,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                    rotateZ: 0,
                    scale: 1,
                    y: isActiveSync && !isHovered ? -4 : 0,
                  }}
                  whileHover={{ y: -8 }}
                  transition={{
                    opacity: { duration: 0.45, delay: enterDelay },
                    x: { duration: 0.95, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                    rotateY: { duration: 1.0, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                    rotateZ: { duration: 0.95, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                    scale: { duration: 0.85, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="hero-rampay-card group w-full text-left rounded-2xl lg:rounded-t-2xl lg:rounded-b-none cursor-pointer"
                >
                  <div className="hero-card-header">
                    <div className="hero-card-identity">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white"
                        style={{
                          backgroundColor: product.color,
                          boxShadow: `0 6px 14px -4px ${product.color}55`,
                        }}
                      >
                        <i className={`pi ${product.icon} text-[15px]`} />
                      </span>
                      <span className="hero-card-title">
                        {product.shortName}
                      </span>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-slate-900 text-slate-500 group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                      <i className="pi pi-arrow-up-right text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </span>
                  </div>

                  <div className="hero-card-stat-row">
                    <span className="hero-card-stat" style={{ color: product.color }}>
                      {stat?.value ?? product.shortName}
                    </span>
                    <span className="hero-card-stat-label truncate">
                      · {stat?.label ?? product.category}
                    </span>
                  </div>

                  <HoverScrollModules
                    productId={product.id}
                    color={product.color}
                    isHovered={isDesktop && isHovered}
                    isHindi={Boolean(isHindi)}
                  />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
