import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const PRODUCT_SUBLINKS = [
  { id: 'finance', label: 'FinancePro', sub: 'Budgeting, Ledgers & GST/TDS', icon: 'pi-wallet', color: '#5b5ef4' },
  { id: 'hrms', label: 'HRMSuite', sub: 'Payroll, Service Books & HR', icon: 'pi-users', color: '#059669' },
  { id: 'iums', label: 'IUMSystem', sub: 'Unified SSO & Access Control', icon: 'pi-shield', color: '#d97706' },
];

export default function Navbar({ theme, onToggleTheme, activeProductId, onNavigateHome, onOpenProduct }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const goSection = (id) => {
    setOpen(false);
    setProductsMenuOpen(false);
    if (activeProductId) {
      onNavigateHome(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'How it Works', id: 'how-it-works' },
    { label: 'Why CoreSuite', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
      style={{ paddingTop: scrolled ? 12 : 20, transition: 'padding 0.35s ease' }}
    >
      <div
        className={`w-full max-w-6xl flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-300 ${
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
            style={{
              backgroundColor: 'var(--pill-bg)',
              color: 'var(--pill-ink)',
              fontFamily: 'Syne, sans-serif',
            }}
          >
            C
          </div>
          <span
            className="font-bold text-base tracking-tight"
            style={{ color: 'var(--ink)', fontFamily: 'Syne, sans-serif' }}
          >
            CORESUITE<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsMenuOpen((v) => !v)}
              className="font-mono-tag px-3.5 py-2 text-[11px] uppercase tracking-wider rounded-full transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5 inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                color: activeProductId ? 'var(--ink)' : 'var(--ink-secondary)',
                fontWeight: activeProductId ? 600 : 500,
              }}
            >
              <span>Products</span>
              <i
                className={`pi pi-chevron-down text-[9px] transition-transform duration-200 ${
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
                  <div
                    className="rounded-2xl p-2 shadow-2xl"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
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
                          style={{
                            backgroundColor: isCurrent ? 'var(--surface)' : 'transparent',
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${p.color}18`, color: p.color }}
                          >
                            <i className={`pi ${p.icon} text-xs`} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
                              {p.label}
                            </div>
                            <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                              {p.sub}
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
                      <span>Explore All Products</span>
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
              className="font-mono-tag px-3.5 py-2 text-[11px] uppercase tracking-wider rounded-full transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle + CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <i className={`pi ${theme === 'light' ? 'pi-moon' : 'pi-sun'} text-xs`} />
            <span className="font-mono-tag hidden sm:inline uppercase tracking-wider text-[11px]">
              {theme === 'light' ? 'Dark' : 'Light'}
            </span>
          </button>

          <button
            onClick={() => goSection('contact')}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold font-mono-tag uppercase tracking-wider btn-primary-pill cursor-pointer"
          >
            <span>Request Demo</span>
            <i className="pi pi-arrow-right text-[10px]" />
          </button>

          {/* Mobile Hamburger */}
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
                  Products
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
                      <span>{p.label}</span>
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
                Request Demo →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
