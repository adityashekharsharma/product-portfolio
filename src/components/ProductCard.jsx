import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedCounter } from './animations';

function FeaturePill({ feature }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-400">
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 flex-shrink-0" />
      {feature}
    </div>
  );
}

function Tilt3DCard({ children, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

export default function ProductCard({ product, index }) {
  const isEven = index % 2 === 0;
  const hasLink = product.link && product.link !== '#';

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tilt3DCard
        className="glow-border relative rounded-3xl overflow-hidden h-full"
        style={{ background: 'rgba(255,255,255,0.025)' }}
      >
        <div
          className="relative h-full rounded-3xl p-8 flex flex-col"
          style={{
            border: `1px solid ${product.colorBorder}`,
            background: `linear-gradient(135deg, ${product.colorLight} 0%, rgba(0,0,0,0) 60%)`,
          }}
        >
          {/* Top row: icon + badge */}
          <div className="flex items-start justify-between mb-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${product.colorLight}, rgba(0,0,0,0.2))`,
                border: `1px solid ${product.colorBorder}`,
                boxShadow: `0 0 24px ${product.colorLight}`,
              }}
            >
              <i
                className={`pi ${product.icon} text-xl`}
                style={{ color: product.color }}
              />
            </div>
            <div className="flex items-center gap-2">
              {product.comingSoon && (
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: 'rgba(245,158,11,0.15)',
                    color: '#fbbf24',
                    border: '1px solid rgba(245,158,11,0.3)',
                  }}
                >
                  Coming Soon
                </span>
              )}
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: `${product.colorLight}`,
                  color: product.color,
                  border: `1px solid ${product.colorBorder}`,
                }}
              >
                {product.badge}
              </span>
            </div>
          </div>

          {/* Title + tagline */}
          <div className="mb-4">
            <h3
              className="text-2xl font-bold text-white mb-1"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              {product.name}
            </h3>
            <p className="text-sm font-medium" style={{ color: product.color }}>
              {product.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
            {product.features.map((f) => (
              <FeaturePill key={f} feature={f} style={{ color: product.color }} />
            ))}
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-2 mb-6 p-4 rounded-2xl"
            style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            {product.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-lg font-bold"
                  style={{ color: product.color, fontFamily: 'Syne, sans-serif' }}
                >
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="text-xs text-slate-500 leading-tight mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-auto">
            {hasLink ? (
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 w-full justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`,
                  border: `1px solid ${product.colorBorder}`,
                  boxShadow: `0 0 20px ${product.colorLight}`,
                }}
              >
                <span>Open Live Demo</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-base"
                >
                  →
                </motion.span>
              </a>
            ) : (
              <div
                className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  color: '#64748b',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <span>Demo Coming Soon</span>
              </div>
            )}
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}
