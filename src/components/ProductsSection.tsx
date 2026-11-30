import { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeUp } from './animations';
import ProductCard from './ProductCard';
import type { Product } from '../types/product';

const FILTERS: string[] = ['All', 'Education', 'University', 'Finance', 'HR & Payroll'];

interface ProductsSectionProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
  onRequestDemo: (name: string) => void;
}

export default function ProductsSection({
  products,
  onOpenProduct,
  onRequestDemo,
}: ProductsSectionProps) {
  const [active, setActive] = useState<string>('All');

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) => p.category.toLowerCase() === active.toLowerCase());

  return (
    <section
      id="products"
      className="relative py-20 md:py-28 px-6 border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
            <div className="lg:col-span-6">
              <span className="mono-badge mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                Our Product Suite
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold leading-[1.06]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
              >
                Powerful platforms built
                <br />
                for real-world scale.
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col lg:items-end gap-5">
              <p
                className="text-sm sm:text-base leading-relaxed lg:text-right max-w-md"
                style={{ color: 'var(--ink-muted)' }}
              >
                Scroll through our full-width platforms — built to scale cleanly as new products
                join the suite.
              </p>

              <div
                className="p-1.5 rounded-full inline-flex flex-wrap sm:flex-nowrap items-center gap-1 self-start lg:self-end"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                {FILTERS.map((filter) => {
                  const isActive = active === filter;
                  return (
                    <button
                      key={filter}
                      onClick={() => setActive(filter)}
                      className="relative px-3 py-1.5 rounded-full text-[11px] font-mono-tag uppercase tracking-wider font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer"
                      style={{
                        color: isActive ? 'var(--pill-ink)' : 'var(--ink-muted)',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="productFilterPill"
                          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: 'var(--pill-bg)' }}
                        />
                      )}
                      <span className="relative z-10">{filter}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Full-Width Sticky Stacking Cards (scales to any number of products) */}
        <div className="space-y-8 pb-8">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              total={filtered.length}
              onOpenProduct={onOpenProduct}
              onRequestDemo={onRequestDemo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
