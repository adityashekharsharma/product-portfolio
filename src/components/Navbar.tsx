import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { ThemeMode } from '../types/product';
import './Navbar.css';

interface ProductSublink {
  id: string;
  icon: string;
  color: string;
}

const PRODUCT_SUBLINKS: ProductSublink[] = [
  { id: 'school-erp', icon: 'pi-building-columns', color: '#5b5ef4' },
  { id: 'iums', icon: 'pi-graduation-cap', color: '#d97706' },
  { id: 'finance', icon: 'pi-wallet', color: '#059669' },
  { id: 'hr-bridge', icon: 'pi-users', color: '#7c3aed' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeProductId: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProduct: (id: string) => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
  activeProductId,
  onNavigateHome,
  onOpenProduct,
}: NavbarProps) {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const currentLang = i18n.language?.startsWith('hi') ? 'hi' : 'en';
  const toggleLanguage = (lang: 'en' | 'hi') => {
    if (lang !== currentLang) {
      i18n.changeLanguage(lang);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const goSection = (id: string) => {
    setOpen(false);
    setProductsMenuOpen(false);
    if (activeProductId) {
      onNavigateHome(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: t('nav.howItWorks'), id: 'how-it-works' },
    { label: t('nav.whySaral'), id: 'about' },
    { label: t('nav.contact'), id: 'contact' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="navbar-header fixed inset-x-0 top-0 z-50 flex justify-center px-4"
      style={{ paddingTop: scrolled ? 12 : 20 }}
    >
      <div
        className={`navbar-pill-bar w-full max-w-7xl flex items-center justify-between px-5 py-2.5 rounded-full ${
          scrolled || activeProductId ? 'nav-pill shadow-lg' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => goSection('hero')}
          className="flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full pr-2 cursor-pointer"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: 'var(--pill-bg)', color: 'var(--pill-ink)' }}
          >
            S
          </div>
          <span className="font-bold text-base tracking-wide" style={{ color: 'var(--ink)' }}>
            SARAL<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsMenuOpen((v) => !v)}
              className="px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5 inline-flex items-center gap-1.5 cursor-pointer"
              style={{ color: 'var(--ink)' }}
            >
              <span>{t('nav.products')}</span>
              <i
                className={`pi pi-chevron-down text-[10px] transition-transform duration-200 ${
                  productsMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {productsMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="navbar-dropdown rounded-2xl p-2 shadow-2xl">
                    {PRODUCT_SUBLINKS.map((p) => {
                      const isCurrent = activeProductId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            onOpenProduct(p.id);
                            setProductsMenuOpen(false);
                          }}
                          className="w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer hover:bg-black/5 dark:hover:bg-white/5"
                          style={{ backgroundColor: isCurrent ? 'var(--surface)' : 'transparent' }}
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${p.color}18`, color: p.color }}
                          >
                            <i className={`pi ${p.icon} text-xs`} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
                              {t(`nav.sublinks.${p.id}.label`)}
                            </div>
                            <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                              {t(`nav.sublinks.${p.id}.sub`)}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    <div className="my-1.5 border-t" style={{ borderColor: 'var(--border)' }} />

                    <button
                      type="button"
                      onClick={() => goSection('products')}
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between text-[11px] font-mono-tag uppercase tracking-wider font-semibold cursor-pointer hover:bg-black/5 dark:hover:bg-white/5"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>{t('nav.exploreAll')}</span>
                      <i className="pi pi-arrow-right text-[10px]" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => goSection(item.id)}
              className="px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              style={{ color: 'var(--ink)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center p-0.5 rounded-full border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            role="group"
            aria-label="Language selector"
          >
            {(['en', 'hi'] as const).map((lng) => {
              const isSelected = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => toggleLanguage(lng)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? 'var(--pill-bg)' : 'transparent',
                    color: isSelected ? 'var(--pill-ink)' : 'var(--ink-muted)',
                  }}
                >
                  {lng === 'en' ? 'EN' : 'हिं'}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className="navbar-theme-btn flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <i className={`pi ${theme === 'light' ? 'pi-moon' : 'pi-sun'} text-xs`} />
            <span className="font-mono-tag hidden sm:inline uppercase tracking-wider text-[11px]">
              {theme === 'light' ? t('nav.dark') : t('nav.light')}
            </span>
          </button>

          <button
            onClick={() => goSection('contact')}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold btn-primary-pill cursor-pointer"
          >
            <span>{t('nav.requestDemo')}</span>
            <i className="pi pi-arrow-right text-[10px]" />
          </button>

          <button
            className="md:hidden p-2 rounded-full cursor-pointer"
            style={{ color: 'var(--ink)' }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
          >
            <i className={`pi ${open ? 'pi-times' : 'pi-bars'} text-base`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 nav-pill rounded-3xl p-4 shadow-xl"
          >
            <div className="space-y-1">
              <div className="px-4 pt-1 pb-2">
                <span className="font-mono-tag text-[10px] uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
                  {t('nav.products')}
                </span>
                <div className="mt-2 space-y-1">
                  {PRODUCT_SUBLINKS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onOpenProduct(p.id);
                        setOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      <i className={`pi ${p.icon} text-xs`} style={{ color: p.color }} />
                      <span>{t(`nav.sublinks.${p.id}.label`)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t my-1" style={{ borderColor: 'var(--border)' }} />
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goSection(item.id)}
                  className="w-full text-left px-4 py-3 text-sm font-medium rounded-2xl transition-colors"
                  style={{ color: 'var(--ink)' }}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => goSection('contact')}
                className="w-full mt-2 py-3 rounded-2xl text-xs font-semibold font-mono-tag uppercase tracking-wider btn-primary-pill"
              >
                {t('nav.requestDemo')} →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
