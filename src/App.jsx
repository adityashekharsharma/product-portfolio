import { useState, useEffect } from 'react';
import { products, companyInfo } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import HowItWorks from './components/HowItWorks';
import ProductsSection from './components/ProductsSection';
import PlatformDifferentiators from './components/PlatformDifferentiators';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductDetailPage from './components/ProductDetailPage';

const getProductFromHash = () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return products.find((p) => p.id === hash)?.id || null;
};

export default function App() {
  const [theme, setTheme] = useState('light');
  const [selectedProduct, setSelectedProduct] = useState('Full Suite');
  const [activeProductId, setActiveProductId] = useState(getProductFromHash);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveProductId(getProductFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const openProduct = (id) => {
    window.location.hash = id;
    setActiveProductId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionId) => {
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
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

  const handleRequestDemo = (productName) => {
    setSelectedProduct(productName);
    navigateHome('contact');
  };

  const activeProduct = products.find((p) => p.id === activeProductId);

  return (
    <div className="bg-black min-h-screen">
      {/* Main Content Sheet with rounded bottom corners for Curtain Footer reveal */}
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
            allProducts={products}
            onBack={() => navigateHome('products')}
            onSelectProduct={openProduct}
            onRequestDemo={handleRequestDemo}
          />
        ) : (
          <>
            <Hero productCount={products.length} />
            <TrustBar />
            <HowItWorks />
            <ProductsSection products={products} onOpenProduct={openProduct} />
            <PlatformDifferentiators />
            <AboutSection />
            <ContactSection company={companyInfo} selectedProduct={selectedProduct} />
          </>
        )}
      </div>

      {/* Curtain-Revealed Black Footer */}
      <Footer company={companyInfo} products={products} />
    </div>
  );
}
