import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

// Animated orbiting dots background
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large blurry orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          top: '-10%',
          left: '-5%',
        }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)',
          bottom: '10%',
          right: '5%',
        }}
        animate={{ x: [0, -20, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)',
          top: '50%',
          right: '20%',
        }}
        animate={{ x: [0, 25, 0], y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

// Animated typewriter for the tagline
function TypewriterText({ texts }) {
  const textRef = useRef(null);
  const idx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const tick = () => {
      const current = texts[idx.current];
      if (!deleting.current) {
        el.textContent = current.slice(0, ++charIdx.current);
        if (charIdx.current === current.length) {
          deleting.current = true;
          setTimeout(tick, 2200);
          return;
        }
      } else {
        el.textContent = current.slice(0, --charIdx.current);
        if (charIdx.current === 0) {
          deleting.current = false;
          idx.current = (idx.current + 1) % texts.length;
        }
      }
      setTimeout(tick, deleting.current ? 40 : 70);
    };
    setTimeout(tick, 800);
  }, []);

  return (
    <span
      ref={textRef}
      className="grad-text"
      style={{ borderRight: '2px solid #818cf8', paddingRight: '2px' }}
    />
  );
}

export default function Hero({ productCount }) {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center mesh-bg overflow-hidden"
    >
      <FloatingOrbs />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 glass"
          style={{ border: '1px solid rgba(99,102,241,0.3)' }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-slate-300" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Enterprise Suite · {productCount} Products
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6"
          style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-0.03em' }}
        >
          Software that
          <br />
          <TypewriterText
            texts={[
              'transforms orgs',
              'scales with you',
              'drives decisions',
              'just works',
            ]}
          />
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          A unified suite of enterprise applications built for government bodies, PSUs, and large organizations —
          from finance to HR, procurement to asset management.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToProducts}
            className="group relative px-8 py-4 rounded-2xl text-white font-semibold text-base overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 40px rgba(99,102,241,0.35)',
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore All Products
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </button>
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-2xl text-slate-300 font-medium text-base glass hover:text-white transition-all duration-300 hover:scale-105"
            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
          >
            About Us
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-1.5 rounded-full bg-indigo-400" />
          </motion.div>
        </motion.div>
      </div>

      {/* Stats ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10 mt-20 w-full max-w-4xl mx-auto px-6"
      >
        <div className="glass rounded-2xl grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/5">
          {[
            { label: 'Products', value: '6+' },
            { label: 'Organizations', value: '100+' },
            { label: 'Users', value: '50K+' },
            { label: 'Uptime', value: '99.9%' },
          ].map((s) => (
            <div key={s.label} className="px-6 py-5 text-center">
              <div
                className="text-2xl font-bold grad-text mb-1"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {s.value}
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
