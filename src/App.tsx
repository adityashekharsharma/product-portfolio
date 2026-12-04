import { useState, useEffect } from 'react';
import { products, useLocalizedProducts, useLocalizedCompanyInfo } from './data/products';
import type { ThemeMode } from './types/product';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProductShowcaseStrip from './components/ProductShowcaseStrip';
import HowItWorks from './components/HowItWorks';
import ProductsSection from './components/ProductsSection';
import PlatformDifferentiators from './components/PlatformDifferentiators';
import AboutSection from './components/AboutSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductDetailPage from './components/ProductDetailPage';
import ScrollToTop from './components/ScrollToTop';

const getProductFromUrl = (): string | null => {
  const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const pathMatch = products.find((p) => p.id === pathSlug)?.id;
  if (pathMatch) return pathMatch;

  const hashSlug = window.location.hash.replace('#', '').toLowerCase();
  const hashMatch = products.find((p) => p.id === hashSlug)?.id ?? null;
  if (hashMatch) {
    window.history.replaceState({ productId: hashMatch }, '', `/${hashMatch}`);
  }
  return hashMatch;
};

export default function App() {
  const localizedProducts = useLocalizedProducts();
  const localizedCompany = useLocalizedCompanyInfo();
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [selectedProduct, setSelectedProduct] = useState<string>('Full Suite');
  const [activeProductId, setActiveProductId] = useState<string | null>(getProductFromUrl);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (activeProductId) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [activeProductId]);

  useEffect(() => {
    const onPopState = () => {
      setActiveProductId(getProductFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const openProduct = (id: string) => {
    if (window.location.pathname !== `/${id}`) {
      window.history.pushState({ productId: id }, '', `/${id}`);
    }
    setActiveProductId(id);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateHome = (sectionId?: string) => {
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState({}, '', '/');
    }
    setActiveProductId(null);
    setTimeout(() => {
      if (sectionId && sectionId !== 'hero') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleRequestDemo = (productName: string) => {
    setSelectedProduct(productName);
    navigateHome('contact');
  };

  const activeProduct = localizedProducts.find((p) => p.id === activeProductId);

  return (
    <div className="bg-black min-h-screen">
      <div
        className="relative z-10 rounded-b-[28px] md:rounded-b-[40px] overflow-x-clip transition-colors duration-300"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeProductId={activeProductId}
          onNavigateHome={navigateHome}
          onOpenProduct={openProduct}
        />

        {activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            allProducts={localizedProducts}
            onBack={() => navigateHome('products')}
            onSelectProduct={openProduct}
            onRequestDemo={handleRequestDemo}
          />
        ) : (
          <>
            <Hero products={localizedProducts} onOpenProduct={openProduct} />
            <TrustBar />
            <ProductShowcaseStrip products={localizedProducts} onOpenProduct={openProduct} />
            <HowItWorks />
            <ProductsSection
              products={localizedProducts}
              onOpenProduct={openProduct}
              onRequestDemo={handleRequestDemo}
            />
            <PlatformDifferentiators />
            <AboutSection />
            <FaqSection />
            <ContactSection
              key={selectedProduct}
              company={localizedCompany}
              selectedProduct={selectedProduct}
            />
          </>
        )}
      </div>

      <Footer
        company={localizedCompany}
        products={localizedProducts}
        onNavigateHome={navigateHome}
        onOpenProduct={openProduct}
      />
      <ScrollToTop />
    </div>
  );
}
