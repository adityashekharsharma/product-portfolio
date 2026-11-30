import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from './animations';
import ProductCard from './ProductCard';

const FILTERS = ['All', 'Finance', 'HRMS', 'IUMS'];

export default function ProductsSection({ products, onOpenProduct }) {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) => p.category.toLowerCase() === active.toLowerCase());

  return (
    <section id="products" className="relative py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* ss-2 Editorial Split Header + Filter Pills */}
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="mono-badge mb-4">Selected Product Suite</span>
              <h2
                className="text-4xl md:text-5xl font-bold leading-[1.06]"
                style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
              >
                Powerful products that
                <br />
                save your team time.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
              <p
                className="text-sm sm:text-base leading-relaxed lg:text-right max-w-md"
                style={{ color: 'var(--ink-muted)' }}
              >
                From real-time finance ledgers to enterprise payroll and unified SSO — explore each
                live platform below.
              </p>

              {/* Filter Tabs */}
              <div
                className="p-1.5 rounded-full inline-flex flex-wrap gap-1 self-start lg:self-end"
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
                      className="relative px-4 py-1.5 rounded-full text-xs font-mono-tag uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer"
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

        {/* Asymmetric 12-Col Visual Bento Grid (ss-2 style) */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                isSingle={filtered.length === 1}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
