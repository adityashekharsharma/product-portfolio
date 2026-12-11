import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  SUPPORTED_LANGUAGES,
  resolveActiveLanguage,
  type SupportedLangCode,
} from '../i18n';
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
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const langRef = useRef<HTMLDivElement | null>(null);

  const currentLang = resolveActiveLanguage(i18n.resolvedLanguage ?? i18n.language);
  const activeLangMeta =
    SUPPORTED_LANGUAGES.find((entry) => entry.code === currentLang) ?? SUPPORTED_LANGUAGES[0];

  const selectLanguage = (lang: SupportedLangCode) => {
    if (lang !== currentLang) {
      i18n.changeLanguage(lang);
    }
    setLangMenuOpen(false);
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
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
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
    { label: t('nav.sectors'), id: 'sectors' },
    { label: t('nav.whySaral'), id: 'about' },
    { label: t('nav.contact'), id: 'contact' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="navbar-header fixed inset-x-0 top-0 z-50 flex justify-center"
      style={{ paddingTop: scrolled ? 10 : 14 }}
    >
      <div className="navbar-pill-bar w-full max-w-7xl flex items-center justify-between rounded-full nav-pill shadow-lg">
        {/* Logo */}
        <button
          onClick={() => goSection('hero')}
          className="navbar-logo-btn outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-sm"
            style={{ background: 'linear-gradient(160deg, #1d64e6 0%, #458ef7 58%, #96c5ff 100%)' }}
          >
            S
          </div>
          <span className="font-bold text-base tracking-wide" style={{ color: 'var(--ink)' }}>
            SARAL<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="navbar-desktop-nav">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsMenuOpen((v) => !v)}
              className="navbar-link"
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
                  className="navbar-dropdown-wrap absolute left-0 top-full w-80 z-50"
                >
                  <div className="navbar-dropdown rounded-2xl shadow-2xl">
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
                          className="navbar-dropdown-item"
                          style={{ backgroundColor: isCurrent ? 'var(--surface)' : undefined }}
                        >
                          <div
                            className="navbar-product-badge"
                            style={{
                              backgroundColor: p.color,
                              boxShadow: `0 6px 14px -4px ${p.color}66`,
                            }}
                          >
                            <i className={`pi ${p.icon}`} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[15px] font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                              {t(`nav.sublinks.${p.id}.label`)}
                            </div>
                            <div className="text-xs sm:text-[13px] truncate" style={{ color: 'var(--ink-muted)' }}>
                              {t(`nav.sublinks.${p.id}.sub`)}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    <div className="navbar-dropdown-divider" />

                    <button
                      type="button"
                      onClick={() => goSection('products')}
                      className="navbar-dropdown-item navbar-dropdown-explore text-sm font-mono-tag uppercase tracking-wider font-semibold"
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
              className="navbar-link"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="navbar-actions">
          <div ref={langRef} className="navbar-lang-wrap">
            <div className="navbar-utility-dock">
              <button
                type="button"
                onClick={() => {
                  setLangMenuOpen((v) => !v);
                  setProductsMenuOpen(false);
                }}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={t('nav.changeLanguage')}
                title={t('nav.changeLanguage')}
                className={`navbar-lang-trigger ${langMenuOpen ? 'navbar-lang-trigger--open' : ''}`}
              >
                <i className="pi pi-globe navbar-lang-globe-icon" aria-hidden="true" />
                <span className="navbar-lang-code">{activeLangMeta.shortLabel}</span>
                <i
                  className={`pi pi-chevron-down navbar-lang-chevron ${
                    langMenuOpen ? 'navbar-lang-chevron--open' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <span className="navbar-utility-sep" aria-hidden="true" />

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                title={theme === 'light' ? t('nav.dark') : t('nav.light')}
                className="navbar-theme-btn"
              >
                <i className={`pi ${theme === 'light' ? 'pi-moon' : 'pi-sun'} navbar-theme-icon`} />
              </button>
            </div>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  role="listbox"
                  aria-label={t('nav.languageLabel')}
                  className="navbar-lang-menu"
                >
                  <div className="navbar-lang-menu-header">
                    <span className="navbar-lang-menu-header-left">
                      <i className="pi pi-globe" aria-hidden="true" />
                      <span>{t('nav.languageLabel')}</span>
                    </span>
                    <span className="navbar-lang-menu-count">{SUPPORTED_LANGUAGES.length}</span>
                  </div>

                  <div className="navbar-lang-options-list">
                    {SUPPORTED_LANGUAGES.map((lng) => {
                      const isSelected = lng.code === currentLang;
                      return (
                        <button
                          key={lng.code}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => selectLanguage(lng.code)}
                          className={`navbar-lang-option ${
                            isSelected ? 'navbar-lang-option--active' : ''
                          }`}
                        >
                          <span className="navbar-lang-option-left">
                            <span className="navbar-lang-badge">{lng.shortLabel}</span>
                            <span className="navbar-lang-option-text">
                              <span className="navbar-lang-native">{lng.nativeLabel}</span>
                              <span className="navbar-lang-region">{lng.regionLabel}</span>
                            </span>
                          </span>
                          <span className="navbar-lang-status" aria-hidden="true">
                            {isSelected ? (
                              <i className="pi pi-check navbar-lang-check" />
                            ) : (
                              <i className="pi pi-arrow-up-right navbar-lang-hover-arrow" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => goSection('contact')}
            className="navbar-cta-btn btn-primary-pill"
          >
            <span>{t('nav.requestDemo')}</span>
            <i className="pi pi-arrow-right navbar-cta-arrow" aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`navbar-menu-btn ${open ? 'navbar-menu-btn--open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <i className={`pi ${open ? 'pi-times' : 'pi-bars'}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="navbar-drawer rounded-3xl shadow-xl"
          >
            <div className="navbar-drawer-body">
              <div className="navbar-drawer-products-section">
                <span className="navbar-drawer-label font-mono-tag text-sm uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
                  {t('nav.products')}
                </span>
                <div className="navbar-drawer-products-grid">
                  {PRODUCT_SUBLINKS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onOpenProduct(p.id);
                        setOpen(false);
                      }}
                      className="navbar-drawer-product"
                    >
                      <span className="navbar-drawer-product-content">
                        <span
                          className="navbar-product-badge"
                          style={{
                            backgroundColor: p.color,
                            boxShadow: `0 6px 14px -4px ${p.color}66`,
                          }}
                        >
                          <i className={`pi ${p.icon}`} aria-hidden="true" />
                        </span>
                        <span className="truncate">{t(`nav.sublinks.${p.id}.label`)}</span>
                      </span>
                      <i className="pi pi-arrow-up-right navbar-drawer-product-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="navbar-drawer-divider" />
              <div className="navbar-drawer-links-grid">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goSection(item.id)}
                    className="navbar-mobile-link"
                  >
                    <span>{item.label}</span>
                    <i className="pi pi-arrow-right navbar-mobile-link-arrow" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <button
                onClick={() => goSection('contact')}
                className="navbar-drawer-cta rounded-2xl text-sm font-semibold font-mono-tag uppercase tracking-wider btn-primary-pill"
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
