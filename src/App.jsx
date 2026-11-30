import { products, companyInfo } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="mesh-bg min-h-screen noise">
      <Navbar products={products} />
      <Hero productCount={products.length} />
      <ProductsSection products={products} />
      <AboutSection />
      <ContactSection company={companyInfo} />
      <Footer company={companyInfo} products={products} />
    </div>
  );
}
