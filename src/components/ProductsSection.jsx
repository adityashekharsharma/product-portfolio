import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from './animations';
import ProductCard from './ProductCard';

const FILTERS = ['All', 'Finance', 'HRMS', 'IUMS', 'Procurement', 'Projects', 'Assets'];

export default function ProductsSection({ products }) {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) =>
          p.badge.toLowerCase() === active.toLowerCase() ||
          p.shortName.toLowerCase() === active.toLowerCase()
        );

  return (
    <section id="products" className="relative py-28 px-6">
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.3)',
                color: '#818cf8',
              }}
            >
              Our Product Suite
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold text-white mb-5"
              style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em' }}
            >
              Everything your org{' '}
              <span className="grad-text">needs to run</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Six tightly integrated products covering every critical function — finance, HR, identity, procurement, project tracking, and asset management.
            </p>
          </div>
        </FadeUp>

        {/* Filter pills */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap gap-2 justify-center mb-14">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className="relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                style={{
                  color: active === filter ? '#fff' : '#64748b',
                  background: active === filter ? 'rgba(99,102,241,0.9)' : 'rgba(255,255,255,0.04)',
                  border: active === filter ? '1px solid rgba(99,102,241,0.5)' : '1px solid rgba(255,255,255,0.07)',
                  boxShadow: active === filter ? '0 0 20px rgba(99,102,241,0.3)' : 'none',
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Products grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
