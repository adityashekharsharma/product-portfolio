import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeUp } from './animations';
import type { Product } from '../types/product';

interface ProductShowcaseStripProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

const CARD_BACKDROPS: Record<
  string,
  { gradient: string; accent: string; badge: string }
> = {
  'school-erp': {
    gradient: 'linear-gradient(145deg, #1e3a8a 0%, #3730a3 55%, #0f172a 100%)',
    accent: '#818cf8',
    badge: '01',
  },
  iums: {
    gradient: 'linear-gradient(145deg, #92400e 0%, #b45309 45%, #1c1917 100%)',
    accent: '#fbbf24',
    badge: '02',
  },
  finance: {
    gradient: 'linear-gradient(145deg, #065f46 0%, #047857 48%, #0f172a 100%)',
    accent: '#34d399',
    badge: '03',
  },
  'hr-bridge': {
    gradient: 'linear-gradient(145deg, #4c1d95 0%, #6d28d9 48%, #17152b 100%)',
    accent: '#c084fc',
    badge: '04',
  },
};

function CardArtwork({ productId, accent }: { productId: string; accent: string }) {
  if (productId === 'school-erp') {
    return (
      <svg
        viewBox="0 0 280 220"
        className="w-full h-full opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
        aria-hidden="true"
      >
        <circle cx="215" cy="52" r="54" fill={accent} fillOpacity="0.18" />
        <rect x="28" y="36" width="136" height="86" rx="14" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.22" />
        <rect x="44" y="54" width="64" height="8" rx="4" fill="white" fillOpacity="0.55" />
        <rect x="44" y="70" width="98" height="6" rx="3" fill="white" fillOpacity="0.28" />
        <rect x="44" y="86" width="46" height="20" rx="6" fill={accent} fillOpacity="0.65" />
        <rect x="98" y="86" width="46" height="20" rx="6" fill="white" fillOpacity="0.22" />
        <circle cx="214" cy="128" r="24" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.3" />
        <path d="M204 128 l7 7 l14 -14" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (productId === 'iums') {
    return (
      <svg
        viewBox="0 0 280 220"
        className="w-full h-full opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
        aria-hidden="true"
      >
        <circle cx="70" cy="60" r="46" fill={accent} fillOpacity="0.18" />
        <path
          d="M24 140 C66 136, 84 82, 126 94 C168 106, 186 50, 256 44"
          fill="none"
          stroke={accent}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="126" cy="94" r="7" fill="white" />
        <circle cx="256" cy="44" r="7" fill={accent} />
        <rect x="36" y="42" width="110" height="58" rx="12" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.22" />
        <rect x="50" y="58" width="54" height="7" rx="3.5" fill="white" fillOpacity="0.5" />
        <rect x="50" y="72" width="80" height="6" rx="3" fill="white" fillOpacity="0.26" />
      </svg>
    );
  }

  if (productId === 'finance') {
    return (
      <svg
        viewBox="0 0 280 220"
        className="w-full h-full opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
        aria-hidden="true"
      >
        <rect x="34" y="98" width="28" height="56" rx="6" fill="white" fillOpacity="0.2" />
        <rect x="74" y="76" width="28" height="78" rx="6" fill="white" fillOpacity="0.28" />
        <rect x="114" y="54" width="28" height="100" rx="6" fill={accent} fillOpacity="0.6" />
        <rect x="154" y="82" width="28" height="72" rx="6" fill="white" fillOpacity="0.24" />
        <rect x="194" y="38" width="28" height="116" rx="6" fill={accent} fillOpacity="0.85" />
        <circle cx="218" cy="46" r="38" fill={accent} fillOpacity="0.16" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 220"
      className="w-full h-full opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-500"
      aria-hidden="true"
    >
      <circle cx="140" cy="84" r="30" fill="white" fillOpacity="0.16" stroke={accent} strokeWidth="2.5" />
      <circle cx="62" cy="112" r="20" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.3" />
      <circle cx="218" cy="112" r="20" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.3" />
      <path d="M82 106 L110 92 M170 92 L198 106" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4" />
      <rect x="92" y="34" width="96" height="24" rx="12" fill={accent} fillOpacity="0.35" />
    </svg>
  );
}

export default function ProductShowcaseStrip({
  products,
  onOpenProduct,
}: ProductShowcaseStripProps) {
  const { i18n } = useTranslation();
  const isHindi = i18n.language?.startsWith('hi');

  return (
    <section
      aria-label="Saral Product Suite"
      className="relative py-14 md:py-16 px-6 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="mono-badge mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                {isHindi ? '4 मुख्य प्लेटफॉर्म' : '4 Core Platforms'}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold leading-snug"
                style={{ color: 'var(--ink)' }}
              >
                {isHindi
                  ? 'हर विभाग के लिए तैयार डिजिटल सिस्टम'
                  : 'Purpose-Built Platforms Across Every Domain'}
              </h2>
            </div>
            <p className="text-sm max-w-sm" style={{ color: 'var(--ink-muted)' }}>
              {isHindi
                ? 'किसी भी प्लेटफॉर्म पर क्लिक करके उसके मॉड्यूल्स और मुख्य फीचर्स देखें।'
                : 'Select any platform card to explore its modules, live controls, and capabilities.'}
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.slice(0, 4).map((product, idx) => {
            const theme = CARD_BACKDROPS[product.id] ?? {
              gradient: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              accent: '#60a5fa',
              badge: `0${idx + 1}`,
            };

            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[320px] sm:h-[340px] rounded-2xl overflow-hidden text-left shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
                style={{ background: theme.gradient }}
              >
                {/* Domain Artwork */}
                <div className="absolute inset-0">
                  <CardArtwork productId={product.id} accent={theme.accent} />
                </div>

                {/* Dark bottom gradient overlay (Image 2 style) */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.42) 52%, rgba(9,13,24,0.94) 100%)',
                  }}
                />

                {/* Top pill + icon */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono-tag font-semibold bg-white/15 text-white border border-white/20 backdrop-blur-md">
                    <span>{theme.badge}</span>
                    <span>·</span>
                    <span>{product.category}</span>
                  </span>
                  <span
                    className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-colors"
                  >
                    <i className={`pi ${product.icon} text-xs`} />
                  </span>
                </div>

                {/* Bottom bold white title */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <h3 className="text-xl font-bold text-white leading-snug mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between text-xs font-semibold text-white/75 group-hover:text-white transition-colors">
                    <span>{product.stats[0]?.value}</span>
                    <span className="inline-flex items-center gap-1">
                      {isHindi ? 'देखें' : 'Explore'}
                      <i className="pi pi-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
