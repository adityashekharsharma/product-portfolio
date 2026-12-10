import { useTranslation } from 'react-i18next';
import { SplitTextHeading } from './animations';
import type { CompanyInfo, Product } from '../types/product';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  company: CompanyInfo;
  products: Product[];
  onNavigateHome: (sectionId?: string) => void;
  onOpenProduct: (id: string) => void;
}

export default function Footer({ company, products, onNavigateHome, onOpenProduct }: FooterProps) {
  const { t } = useTranslation();
  const scrollTo = (id: string) => onNavigateHome(id);

  return (
    <footer className="footer-dotted-bg text-white pt-20 pb-12 px-4 sm:px-8">
      <div className="relative z-10 max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          <div className="md:col-span-6">
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
              style={{ letterSpacing: '-0.025em' }}
            >
              <SplitTextHeading
                lines={[
                  { text: t('footer.headingLine1') },
                  { text: t('footer.headingLine2') },
                ]}
              />
            </h3>
            <p className="text-sm text-neutral-400 max-w-md mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
            <button
              onClick={() => scrollTo('contact')}
              className="font-mono-tag inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{t('footer.cta')}</span>
              <i className="pi pi-play text-[10px]" />
            </button>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono-tag text-sm uppercase tracking-widest text-neutral-500 mb-4">
              {t('footer.productsHeading')}
            </h4>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(p.id)}
                    className="group text-sm text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{p.shortName}</span>
                    <i className="pi pi-arrow-up-right text-[10px] text-neutral-500 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono-tag text-sm uppercase tracking-widest text-neutral-500 mb-4">
              {t('footer.navigationHeading')}
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: t('nav.products'), id: 'products' },
                { label: t('nav.sectors'), id: 'sectors' },
                { label: t('nav.whySaral'), id: 'about' },
                { label: t('nav.contact'), id: 'contact' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-sm text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 md:pr-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-emerald-400 font-mono-tag uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {t('footer.status')}
            </div>
            <p className="font-mono-tag text-sm uppercase tracking-wider text-neutral-500">
              &copy; {CURRENT_YEAR} {company.name}. {t('footer.copyright')}
            </p>
          </div>

          <div className="text-4xl sm:text-6xl font-bold tracking-wide text-white select-none">
            SARAL<span className="text-indigo-500">.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
